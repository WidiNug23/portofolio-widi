package models

type Lomba struct {
    ID           uint         `gorm:"primaryKey" json:"id"`
    Nama         string       `json:"nama"`
    Tingkat      string       `json:"tingkat"`
    Tahun        string       `json:"tahun"`
    Hasil        string       `json:"hasil"`
    Penyelenggara string      `json:"penyelenggara"`
    Files        []LombaFile  `json:"files"` // relasi
}

type LombaFile struct {
    ID       uint   `gorm:"primaryKey" json:"id"`
    LombaID  uint   `json:"lombaId"`
    FilePath string `json:"filePath"`
    FileType string `json:"fileType"`
}

