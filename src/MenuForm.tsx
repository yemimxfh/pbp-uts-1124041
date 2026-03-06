import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router"; // Ambil ID dari URL
import { Box, Button, TextField, Typography, Paper, MenuItem } from "@mui/material";
import { addMenu, updateMenu, type Menu } from "./store/menuSlice";
import { type RootState } from "./store";

export default function MenuForm() {
    const { id } = useParams(); // Kalau ada id, berarti mode EDIT
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // 1. Cari data di Redux berdasarkan ID (hanya untuk Edit)
    const existingMenu = useSelector((state: RootState) =>
        state.menu.items.find((item) => item.id === id)
    );

    // 2. State lokal buat nampung ketikan di Form
    const [formData, setFormData] = useState<Menu>({
        id: "",
  nama: "",
  harga: 0,
  kategory: "",
  size: 'Small', // Langsung dikunci di sini
  kategori: 'Makanan',   // Langsung dikunci di sini
  deskripsi: ""
    });

    // 3. Kalau mode Edit, isi Form dengan data lama
    useEffect(() => {
        if (id && existingMenu) {
            setFormData(existingMenu);
        }
    }, [id, existingMenu]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "harga" ? Number(value) : value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (id) {
            // Jalankan Aksi Edit
            dispatch(updateMenu(formData));
        } else {
            // Jalankan Aksi Tambah (Bikin ID unik pakai Date.now)
            dispatch(addMenu({ ...formData, id: Date.now().toString() }));
        }
        navigate("/"); // Balik ke halaman utama setelah simpan
    };

    return (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Paper sx={{ p: 4, width: "100%", maxWidth: 500 }}>
                <Typography variant="h5" gutterBottom>
                    {id ? "📝 Edit Menu" : "➕ Tambah Menu Baru"}
                </Typography>
                
                <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <TextField label="Nama Menu" name="nama" value={formData.nama} onChange={handleChange} fullWidth required />
                    <TextField label="Deskripsi" name="deskripsi" value={formData.deskripsi} onChange={handleChange} multiline rows={3} fullWidth />
                    <TextField label="Harga" name="harga" type="number" value={formData.harga} onChange={handleChange} fullWidth required />
                    
                    {/* Contoh Select buat Kategori sesuai Enum/Union tadi */}
                    <TextField select label="Kategori" name="kategori" value={formData.kategori} onChange={handleChange} fullWidth>
                        <MenuItem value="Makanan">Makanan</MenuItem>
                        <MenuItem value="Minuman">Minuman</MenuItem>
                        <MenuItem value="Dessert">Dessert</MenuItem>
                    </TextField>

                    <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                        <Button variant="contained" color="primary" type="submit" fullWidth>
                            {id ? "Update Menu" : "Simpan Menu"}
                        </Button>
                        <Button variant="outlined" color="secondary" onClick={() => navigate("/")} fullWidth>
                            Batal
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}