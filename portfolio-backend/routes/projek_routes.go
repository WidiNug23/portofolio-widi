package routes

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"time"

	"portfolio-backend/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func RegisterProjekRoutes(r *gin.Engine, db *gorm.DB) {
	api := r.Group("/api")

	// Pastikan folder upload ada
	os.MkdirAll("uploads", os.ModePerm)

	// GET all projek
	api.GET("/projek", func(c *gin.Context) {
		var projek []models.Projek
		db.Find(&projek)
		c.JSON(http.StatusOK, projek)
	})

	// POST new projek
	api.POST("/projek", func(c *gin.Context) {
		var p models.Projek
		p.Judul = c.PostForm("judul")
		p.Deskripsi = c.PostForm("deskripsi")
		p.LinkDemo = c.PostForm("link_demo")
		p.LinkGithub = c.PostForm("link_github")

		// Upload PDF
		pdfFile, err := c.FormFile("pdf_file")
		if err == nil {
			filename := fmt.Sprintf("%d_%s", time.Now().UnixNano(), filepath.Base(pdfFile.Filename))
			if saveErr := c.SaveUploadedFile(pdfFile, filepath.Join("uploads", filename)); saveErr == nil {
				p.PdfFile = filename
			} else {
				c.JSON(http.StatusInternalServerError, gin.H{"error": saveErr.Error()})
				return
			}
		}

		// Upload multiple images
		form, _ := c.MultipartForm()
		files := form.File["images"]
if len(files) > 0 {
    var savedImages []string
    for _, f := range files {
        fn := fmt.Sprintf("%d_%s", time.Now().UnixNano(), filepath.Base(f.Filename))
        if err := c.SaveUploadedFile(f, filepath.Join("uploads", fn)); err == nil {
            savedImages = append(savedImages, fn)
        }
    }
    imgJson, _ := json.Marshal(savedImages)
    p.Images = string(imgJson)
} else {
    p.Images = "[]" // JSON kosong jika tidak ada image
}


		if result := db.Create(&p); result.Error != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": result.Error.Error()})
			return
		}
		c.JSON(http.StatusOK, p)
	})

	// PUT /projek/:id
	api.PUT("/projek/:id", func(c *gin.Context) {
		id, _ := strconv.Atoi(c.Param("id"))
		var p models.Projek
		if err := db.First(&p, id).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "Data tidak ditemukan"})
			return
		}

		p.Judul = c.PostForm("judul")
		p.Deskripsi = c.PostForm("deskripsi")
		p.LinkDemo = c.PostForm("link_demo")
		p.LinkGithub = c.PostForm("link_github")

		// Replace PDF if new uploaded
		file, err := c.FormFile("pdf_file")
		if err == nil {
			if p.PdfFile != "" {
				os.Remove(filepath.Join("uploads", p.PdfFile))
			}
			filename := fmt.Sprintf("%d_%s", time.Now().UnixNano(), filepath.Base(file.Filename))
			if saveErr := c.SaveUploadedFile(file, filepath.Join("uploads", filename)); saveErr == nil {
				p.PdfFile = filename
			}
		}

		// Replace images if new uploaded
		form, _ := c.MultipartForm()
		files := form.File["images"]
		if len(files) > 0 {
			// hapus images lama
			if p.Images != "" {
				var oldImages []string
				json.Unmarshal([]byte(p.Images), &oldImages)
				for _, f := range oldImages {
					os.Remove(filepath.Join("uploads", f))
				}
			}
			var savedImages []string
			for _, f := range files {
				fn := fmt.Sprintf("%d_%s", time.Now().UnixNano(), filepath.Base(f.Filename))
				if err := c.SaveUploadedFile(f, filepath.Join("uploads", fn)); err == nil {
					savedImages = append(savedImages, fn)
				}
			}
			imgJson, _ := json.Marshal(savedImages)
			p.Images = string(imgJson)
		}

		db.Save(&p)
		c.JSON(http.StatusOK, p)
	})

	// DELETE /projek/:id
	api.DELETE("/projek/:id", func(c *gin.Context) {
		id, _ := strconv.Atoi(c.Param("id"))
		var p models.Projek
		if err := db.First(&p, id).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "Data tidak ditemukan"})
			return
		}

		if p.PdfFile != "" {
			os.Remove(filepath.Join("uploads", p.PdfFile))
		}
		if p.Images != "" {
			var oldImages []string
			json.Unmarshal([]byte(p.Images), &oldImages)
			for _, f := range oldImages {
				os.Remove(filepath.Join("uploads", f))
			}
		}

		db.Delete(&p)
		c.JSON(http.StatusOK, gin.H{"message": "Projek dihapus"})
	})

	// Serve file statis
	r.Static("/uploads", "./uploads")
}
