import { FormControl, InputLabel, MenuItem, Select, Stack, TextField } from '@mui/material'

function SearchFilter({ searchTerm, selectedCategory, onSearchChange, onCategoryChange }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{
        marginBottom: 3,
        padding: 2,
        borderRadius: 3,
        border: '1px solid #d6e4f0',
        backgroundColor: '#ffffff',
      }}
    >
      <TextField
        label="Search items"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        fullWidth
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
          },
        }}
      />

      <FormControl sx={{ minWidth: 180 }}>
        <InputLabel id="category-filter-label">Category</InputLabel>
        <Select
          labelId="category-filter-label"
          label="Category"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          sx={{ borderRadius: 2 }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Electronics">Electronics</MenuItem>
          <MenuItem value="Produce">Produce</MenuItem>
          <MenuItem value="Dairy">Dairy</MenuItem>
          <MenuItem value="Food">Food</MenuItem>
          <MenuItem value="Household">Household</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  )
}

export default SearchFilter
