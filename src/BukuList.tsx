import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "./store";
import { setBukuBuku } from "./store/bukuSlice";
import { useNavigate } from "react-router";
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';

export default function BukuList() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const bukuBuku = useSelector((state: RootState) => state.buku.items);

    useEffect(() => {
        async function reloadbuku() {
            try {
                const response = await fetch('/api/buku');
                if (response.status !== 200) {
                    alert("Gagal mengambil data dari server");
                    return;
                }
                const data = await response.json();
                dispatch(setBukuBuku(data.data));
            } catch (error) {
                console.error("Network Error:", error);
            }
        }
        reloadbuku();
    }, [dispatch]);

    return (
        <div style={{ padding: "20px" }}>
            <h2 style={{ marginBottom: "20px" }}>Daftar buku</h2>

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                justifyContent: "flex-start"
            }}>
                {bukuBuku.map((buku) => (
                    <div
                        key={buku.id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "15px",
                            borderRadius: "12px",
                            width: "240px",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            backgroundColor: "#fff"
                        }}
                    >
                        <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{buku.judul}</h3>
                        <small style={{ color: "#888" }}>Kategori: {buku.kategori}</small>
                        <p style={{ color: "#666", fontSize: "14px" }}>{buku.deskripsi}</p>
                        <p style={{ fontWeight: "bold", color: "black" }}>
                            TAHUN: {buku.tahun.toLocaleString()}
                        </p>

                        <hr style={{ margin: "15px 0", border: "0.5px solid #eee" }} />

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                onClick={() => navigate(`/detail/${buku.id}`)}
                                style={{ backgroundColor: "#2196f3", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
                            > <VisibilityIcon></VisibilityIcon>
                            </button>
                            <button
                                style={{ backgroundColor: "#058b05ff", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
                            >
                                {buku.status}
                            </button>
                            <button
                                onClick={() => navigate(`/edit/${buku.id}`)}
                                style={{ backgroundColor: "#2196f3", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
                            > <EditIcon></EditIcon>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}