package routes

import (
	"log"
	"net/http"
	"portfolio-backend/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func RegisterLombaRoutes(r *gin.Engine, db *gorm.DB) {
	api := r.Group("/api")

	// GET all lomba
	api.GET("/lomba", func(c *gin.Context) {
		log.Println(">>> GET /api/lomba dipanggil")
		var lomba []models.Lomba
		result := db.Preload("Files").Find(&lomba) // preload semua file
		if result.Error != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
			return
		}
		c.JSON(http.StatusOK, lomba)
	})

	// POST create lomba + upload files
	api.POST("/lomba", func(c *gin.Context) {
		nama := c.PostForm("nama")
		tingkat := c.PostForm("tingkat")
		tahun := c.PostForm("tahun")
		hasil := c.PostForm("hasil")
		penyelenggara := c.PostForm("penyelenggara")

		lomba := models.Lomba{
			Nama: nama, Tingkat: tingkat, Tahun: tahun,
			Hasil: hasil, Penyelenggara: penyelenggara,
		}

		if err := db.Create(&lomba).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		form, _ := c.MultipartForm()
		files := form.File["files"] // name="files" di frontend

		for _, file := range files {
			savePath := "uploads/" + file.Filename
			if err := c.SaveUploadedFile(file, savePath); err != nil {
				continue
			}
			fileType := "image"
			if file.Header.Get("Content-Type") == "application/pdf" {
				fileType = "pdf"
			}

			db.Create(&models.LombaFile{
				LombaID:  lomba.ID,
				FilePath: savePath,
				FileType: fileType,
			})
		}

		db.Preload("Files").First(&lomba, lomba.ID)
		c.JSON(http.StatusOK, lomba)
	})

	// PUT update lomba + upload files
	api.PUT("/lomba/:id", func(c *gin.Context) {
		id := c.Param("id")
		var lomba models.Lomba
		if err := db.First(&lomba, id).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "Data tidak ditemukan"})
			return
		}

		nama := c.PostForm("nama")
		tingkat := c.PostForm("tingkat")
		tahun := c.PostForm("tahun")
		hasil := c.PostForm("hasil")
		penyelenggara := c.PostForm("penyelenggara")

		lomba.Nama = nama
		lomba.Tingkat = tingkat
		lomba.Tahun = tahun
		lomba.Hasil = hasil
		lomba.Penyelenggara = penyelenggara

		if err := db.Save(&lomba).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		form, _ := c.MultipartForm()
		files := form.File["files"]

		for _, file := range files {
			savePath := "uploads/" + file.Filename
			if err := c.SaveUploadedFile(file, savePath); err != nil {
				continue
			}
			fileType := "image"
			if file.Header.Get("Content-Type") == "application/pdf" {
				fileType = "pdf"
			}

			db.Create(&models.LombaFile{
				LombaID:  lomba.ID,
				FilePath: savePath,
				FileType: fileType,
			})
		}

		db.Preload("Files").First(&lomba, lomba.ID)
		c.JSON(http.StatusOK, lomba)
	})

	// DELETE lomba
	api.DELETE("/lomba/:id", func(c *gin.Context) {
		id := c.Param("id")
		// Hapus file terkait terlebih dahulu
		db.Where("lomba_id = ?", id).Delete(&models.LombaFile{})
		if err := db.Delete(&models.Lomba{}, id).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"message": "Lomba dihapus"})
	})
}
