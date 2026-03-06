import { useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";
import { type RootState } from "./store";
// Jangan lupa ambil tipe Menu dari slice biar nggak kuning/merah
import { type Menu } from "./store/menuSlice"; 
import { Box, Button, Typography, Paper, Divider } from "@mui/material";

export default function MenuDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Ambil data menu spesifik dari Redux berdasarkan ID di URL
    const menu = useSelector((state: RootState) => 
        state.menu.items.find((item: Menu) => item.id === id)
    );

    if (!menu) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography variant="h6">Yah, Menunya nggak ketemu... 😢</Typography>
                <Button onClick={() => navigate("/")}>Balik ke Menu Utama</Button>
            </Box>
        );
    }

    return (
        <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
            <Paper sx={{ p: 4, width: "100%", maxWidth: 600, borderRadius: 3 }}>
                <Typography variant="overline" color="text.secondary">
                    Detail {menu.kategori}
                </Typography>
                
                <Typography variant="h3" sx={{ fontWeight: "bold", mb: 1 }}>
                    {menu.nama}
                </Typography>
                
                <Typography variant="h5" color="primary" sx={{ mb: 3 }}>
                    Rp {menu.harga?.toLocaleString()}
                </Typography>
                
                <Divider sx={{ mb: 3 }} />
                
                <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
                    Deskripsi:
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    {menu.deskripsi || "Tidak ada deskripsi untuk menu ini."}
                </Typography>

                <Typography variant="body2" sx={{ mb: 3 }}>
                    <strong>Ukuran:</strong> {menu.size}
                </Typography>

                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button variant="outlined" onClick={() => navigate(-1)}>
                        Kembali
                    </Button>
                    <Button variant="contained" onClick={() => navigate(`/edit/${menu.id}`)}>
                        Edit Menu Ini
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
}