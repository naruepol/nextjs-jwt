import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import ProductManager from '../components/ProductManager';
import Button from '../components/Button';
import styles from '../styles/home.module.css';

export default function Products() {
  const [showDemo, setShowDemo] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    
    try {
      setUser(JSON.parse(userData));
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.main}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Product Management System</h1>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span>Welcome, {user.username}!</span>
          <Button onClick={() => setShowDemo(!showDemo)}>
            {showDemo ? 'Hide Demo' : 'Show API Demo'}
          </Button>
          <Button onClick={handleLogout} style={{ backgroundColor: '#dc3545' }}>
            Logout
          </Button>
        </div>
      </div>
      
      {showDemo && (
        <div style={{ 
          backgroundColor: '#f5f5f5', 
          padding: '20px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          border: '1px solid #ddd'
        }}>
          <h3>API Endpoints Demo</h3>
          <p><strong>🔒 Authentication Required:</strong> All product endpoints now require a valid JWT token.</p>
          <p>The following API endpoints are available:</p>
          <ul style={{ marginLeft: '20px' }}>
            <li><strong>POST /api/auth/login</strong> - User login</li>
            <li><strong>POST /api/auth/register</strong> - User registration</li>
            <li><strong>GET /api/auth/profile</strong> - Get user profile</li>
            <li><strong>GET /api/products</strong> - Get all products (supports pagination and search)</li>
            <li><strong>POST /api/products</strong> - Create a new product</li>
            <li><strong>GET /api/products/[id]</strong> - Get a specific product</li>
            <li><strong>PUT /api/products/[id]</strong> - Update a specific product</li>
            <li><strong>DELETE /api/products/[id]</strong> - Delete a specific product</li>
          </ul>
          <p><strong>Example API calls with authentication:</strong></p>
          <pre style={{ 
            backgroundColor: '#fff', 
            padding: '10px', 
            borderRadius: '4px',
            fontSize: '12px',
            overflow: 'auto'
          }}>
{`// Login first
fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin123' })
})

// Then use the token for authenticated requests
const token = 'your-jwt-token-here';

// Get all products
fetch('/api/products', {
  headers: { 'Authorization': \`Bearer \${token}\` }
})

// Search products
fetch('/api/products?search=iPhone', {
  headers: { 'Authorization': \`Bearer \${token}\` }
})

// Create a product
fetch('/api/products', {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': \`Bearer \${token}\`
  },
  body: JSON.stringify({
    name: 'New Product',
    description: 'Product description',
    price: 99.99,
    category: 'Electronics',
    stock: 10
  })
})`}
          </pre>
        </div>
      )}
      
      <ProductManager />
    </div>
  );
}
