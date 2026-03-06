import { useState } from "react";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';


import TextareaAutosize from '@mui/material/TextareaAutosize';
import { NumberField } from "@base-ui/react/number-field";


export default function TambahMenu() {
    const [nama, setNama] = useState('');
    const [description, setDescription] = useState('');
    const [size, setSize] = useState('');
    const [label, setLabel] = useState('');
    const [harga, setHarga] = useState(0);  

    return (
        <Box
            component="form"
            sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
            noValidate
            autoComplete="off"
        >
            <TextField label="Nama Makanan" variant="filled" color="success" value={nama}
            onChange={(e) => setNama(e.target.value)} focused />
            <TextareaAutosize
                aria-label="minimum height"
                minRows={3}
                placeholder="Description"
                style={{ width: 200 }}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                />
            <TextField label="Size" variant="filled" color="success" value={size}
            onChange={(e) => setSize(e.target.value)} focused />
            <TextField label="Label" variant="filled" color="success" value={label}
            onChange={(e) => setLabel(e.target.value)} focused />
            <NumberField
            label="Number Field with Error"
            min={10}
            max={40}
            defaultValue={100}
            size="small"
            error
            />
        </Box>
    );
}