import { useState } from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'
import SearchFilter from './components/SearchFilter'
import ItemForm from './components/ItemForm'
import ProductList from './components/ProductList'

const initialProducts = [
  { id: 1, name: 'Laptop', price: 'ksh100000', category: 'Electronics', inStock: true },
  { id: 2, name: 'Phone', price: 'ksh69900', category: 'Electronics', inStock: false },
  { id: 3, name: 'Tablet', price: 'ksh49900', category: 'Electronics', inStock: true },
  { id: 4, name: 'Chocolate', price: 'ksh19900', category: 'Food', inStock: false },
]


function App() {
  const [products, setProducts] = useState(initialProducts)
  const [showInStockOnly, setShowInStockOnly] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const normalizedSearch = searchTerm.trim().toLowerCase()
  const filteredProducts = products.filter((product) => {
    const matchesStock = showInStockOnly ? product.inStock : true
    const matchesCategory =
      selectedCategory === 'All' ? true : product.category === selectedCategory
    const matchesSearch =
      normalizedSearch === ''
        ? true
        : product.name.toLowerCase().includes(normalizedSearch)

    return matchesStock && matchesCategory && matchesSearch
  })

  const handleRemoveProduct = (id) => {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== id),
    )
  }

  const handleSearchChange = (newSearchText) => {
    setSearchTerm(newSearchText)
  }

  const handleItemFormSubmit = (newItemData) => {
    setProducts((currentProducts) => {
      const nextId =
        currentProducts.length > 0
          ? Math.max(...currentProducts.map((product) => product.id)) + 1
          : 1

      return [...currentProducts, { id: nextId, ...newItemData }]
    })
  }

  return (
    <>
      <Box sx={{ maxWidth: 980, margin: '0 auto', padding: { xs: 2, sm: 3 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          sx={{ marginBottom: 2 }}
        >
          <Box>
            <Typography
              variant="h4"
              component="h1"
              sx={{ fontWeight: 800, letterSpacing: '-0.03em', color: '#102a43' }}
            >
              Product Dashboard
            </Typography>
            <Typography variant="body2" sx={{ color: '#486581' }}>
              Search, filter, and manage your shopping items in one place.
            </Typography>
          </Box>

          <Button
            variant={showInStockOnly ? 'contained' : 'outlined'}
            onClick={() => setShowInStockOnly((current) => !current)}
            sx={{
              borderRadius: '999px',
              textTransform: 'none',
              fontWeight: 700,
              borderColor: '#006d77',
              color: showInStockOnly ? '#ffffff' : '#006d77',
              backgroundColor: showInStockOnly ? '#006d77' : 'transparent',
              '&:hover': {
                borderColor: '#005760',
                backgroundColor: showInStockOnly ? '#005760' : 'rgba(0, 109, 119, 0.08)',
              },
            }}
          >
            {showInStockOnly ? 'Show All Products' : 'Show In-Stock Only'}
          </Button>
        </Stack>

        <Box
          sx={{
            borderRadius: 5,
            padding: { xs: 2, sm: 3 },
            background: 'rgba(255, 255, 255, 0.78)',
            border: '1px solid rgba(255, 255, 255, 0.68)',
            boxShadow: '0 22px 40px rgba(16, 42, 67, 0.14)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <SearchFilter
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
            onSearchChange={handleSearchChange}
            onCategoryChange={setSelectedCategory}
          />

        <ItemForm
          onItemFormSubmit={handleItemFormSubmit}
          selectedCategory={selectedCategory}
        />

          <ProductList products={filteredProducts} onRemoveProduct={handleRemoveProduct} />
        </Box>
      </Box>
    </>
  )
}

export default App
