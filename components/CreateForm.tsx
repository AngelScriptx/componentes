'use client'
import { useEffect, useState } from 'react';
import { CssBaseline, ThemeProvider, createTheme, 
    Modal,
    TextField, 
    Autocomplete, 
    Button,
 } from '@mui/material';

const theme = createTheme({
  palette: {
    mode: 'dark',
  },
});

export default function CreateForm() {
  const [open, setOpen] = useState(false);
  const [option, setOption] = useState<{ id: number; label: string } | null>(null);

  const handleChange = (event: any, newValue: { id: number; label: string } | null) => {
    setOption(newValue);
  };

  const handleOpen = () => setOpen(prev => !prev);

  useEffect(() => {
    console.log(option);
  }, [option]); // escuchar cambios en option

  const options = [
    { id: 1, label: 'Option 1' },
    { id: 2, label: 'Option 2' },
    { id: 3, label: 'Option 3' },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Button variant="contained" onClick={handleOpen}>Abrir Modal</Button>
      <Modal open={open} onClose={handleOpen} className='flex justify-center items-center'>
        <div className='w-[95dvw] h-[98dvh] bg-[#0a0a0a] p-4 flex flex-col justify-between'>
          <h2>Create Item</h2>
          <form>
            <TextField label="Name" fullWidth margin="normal" />

            <Autocomplete
              options={options}
              value={option}
              onChange={handleChange}
              getOptionLabel={(option) => option.label}
              renderInput={(params) => <TextField {...params} label="Select an option" margin="normal" />}
              fullWidth
            />
          </form>

          <div className='flex justify-center gap-2 mt-4'>
            <Button variant="contained" color="primary" onClick={handleOpen}>
              Cancelar
            </Button>
            <Button variant="contained" color="primary" type="submit">
              CREAR
            </Button>
          </div>
        </div>
      </Modal>
    </ThemeProvider>
  );
}
