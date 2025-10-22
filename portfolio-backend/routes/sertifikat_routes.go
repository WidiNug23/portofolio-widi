package routes

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
	"portfolio-backend/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func RegisterSertifikatRoutes(r *gin.Engine, db *gorm.DB) {
	api := r.Group("/api")

	api.GET("/sertifikat", func(c *gin.Context) {
		var sertifikat []models.Sertifikat
		if err := db.Find(&sertifikat).Error; err != nil {
			log.Println("Error GET sertifikat:", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, sertifikat)
	})

	api.POST("/sertifikat", func(c *gin.Context) {
		nama := c.PostForm("nama")
		penerbit := c.PostForm("penerbit")
		tahun := c.PostForm("tahun")
		deskripsi := c.PostForm("deskripsi")

		var pdfPath string
		file, err := c.FormFile("pdf")
		if err == nil {
			os.MkdirAll("uploads/sertifikat", os.ModePerm)
			filename := filepath.Join("uploads/sertifikat", filepath.Base(file.Filename))
			if err := c.SaveUploadedFile(file, filename); err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan file"})
				return
			}
			pdfPath = "/" + filename
		}

		s := models.Sertifikat{
			Nama:      nama,
			Penerbit:  penerbit,
			Tahun:     tahun,
			Deskripsi: deskripsi,
			Pdf:       pdfPath,
		}

		if err := db.Create(&s).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, s)
	})

	api.PUT("/sertifikat/:id", func(c *gin.Context) {
		id := c.Param("id")
		var s models.Sertifikat
		if err := db.First(&s, id).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "Data tidak ditemukan"})
			return
		}

		s.Nama = c.PostForm("nama")
		s.Penerbit = c.PostForm("penerbit")
		s.Tahun = c.PostForm("tahun")
		s.Deskripsi = c.PostForm("deskripsi")

		file, err := c.FormFile("pdf")
		if err == nil {
			os.MkdirAll("uploads/sertifikat", os.ModePerm)
			filename := filepath.Join("uploads/sertifikat", filepath.Base(file.Filename))
			if err := c.SaveUploadedFile(file, filename); err == nil {
				s.Pdf = "/" + filename
			}
		}

		db.Save(&s)
		c.JSON(http.StatusOK, s)
	})

	api.DELETE("/sertifikat/:id", func(c *gin.Context) {
		id := c.Param("id")
		if err := db.Delete(&models.Sertifikat{}, id).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusOK, gin.H{"message": "Sertifikat dihapus"})
	})

}
