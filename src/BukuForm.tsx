import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router";
import { Box, Button, TextField, Typography, Paper, MenuItem, AppBar, Toolbar } from "@mui/material";
import {updateBuku, type Buku } from "./store/bukuSlice";
import { type RootState } from "./store";

export default function BukuForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const existingBuku= useSelector((state: RootState) =>
        state.buku.items.find((item) => item.id === id)
    );

    const [formData, setFormData] = useState<Buku>({
        id: "",
        judul: "",
        deskripsi: "",
        tahun: 0,
        kategori: 'komik',
        status: 'available',
        peminjam: null,
    });

    useEffect(() => {
        if (id && existingBuku) {
            setFormData(existingBuku);
        }
    }, [id, existingBuku]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "tahun" ? Number(value) : value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(updateBuku(formData));
        // await fetch(`/api/buku/${id}`, { method: 'PUT' });
        navigate("/"); 
    };

    return (
        <div>
            <AppBar> 
            <Toolbar>
                <Typography variant="h5" gutterBottom>
                    EDIT BUKU
                </Typography>
            </Toolbar>
            </AppBar>
            <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Paper sx={{ p: 4, width: "100%", maxWidth: 500 }}>
                
                <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <TextField label="Judul" name="judul" value={formData.judul} onChange={handleChange} fullWidth required />
                    <TextField label="Deskripsi" name="deskripsi" value={formData.deskripsi} onChange={handleChange} multiline rows={3} fullWidth />
                    <TextField label="Tahun" name="tahun" type="number" value={formData.tahun} onChange={handleChange} fullWidth required />
                    <TextField select label="Kategori" name="kategori" value={formData.kategori} onChange={handleChange} fullWidth>
                        <MenuItem value="Komik">Komik</MenuItem>
                        <MenuItem value="Majalah">Majalah</MenuItem>
                        <MenuItem value="Novel">Novel</MenuItem>
                    </TextField>

                    <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                        <Button variant="contained" color="primary" type="submit" fullWidth>
                            SIMPAN PERUBAHAN
                        </Button>
                        <Button variant="outlined" color="secondary" onClick={() => navigate("/")} fullWidth>
                            Batal
                        </Button>
                    </Box>
                </Box>
            </Paper>
        </Box>
        </div>
        
    );
}