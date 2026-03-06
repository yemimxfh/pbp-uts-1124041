import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Buku {
  id: string;
  judul: string;
  deskripsi: string;
  tahun: number;
  status: 'available' | 'borrowed';
  kategori: 'komik' | 'majalah' | 'novel';
  peminjam: string | null; 
//   imageUrl: [
//   {
//     img: "https://uts-pbp-0sipdzol.hansyulian.space/images/majalah-2.jpg",
//   },
//   {
//     img: 'https://uts-pbp-0sipdzol.hansyulian.space/images/majalah-3.jpg',
//   },
//   {
//     img: 'https://uts-pbp-0sipdzol.hansyulian.space/images/majalah-4.jpg',
//   },
//   {
//     img: 'https://uts-pbp-0sipdzol.hansyulian.space/images/majalah-5.jpg',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1588436706487-9d55d73a39e3',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1574180045827-681f8a1a9622',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62',
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4',
//   },
// ];

}

interface BukuState {
  items: Buku[];
}

const initialState: BukuState = {
  items: [], 
};

const bukuSlice = createSlice({
  name: 'buku',
  initialState,
  reducers: {
    setBukuBuku: (state, action: PayloadAction<Buku[]>) => {
      state.items = action.payload;
    },
    // setBuku: (state, action: PayloadAction<Buku[]>) => {
    //   state.items = action.payload;
    // }
    deleteBuku: (state, action: PayloadAction<string>) => {
        state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateBuku: (state, action: PayloadAction<Buku>) => {
        state.items = state.items.map((item) => 
        item.id === action.payload.id ? action.payload : item);
    }

  },
});

export const { setBukuBuku, deleteBuku, updateBuku } = bukuSlice.actions;
export default bukuSlice.reducer;