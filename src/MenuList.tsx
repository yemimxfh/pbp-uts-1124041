import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "./store"; 
import { setMenus, deleteMenu} from "./store/menuSlice";
// Kalau kamu pakai React Router untuk pindah ke halaman edit:
import { useNavigate } from "react-router"; 

export default function MenuList() {
    const dispatch = useDispatch();
    const navigate = useNavigate(); // Untuk navigasi ke halaman edit nanti
    
    // Ambil data items dari rak 'menu' di Redux
    const menus = useSelector((state: RootState) => state.menu.items);
    
    useEffect(() => {
        async function reloadMenu() {
            try {
                const response = await fetch('/api/list-menu');
                if (response.status !== 200) {
                    alert("Gagal mengambil data dari server");
                    return;
                }
                const data = await response.json();
                // Simpan hasil fetch ke dalam Redux
                dispatch(setMenus(data));
            } catch (error) {
                console.error("Network Error:", error);
            }
        }
        reloadMenu();
    }, [dispatch]);

    const handleDelete = (id: string) => {
        if (window.confirm("Beneran mau hapus menu ini, Princess?")) {
            dispatch(deleteMenu(id));
            // Opsi: Kalau mau sinkron ke database beneran, tambahkan fetch DELETE di sini
            // await fetch(`/api/delete-menu/${id}`, { method: 'DELETE' });
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2 style={{ marginBottom: "20px" }}>Daftar Menu Restoran</h2>
            
            <div style={{ 
                display: "flex", 
                flexWrap: "wrap", 
                gap: "20px",
                justifyContent: "flex-start" 
            }}>
                {menus.map((menu) => (
                    <div 
                        key={menu.id} 
                        style={{ 
                            border: "1px solid #ddd", 
                            padding: "15px", 
                            borderRadius: "12px", 
                            width: "240px",
                            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                            backgroundColor: "#fff"
                        }}
                    >
                        {/* Informasi Menu */}
                        <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>{menu.nama}</h3>
                        <p style={{ color: "#666", fontSize: "14px" }}>{menu.deskripsi}</p>
                        <p style={{ fontWeight: "bold", color: "#d32f2f" }}>
                            Rp {menu.harga.toLocaleString()}
                        </p>
                        <small style={{ color: "#888" }}>Kategori: {menu.kategori}</small>

                        <hr style={{ margin: "15px 0", border: "0.5px solid #eee" }} />

                        {/* Area Tombol - Tanpa Logic Berat */}
                        <button 
                            onClick={() => navigate(`/detail/${menu.id}`)}
                            style={{ backgroundColor: "#2196f3", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
                        >
                            Lihat Detail
                        </button>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button 
                                onClick={() => dispatch(deleteMenu(menu.id))}
                                style={{ backgroundColor: "#ff5252", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
                            >
                                Hapus
                            </button>

                            <button 
                                onClick={() => handleDelete(menu.id)}
                                style={{ backgroundColor: "#4caf50", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" }}
                            >
                                Edit
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tombol Tambah Menu Baru */}
            <button 
                onClick={() => navigate('/add')}
                style={{ marginTop: "30px", padding: "10px 20px", backgroundColor: "#2196f3", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
                + Tambah Menu Baru
            </button>
        </div>
    );
}