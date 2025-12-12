import React from 'react';
import { Link } from 'react-router-dom';


const FeaturedCategories = () => {
  const categories = [
    {
      id: 1,
      title: 'Formal Wear',
      count: '24 Items',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 2,
      title: 'Casual Wear',
      count: '36 Items',
      image: 'https://images.unsplash.com/photo-1520367445093-50dc08a59d9d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 3,
      title: 'Accessories',
      count: '18 Items',
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    },
    {
      id: 4,
      title: 'Footwear',
      count: '22 Items',
      image: 'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80'
    }
  ];

  return (
    <section className="featured-categories">
      <div className="container">
        <h2 className="section-title">Featured Categories</h2>
        <div className="categories-grid">
          {categories.map(category => (
            <div key={category.id} className="category-card">
              <img src={category.image} alt={category.title} className="category-img" />
              <div className="category-info">
                <h3 className="category-title">{category.title}</h3>
                <p className="category-count">{category.count}</p>
                <a href={`/category/${category.id}`} className="btn btn-outline" component={Link} to="/cart">Shop Now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;