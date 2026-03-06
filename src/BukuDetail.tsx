import { useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";
import { type RootState } from "./store";
import { type Buku } from "./store/bukuSlice";
import { Box, Button, Typography, Paper, Divider, AppBar, Toolbar, TextField } from "@mui/material";
import { useState } from "react";

export default function BukuDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [peminjam, setPeminjam] = useState('');

    const buku = useSelector((state: RootState) =>
        state.buku.items.find((item: Buku) => item.id === id)
    );

    if (!buku) {
        return (
            <Box sx={{ p: 4 }}>
                <Typography variant="h6">BUKU GA KETEMU</Typography>
                <Button onClick={() => navigate("/")}>Balik ke Menu Utama</Button>
            </Box>
        );
    }

    const lakukan = async () => {
        if (buku.status === "available") {
            if (peminjam.length < 1) {
                alert("KOSONG");
            }
            const response = await fetch(`/api/buku/${id}/pinjam`, {
                method: 'POST',
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({
                    peminjam,
                })
            })
            if (response.status !== 200) {
                const data = await response.json();
                alert("Pinjam failed!" + JSON.stringify(data));
                return;
            }  
        } else {
            if (peminjam.length < 1) {
                alert("KOSONG");
            }
            const response = await fetch(`/api/buku/${id}/balik`, {
                method: 'POST',
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({
                    peminjam,
                })
            })
            if (response.status !== 200) {
                const data = await response.json();
                alert("Pinjam failed!" + JSON.stringify(data));
                return;
            }  
        }

        return (
            <div>
                <AppBar>
                    <Toolbar>
                        <Typography variant="h5" gutterBottom>
                            DETAIL BUKU
                        </Typography>
                    </Toolbar>
                </AppBar>
                <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
                    <Paper sx={{ p: 4, width: "100%", maxWidth: 600, borderRadius: 3 }}>
                        <Typography variant="overline" color="text.secondary">
                            Detail {buku.kategori}
                        </Typography>

                        <Typography variant="h3" sx={{ fontWeight: "bold", mb: 1 }}>
                            {buku.judul}
                        </Typography>

                        <Typography variant="h5" color="primary" sx={{ mb: 3 }}>
                            Rp {buku.tahun?.toLocaleString()}
                        </Typography>

                        <Divider sx={{ mb: 3 }} />

                        <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
                            Deskripsi:
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                            {buku.deskripsi || "Tidak ada deskripsi untuk buku ini."}
                        </Typography>

                        <TextField label="text" variant="filled" color="success" value={peminjam} onChange={(e) => setPeminjam(e.target.value)} focused />
                        <Button variant="outlined" onClick={lakukan}>
                            {buku.status === 'available' ? "PINJAMKAN" : "KEMBALIKAN"}
                        </Button>
                    </Paper>
                </Box>
            </div>

        );
    }
}