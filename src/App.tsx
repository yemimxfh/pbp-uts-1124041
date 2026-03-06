import { GlobalStyles } from '@mui/material';
import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar.tsx'
import MenuList from './MenuList.tsx'
import MenuForm from './MenuForm.tsx';
import MenuDetail from './MenuDetail.tsx';

export default function App() {
  return (
    <>
      <GlobalStyles styles={{
        body: { 
          backgroundColor: '#f44336',
          margin: 0, 
          padding: 0,
          width: '100%',
          overflowX: 'hidden'
        }
      }} />
      
      <Navbar />
      <Routes>
        <Route path="/" element={<MenuList />} />
        <Route path="/add" element={<MenuForm />} />
        <Route path="/edit/:id" element={<MenuForm />} />
        <Route path="/detail/:id" element={<MenuDetail />} />
      </Routes>
    </>
  );
}
