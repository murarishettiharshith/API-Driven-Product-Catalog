# 🛍️ API-Driven Product Catalog Application

A modern, responsive React web application that showcases products from an API with advanced filtering, searching, and cart management capabilities.

## Features

✨ **Key Features:**
- 📱 Responsive Design - Works seamlessly on desktop, tablet, and mobile devices
- 🔍 Search Functionality - Real-time product search by title and description
- 🏷️ Category Filtering - Filter products by category
- 💰 Price Range Filter - Dynamic price filtering with min/max inputs and slider
- 🛒 Shopping Cart - Add/remove products, adjust quantities
- 📊 Product Ratings - Display product ratings and review counts
- 🚀 API Integration - Fetches products from FakeStore API
- ⚡ Fast Performance - Built with Vite for optimized loading
- 🎨 Modern UI - Beautiful gradient design with smooth animations

## Project Structure

```
src/
├── components/
│   ├── ProductList.jsx      # Main product grid component
│   ├── ProductCard.jsx      # Individual product card component
│   ├── SearchBar.jsx        # Search input component
│   ├── FilterPanel.jsx      # Category and price filters
│   └── Cart.jsx             # Shopping cart component
├── App.jsx                  # Main application component
├── App.css                  # Application styles
├── index.jsx                # React entry point
└── index.css                # Global styles
```

## Technologies Used

- **React 19** - UI framework
- **Vite 8** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with modern features (Grid, Flexbox)
- **JavaScript ES6+** - Modern JavaScript

## Installation

1. Navigate to the project directory:
   ```bash
   cd "c:\co1.html\Group prj fedf"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Development Server

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173/`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## API Integration

The application fetches products from the **FakeStore API**:
- **Endpoint:** `https://fakestoreapi.com/products`
- **Features:**
  - Returns ~20 sample products across multiple categories
  - Includes product images, prices, descriptions, and ratings
  - No authentication required

### API Response Example:
```json
{
  "id": 1,
  "title": "Fjallraven - Backpack",
  "price": 109.95,
  "description": "...",
  "category": "electronics",
  "image": "https://...",
  "rating": {
    "rate": 3.9,
    "count": 120
  }
}
```

## Component Documentation

### ProductList
Displays all products in a responsive grid layout with filtering applied.

**Props:**
- `products` - Array of product objects
- `onAddToCart` - Callback function when product is added to cart

### ProductCard
Individual product card showing image, title, category, description, rating, and price.

**Props:**
- `product` - Product object
- `onAddToCart` - Callback function

### SearchBar
Search input for real-time product filtering by title and description.

**Props:**
- `searchTerm` - Current search term
- `onSearchChange` - Callback when search term changes

### FilterPanel
Category and price range filters with interactive controls.

**Props:**
- `categories` - Array of available categories
- `selectedCategory` - Currently selected category
- `onCategoryChange` - Callback for category selection
- `priceRange` - [min, max] price range
- `onPriceChange` - Callback for price range changes

### Cart
Shopping cart display with item quantity controls and order summary.

**Props:**
- `cartItems` - Array of items in cart
- `onRemove` - Callback to remove item
- `onUpdateQuantity` - Callback to update quantity
- `onClear` - Callback to clear entire cart

## Features Explained

### Search
- Real-time search as you type
- Searches through product titles and descriptions
- Case-insensitive matching

### Filtering
- **Categories:** Radio buttons to select product categories
- **Price Range:** 
  - Input fields for min/max price
  - Slider for max price adjustment
  - Live price range display

### Cart Management
- Add products by clicking "Add to Cart"
- Adjust quantities with +/- buttons
- Direct quantity input
- Remove individual items
- Clear entire cart
- Order summary with subtotal, shipping, tax, and total

## Styling

The application uses modern CSS with:
- **CSS Grid** - Product layout
- **Flexbox** - Component layouts
- **Gradients** - Header background
- **Transitions** - Smooth animations
- **Media Queries** - Responsive design
- **Box Shadows** - Depth effects

### Color Scheme
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Accent: `#f59e0b` (Amber - for ratings)
- Background: `#f5f7fa` (Light Gray)
- Text: `#333` (Dark Gray)

## Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 769px - 1199px
- **Mobile:** 480px - 768px
- **Small Mobile:** < 480px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- 🔐 User authentication
- 💳 Payment gateway integration
- 📝 Product reviews and ratings submission
- ❤️ Wishlist functionality
- 📦 Order tracking
- 🌙 Dark mode toggle
- 🌍 Multi-language support
- 📊 Admin dashboard

## Performance Optimizations

- Lazy loading of product images
- Memoized components to prevent unnecessary re-renders
- CSS Grid for efficient layout rendering
- Minified production build
- Optimized bundle size with Vite

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Shopping! 🎉**
