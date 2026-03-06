import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { Link } from 'react-router'; 
import FastfoodIcon from '@mui/icons-material/Fastfood';

export default function Navbar() {
  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#f44336', color: 'whitesmoke'}}> 
      <Toolbar>
        {/* Logo */}
        <FastfoodIcon sx={{ mr: 2, fontSize: 40 }} />
        {/* Menu Navigasi */}
        <Box>
          <Button color="inherit" component={Link} to="/">List Menu</Button>
          <Button color="inherit" component={Link} to="/add">Tambah Menu</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}