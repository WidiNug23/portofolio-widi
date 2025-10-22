package models

type Projek struct {
	ID         uint   `gorm:"primaryKey" json:"id"`
	Judul      string `json:"judul"`
	Deskripsi  string `json:"deskripsi"`
	LinkDemo   string `json:"link_demo"`
	LinkGithub string `json:"link_github"`
	PdfFile    string `json:"pdf_file"`
	Images     string `json:"images"` // disimpan dalam format JSON
}
