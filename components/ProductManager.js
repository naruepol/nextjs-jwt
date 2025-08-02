import { useState, useEffect } from 'react';
import styles from './ProductManager.module.css';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: ''
  });

  // Fetch products
  const fetchProducts = async (search = '') => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        setError('Please login to access products');
        return;
      }

      const url = search 
        ? `/api/products?search=${encodeURIComponent(search)}`
        : '/api/products';
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data);
      } else {
        if (response.status === 401 || response.status === 403) {
          setError('Session expired. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        } else {
          setError(data.message);
        }
      }
    } catch (error) {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(searchTerm);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const url = editingProduct 
        ? `/api/products/${editingProduct.id}`
        : '/api/products';
      
      const method = editingProduct ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        await fetchProducts();
        resetForm();
        setError('');
      } else {
        if (response.status === 401 || response.status === 403) {
          setError('Session expired. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        } else {
          setError(data.message);
        }
      }
    } catch (error) {
      setError('Failed to save product');
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();

      if (data.success) {
        await fetchProducts();
        setError('');
      } else {
        if (response.status === 401 || response.status === 403) {
          setError('Session expired. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        } else {
          setError(data.message);
        }
      }
    } catch (error) {
      setError('Failed to delete product');
    }
  };

  // Handle edit
  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      stock: product.stock.toString()
    });
    setIsCreating(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      stock: ''
    });
    setIsCreating(false);
    setEditingProduct(null);
  };

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (loading) {
    return <div className={styles.loading}>Loading products...</div>;
  }

  return (
    <div className={styles.container}>
      <h1>Product Management</h1>
      
      {error && <div className={styles.error}>{error}</div>}

      {/* Search */}
      <form onSubmit={handleSearch} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
        <button type="submit" className={styles.searchButton}>Search</button>
        <button 
          type="button" 
          onClick={() => {
            setSearchTerm('');
            fetchProducts();
          }}
          className={styles.clearButton}
        >
          Clear
        </button>
      </form>

      {/* Add/Edit Product Form */}
      {isCreating && (
        <div className={styles.formContainer}>
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Price:</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Category:</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Stock:</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleInputChange}
                min="0"
                required
              />
            </div>
            <div className={styles.formActions}>
              <button type="submit" className={styles.saveButton}>
                {editingProduct ? 'Update' : 'Create'} Product
              </button>
              <button type="button" onClick={resetForm} className={styles.cancelButton}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product List */}
      <div className={styles.actions}>
        <button 
          onClick={() => setIsCreating(true)} 
          className={styles.addButton}
          disabled={isCreating}
        >
          Add Product
        </button>
      </div>

      <div className={styles.productGrid}>
        {products.map(product => (
          <div key={product.id} className={styles.productCard}>
            <h3>{product.name}</h3>
            <p className={styles.description}>{product.description}</p>
            <p className={styles.price}>${product.price}</p>
            <p className={styles.category}>Category: {product.category}</p>
            <p className={styles.stock}>Stock: {product.stock}</p>
            <p className={styles.dates}>
              Created: {new Date(product.createdAt).toLocaleDateString()}
            </p>
            <div className={styles.cardActions}>
              <button 
                onClick={() => handleEdit(product)}
                className={styles.editButton}
              >
                Edit
              </button>
              <button 
                onClick={() => handleDelete(product.id)}
                className={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className={styles.noProducts}>
          No products found. {searchTerm && 'Try a different search term or '}
          <button onClick={() => setIsCreating(true)} className={styles.linkButton}>
            add a new product
          </button>.
        </div>
      )}
    </div>
  );
};

export default ProductManager;
