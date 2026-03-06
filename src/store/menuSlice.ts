import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
//Eh, aturan main buat urusan makanan ada di file menuSlice ya
// 1. Tentukan bentuk data menu kita. 
// Kamu kasih tahu TypeScript kalau setiap makanan itu WAJIB 
// punya id, name, price, dan category
// Kalau besok dosen minta bikin "Daftar Mahasiswa", kamu tinggal ganti:
// Menu jadi Mahasiswa.
// Isi datanya (id, nama, nim).
// setMenus jadi setMahasiswa.
// addMenu jadi addMahasiswa.
export interface Menu {
  id: string;
  nama: string;
  harga: number;
  kategory: string;
  size: 'Small' | 'Medium' | 'Large'; // Langsung dikunci di sini
  kategori: 'Makanan' | 'Minuman' | 'Dessert'; // Langsung dikunci di sini
  deskripsi: string;
}

interface MenuState {
  items: Menu[];
}

const initialState: MenuState = {
  items: [], 
};

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setMenus: (state, action: PayloadAction<Menu[]>) => {
      state.items = action.payload;
    },
    addMenu: (state, action: PayloadAction<Menu>) => {
      state.items.push(action.payload);
    },
    deleteMenu: (state, action: PayloadAction<string>) => {
        state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateMenu: (state, action: PayloadAction<Menu>) => {
        state.items = state.items.map((item) => 
        item.id === action.payload.id ? action.payload : item);
    }
  },
});

export const { setMenus, addMenu, deleteMenu, updateMenu } = menuSlice.actions;
export default menuSlice.reducer;