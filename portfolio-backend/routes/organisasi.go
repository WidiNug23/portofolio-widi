package routes

import (
    "log"
    "net/http"
    "portfolio-backend/models"
    "strconv"
    "strings"

    "github.com/gin-gonic/gin"
    "gorm.io/gorm"
)

func RegisterOrganisasiRoutes(r *gin.Engine, db *gorm.DB) {
    api := r.Group("/api")

    // GET all organisasi
    api.GET("/organisasi", func(c *gin.Context) {
        var org []models.Organisasi
        if err := db.Find(&org).Error; err != nil {
            log.Println("Error GET organisasi:", err)
            c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
            return
        }
        c.JSON(http.StatusOK, org)
    })

    // GET by ID
    api.GET("/organisasi/:id", func(c *gin.Context) {
        idParam := c.Param("id")
        id, err := strconv.Atoi(idParam)
        if err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
            return
        }

        var org models.Organisasi
        if err := db.First(&org, id).Error; err != nil {
            c.JSON(http.StatusNotFound, gin.H{"error": "Data tidak ditemukan"})
            return
        }

        c.JSON(http.StatusOK, org)
    })

    // POST create organisasi dengan file
    api.POST("/organisasi", func(c *gin.Context) {
        nama := c.PostForm("nama")
        jabatan := c.PostForm("jabatan")
        tahunMasuk := c.PostForm("tahun_masuk")
        tahunKeluar := c.PostForm("tahun_keluar")
        deskripsi := c.PostForm("deskripsi")

        var filePath, fileType string
        file, err := c.FormFile("file")
        if err == nil {
            filePath = "uploads/organisasi/" + file.Filename
            if err := c.SaveUploadedFile(file, filePath); err != nil {
                c.JSON(500, gin.H{"error": "Gagal menyimpan file"})
                return
            }
            ext := strings.ToLower(strings.Split(file.Filename, ".")[1])
            if ext == "pdf" {
                fileType = "pdf"
            } else {
                fileType = "image"
            }
        }

        org := models.Organisasi{
            Nama:        nama,
            Jabatan:     jabatan,
            TahunMasuk:  tahunMasuk,
            TahunKeluar: tahunKeluar,
            Deskripsi:   deskripsi,
            FilePath:    filePath,
            FileType:    fileType,
        }

        if err := db.Create(&org).Error; err != nil {
            c.JSON(500, gin.H{"error": err.Error()})
            return
        }
        c.JSON(200, org)
    })

    // PUT update organisasi (dengan file optional)
    api.PUT("/organisasi/:id", func(c *gin.Context) {
        idParam := c.Param("id")
        id, err := strconv.Atoi(idParam)
        if err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
            return
        }

        var org models.Organisasi
        if err := db.First(&org, id).Error; err != nil {
            c.JSON(http.StatusNotFound, gin.H{"error": "Data tidak ditemukan"})
            return
        }

        nama := c.PostForm("nama")
        jabatan := c.PostForm("jabatan")
        tahunMasuk := c.PostForm("tahun_masuk")
        tahunKeluar := c.PostForm("tahun_keluar")
        deskripsi := c.PostForm("deskripsi")

        org.Nama = nama
        org.Jabatan = jabatan
        org.TahunMasuk = tahunMasuk
        org.TahunKeluar = tahunKeluar
        org.Deskripsi = deskripsi

        file, err := c.FormFile("file")
        if err == nil {
            filePath := "uploads/organisasi/" + file.Filename
            if err := c.SaveUploadedFile(file, filePath); err != nil {
                c.JSON(500, gin.H{"error": "Gagal menyimpan file"})
                return
            }
            ext := strings.ToLower(strings.Split(file.Filename, ".")[1])
            org.FilePath = filePath
            if ext == "pdf" {
                org.FileType = "pdf"
            } else {
                org.FileType = "image"
            }
        }

        if err := db.Save(&org).Error; err != nil {
            c.JSON(500, gin.H{"error": err.Error()})
            return
        }

        c.JSON(200, org)
    })

    // DELETE organisasi
    api.DELETE("/organisasi/:id", func(c *gin.Context) {
        idParam := c.Param("id")
        id, err := strconv.Atoi(idParam)
        if err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "ID tidak valid"})
            return
        }

        if err := db.Delete(&models.Organisasi{}, id).Error; err != nil {
            c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
            return
        }
        c.JSON(http.StatusOK, gin.H{"message": "Organisasi dihapus"})
    })
}
