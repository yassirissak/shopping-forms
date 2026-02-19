import { useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

function ItemForm({ onItemFormSubmit, selectedCategory }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [inStock, setInStock] = useState(true)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (name.trim() === '' || price.trim() === '') {
      return
    }

    onItemFormSubmit({
      name: name.trim(),
      price: price.trim(),
      category: selectedCategory === 'All' ? 'Produce' : selectedCategory,
      inStock,
    })

    setName('')
    setPrice('')
    setInStock(true)
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        marginBottom: 3,
        padding: 2,
        borderRadius: 3,
        border: '1px solid #d6e4f0',
        backgroundColor: '#ffffff',
      }}
    >
      <Typography variant="h6" component="h2" sx={{ marginBottom: 1, fontWeight: 800, color: '#102a43' }}>
        Add New Item
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
        <TextField
          label="Item name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          fullWidth
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
        />

        <TextField
          label="Price"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          fullWidth
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
        />

        <FormControlLabel
          control={<Checkbox checked={inStock} onChange={(event) => setInStock(event.target.checked)} />}
          label="In Stock"
          sx={{ color: '#334e68' }}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            borderRadius: '999px',
            textTransform: 'none',
            fontWeight: 700,
            paddingX: 2.5,
            backgroundColor: '#0f4c5c',
            '&:hover': { backgroundColor: '#0b3b47' },
          }}
        >
          Add Item
        </Button>
      </Stack>
    </Box>
  )
}

export default ItemForm
