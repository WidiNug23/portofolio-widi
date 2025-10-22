package models


type Organisasi struct {
    ID          uint   `gorm:"primaryKey" json:"id"`
    Nama        string `json:"nama"`
    Jabatan     string `json:"jabatan"`
    TahunMasuk  string `json:"tahun_masuk"`
    TahunKeluar string `json:"tahun_keluar"`
    Deskripsi   string `json:"deskripsi"`
    FilePath    string `json:"file_path"`
    FileType    string `json:"file_type"` // pdf / image
}
