# API-Driven Product Catalog Application - Development Guide

## Project Overview

This is a modern React web application that demonstrates an API-driven product catalog with filtering, searching, and shopping cart capabilities. The project is built with React 19, Vite, and uses the FakeStore API for product data.

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:** Navigate to `http://localhost:5173/`

### Production Build

```bash
npm run build      # Create optimized production build
npm run preview    # Preview the production build locally
```

## Project Structure

```
src/
├── components/           # React components
│   ├── ProductList.jsx  # Product grid component
│   ├── ProductCard.jsx  # Individual product card
│   ├── SearchBar.jsx    # Search functionality
│   ├── FilterPanel.jsx  # Filters (category, price)
│   └── Cart.jsx         # Shopping cart view
├── App.jsx              # Main application component
├── App.css              # Application stylesheet
├── index.jsx            # React entry point
└── index.css            # Global styles
```

## Key Features

- **Product Display:** Grid layout showing products from API
- **Search:** Real-time search by title and description
- **Filtering:** 
  - Category filter (radio buttons)
  - Price range filter (inputs + slider)
- **Shopping Cart:** Add/remove items, adjust quantities
- **Responsive Design:** Works on desktop, tablet, and mobile
- **Modern UI:** Gradient headers, smooth animations, clean design

## Architecture

### State Management
The main App component manages global state:
- `products` - All products from API
- `filteredProducts` - Products after applying filters
- `cartItems` - Items in shopping cart
- `searchTerm` - Current search input
- `selectedCategory` - Active category filter
- `priceRange` - Min/max price filter

### Data Flow
```
API (FakeStore) 
    ↓
App fetches products (useEffect)
    ↓
Filters applied (searchTerm, category, price)
    ↓
Components render filtered products
    ↓
User interactions update state
```

## API Information

**API Used:** FakeStore API
- **URL:** `https://fakestoreapi.com/products`
- **Method:** GET
- **Response:** Array of ~20 products
- **Rate Limit:** None (free public API)

**Product Object Structure:**
```javascript
{
  id: number,
  title: string,
  price: number,
  description: string,
  category: string,
  image: string,
  rating: {
    rate: number,
    count: number
  }
}
```

## Customization Guide

### Add a New Filter

1. Add state in `App.jsx`:
```javascript
const [newFilter, setNewFilter] = useState('')
```

2. Update `useEffect` that applies filters:
```javascript
filtered = filtered.filter(/* your filter logic */)
```

3. Create new filter component (if needed)

### Change API Endpoint

In `App.jsx`, update the `fetchProducts` function:
```javascript
const response = await axios.get('YOUR_API_ENDPOINT')
```

### Modify Styling

- Edit `App.css` for component styles
- Edit `index.css` for global styles
- Update CSS Grid columns: `grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`

### Add New Component

1. Create file in `src/components/ComponentName.jsx`
2. Export as default: `export default ComponentName`
3. Import in `App.jsx`: `import ComponentName from './components/ComponentName'`
4. Use in JSX: `<ComponentName props={values} />`

## Common Tasks

### Debug Filter Issues

Add console logs in the filter useEffect:
```javascript
useEffect(() => {
  console.log('Filter values:', { searchTerm, selectedCategory, priceRange })
  console.log('Products before filter:', filteredProducts.length)
  // ... filtering logic
}, [searchTerm, selectedCategory, priceRange, products])
```

### Handle API Errors

Error handling is already implemented with try-catch and state:
```javascript
const [error, setError] = useState(null)
// ... error is displayed in UI
```

### Test with Different Product Count

To test pagination or loading, you can create mock data:
```javascript
const mockProducts = Array(50).fill(null).map((_, i) => ({
  id: i,
  title: `Product ${i}`,
  // ... other fields
}))
```

## Performance Tips

1. **Optimize Product Images:** Images from API are already cached by browser
2. **Debounce Search:** Add debounce to search input if API calls get too frequent
3. **Memoization:** Use `React.memo()` for ProductCard to prevent unnecessary re-renders
4. **Code Splitting:** Lazy load components with `React.lazy()` if app grows

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag 'dist' folder to Netlify
```

### Deploy to GitHub Pages
Update `vite.config.js`:
```javascript
export default defineConfig({
  base: '/repository-name/',
  // ...
})
```

Then:
```bash
npm run build
# Push dist folder to gh-pages branch
```

## Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### Images not loading
- Check image URLs in API response
- Use placeholder if URL is broken (already implemented)

### Filters not working
- Check console for JavaScript errors
- Verify filter logic in App.jsx useEffect
- Test with console.log statements

### Cart not updating
- Verify `cartItems` state is updating correctly
- Check unique product IDs in API response
- Ensure quantity calculations are correct

## Browser DevTools Tips

1. **React DevTools:** Inspect component hierarchy and props
2. **Network Tab:** Monitor API calls to FakeStore API
3. **Console:** Check for JavaScript errors
4. **Sources:** Debug JavaScript code with breakpoints

## Development Best Practices

1. **Component Naming:** PascalCase for components, camelCase for functions
2. **Props Validation:** Document expected props in component comments
3. **Error Handling:** Always wrap API calls in try-catch
4. **CSS Organization:** Group related styles, use semantic class names
5. **State Management:** Lift state to parent when multiple components need it

## Version Information

- React: 19.2.7
- Vite: 8.0.12
- Axios: 1.18.0
- Node: 16+ required
- npm: 8+ recommended

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [FakeStore API](https://fakestoreapi.com)
- [Axios Documentation](https://axios-http.com)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## Support & Feedback

For issues or feature requests, please document:
1. Steps to reproduce
2. Expected vs actual behavior
3. Browser and Node.js version
4. Any error messages from console

---

**Last Updated:** 2024
**Status:** ✅ Production Ready
