package main

import (
	"log"
	"os"
	"portfolio-backend/database"
	"portfolio-backend/models"
	"portfolio-backend/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	// Ambil port dari environment variable, default 8080
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	r := gin.Default()

	// Konfigurasi CORS agar bisa diakses dari frontend React/Next.js
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"}, // ganti dengan URL frontend production nanti
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type"},
		AllowCredentials: true,
	}))

	// Static files untuk uploads
	r.Static("/uploads", "./uploads")

	// Koneksi ke database
	database.Connect()
	db := database.DB

	// Auto migrate semua model
	db.AutoMigrate(&models.Projek{}, &models.Sertifikat{}, &models.Organisasi{}, &models.Lomba{}, &models.LombaFile{})

	// Registrasi routes
	routes.RegisterProjekRoutes(r, db)
	routes.RegisterSertifikatRoutes(r, db)
	routes.RegisterOrganisasiRoutes(r, db)
	routes.RegisterLombaRoutes(r, db)

	log.Println("Server berjalan di port " + port)
	// Jalankan server Gin sesuai port environment variable
	r.Run(":" + port)
}
