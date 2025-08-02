import { getAllProducts, createProduct } from '../../../data/products';
import { withAuth } from '../../../lib/auth';

async function handler(req, res) {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      try {
        // Handle search query
        if (query.search) {
          const { searchProducts } = require('../../../data/products');
          const results = searchProducts(query.search);
          return res.status(200).json({
            success: true,
            data: results,
            count: results.length
          });
        }

        // Handle pagination
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;

        const allProducts = getAllProducts();
        const paginatedProducts = allProducts.slice(startIndex, endIndex);

        res.status(200).json({
          success: true,
          data: paginatedProducts,
          pagination: {
            current: page,
            pages: Math.ceil(allProducts.length / limit),
            count: allProducts.length
          }
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Error fetching products',
          error: error.message
        });
      }
      break;

    case 'POST':
      try {
        const { name, description, price, category, stock } = req.body;

        // Validation
        if (!name || !description || !price || !category) {
          return res.status(400).json({
            success: false,
            message: 'Missing required fields: name, description, price, category'
          });
        }

        if (price <= 0) {
          return res.status(400).json({
            success: false,
            message: 'Price must be greater than 0'
          });
        }

        const productData = {
          name,
          description,
          price: parseFloat(price),
          category,
          stock: parseInt(stock) || 0
        };

        const newProduct = createProduct(productData);

        res.status(201).json({
          success: true,
          data: newProduct,
          message: 'Product created successfully'
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Error creating product',
          error: error.message
        });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).json({
        success: false,
        message: `Method ${method} not allowed`
      });
  }
}

export default withAuth(handler);
