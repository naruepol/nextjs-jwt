// Example product data
let products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    description: "Latest iPhone with A17 Pro chip and titanium design",
    price: 999.99,
    category: "Electronics",
    stock: 50,
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z"
  },
  {
    id: 2,
    name: "MacBook Air M3",
    description: "Ultra-thin laptop with M3 chip and 18-hour battery life",
    price: 1299.99,
    category: "Electronics",
    stock: 25,
    createdAt: "2024-01-16T14:20:00Z",
    updatedAt: "2024-01-16T14:20:00Z"
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    description: "Premium noise-canceling wireless headphones",
    price: 399.99,
    category: "Audio",
    stock: 75,
    createdAt: "2024-01-17T09:15:00Z",
    updatedAt: "2024-01-17T09:15:00Z"
  },
  {
    id: 4,
    name: "Samsung Galaxy S24",
    description: "Flagship Android phone with AI features",
    price: 899.99,
    category: "Electronics",
    stock: 40,
    createdAt: "2024-01-18T11:45:00Z",
    updatedAt: "2024-01-18T11:45:00Z"
  },
  {
    id: 5,
    name: "Nintendo Switch OLED",
    description: "Gaming console with vibrant OLED screen",
    price: 349.99,
    category: "Gaming",
    stock: 30,
    createdAt: "2024-01-19T16:30:00Z",
    updatedAt: "2024-01-19T16:30:00Z"
  }
];

let nextId = 6;

// Helper functions
export function getAllProducts() {
  return products;
}

export function getProductById(id) {
  return products.find(product => product.id === parseInt(id));
}

export function createProduct(productData) {
  const newProduct = {
    id: nextId++,
    ...productData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  products.push(newProduct);
  return newProduct;
}

export function updateProduct(id, productData) {
  const index = products.findIndex(product => product.id === parseInt(id));
  if (index === -1) return null;
  
  products[index] = {
    ...products[index],
    ...productData,
    id: parseInt(id),
    updatedAt: new Date().toISOString()
  };
  return products[index];
}

export function deleteProduct(id) {
  const index = products.findIndex(product => product.id === parseInt(id));
  if (index === -1) return false;
  
  products.splice(index, 1);
  return true;
}

export function searchProducts(query) {
  const searchTerm = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
}
