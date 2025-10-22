package models

type Sertifikat struct {
	ID        uint   `gorm:"primaryKey" json:"id"`
	Nama      string `json:"nama"`
	Penerbit  string `json:"penerbit"`
	Tahun     string `json:"tahun"`
	Deskripsi string `json:"deskripsi"`
	Pdf       string `json:"pdf"` // tambahkan field ini
}
