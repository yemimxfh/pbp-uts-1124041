import { GlobalStyles } from '@mui/material';
import { Routes, Route } from 'react-router';
import BukuList from './BukuList.tsx'
import BukuForm from './BukuForm.tsx';
import BukuDetail from './BukuDetail.tsx';

export default function App() {
  return (
    <>
      <GlobalStyles styles={{
        body: { 
          backgroundColor: '#f0f0f0',
          margin: 0, 
          padding: 0,
          width: '100%',
          overflowX: 'hidden'
        }
      }} />
      <Routes>
        <Route path="/" element={<BukuList />} />
        <Route path="/edit/:id" element={<BukuForm />} />
        <Route path="/detail/:id" element={<BukuDetail />} />
      </Routes>
    </>
  );
}
