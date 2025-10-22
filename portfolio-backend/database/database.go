package database

import (
	"fmt"
	"log"

	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

port := os.Getenv("PORT")
if port == "" {
    port = "8080" // default saat lokal
}
http.ListenAndServe(":"+port, nil)

var DB *gorm.DB

func Connect() {
	dsn := "root:@tcp(127.0.0.1:3306)/portofolio_db?charset=utf8mb4&parseTime=True&loc=Local"
	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Gagal konek ke database:", err)
	}
	DB = db
	fmt.Println("✅ Koneksi database berhasil")
}
