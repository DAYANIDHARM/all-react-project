import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  IconButton,
  Badge
} from '@mui/material';
import Box from '@mui/material/Box';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const ShopPage = () => {
  const products = [
    {
      id: 1,
      title: 'Premium Linen Shirt',
      price: '$89.99',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 2,
      title: 'Slim Fit Chinos',
      price: '$69.99',
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 3,
      title: 'Leather Oxford Shoes',
      price: '$149.99',
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 4,
      title: 'Cashmere Sweater',
      price: '$129.99',
      image: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 5,
      title: 'Denim Jacket',
      price: '$99.99',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  ];

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', color: '#2b6777' }}>
        Our Collection
      </Typography>
      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardMedia
                component="img"
                image={product.image}
                alt={product.title}
                sx={{ height: 300, objectFit: 'cover' }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="h2" sx={{ color: '#2b6777' }}>
                  {product.title}
                </Typography>
                <Typography variant="h6" sx={{ color: '#52ab98', fontWeight: 'bold' }}>
                  {product.price}
                </Typography>
              </CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 2 }}>
                <Button
                  component={Link}
                  to="/cart"
                  variant="contained"
                  sx={{
                    bgcolor: '#2b6777',
                    '&:hover': { bgcolor: '#1a3e4c' }
                  }}
                  startIcon={<ShoppingCartIcon />}
                >
                  Add to Cart
                </Button>
                <IconButton aria-label="add to favorites">
                  <FavoriteBorderIcon sx={{ color: '#2b6777' }} />
                </IconButton>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default ShopPage;