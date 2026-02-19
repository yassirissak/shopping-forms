import { Stack, Typography } from '@mui/material'
import ProductCard from './ProductCard'

function ProductList({ products, onRemoveProduct }) {
  if (products.length === 0) {
    return (
      <Typography
        variant="body1"
        role="status"
        sx={{
          padding: 2,
          borderRadius: 2,
          backgroundColor: '#ffffff',
          border: '1px solid #d6e4f0',
          color: '#486581',
        }}
      >
        No products available right now.
      </Typography>
    )
  }

  const hasInStockItems = products.some((product) => product.inStock)

  return (
    <>
      {!hasInStockItems && (
        <Typography
          variant="body1"
          role="alert"
          sx={{
            marginBottom: 2,
            padding: 1.25,
            borderRadius: 2,
            backgroundColor: '#fff2f0',
            border: '1px solid #ffc9c2',
            color: '#b42318',
          }}
        >
          No products are currently in stock.
        </Typography>
      )}

      <Stack spacing={2} key={products.map((product) => product.id).join('-')}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onRemove={() => onRemoveProduct(product.id)}
          />
        ))}
      </Stack>
    </>
  )
}

export default ProductList
