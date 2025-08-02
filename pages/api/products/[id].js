import { getProductById, updateProduct, deleteProduct } from '../../../data/products';
import { withAuth } from '../../../lib/auth';

async function handler(req, res) {
  const { method, query } = req;
  const { id } = query;

  switch (method) {
    case 'GET':
      try {
        const product = getProductById(id);
        
        if (!product) {
          return res.status(404).json({
            success: false,
            message: 'Product not found'
          });
        }

        res.status(200).json({
          success: true,
          data: product
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Error fetching product',
          error: error.message
        });
      }
      break;

    case 'PUT':
      try {
        const { name, description, price, category, stock } = req.body;

        // Check if product exists
        const existingProduct = getProductById(id);
        if (!existingProduct) {
          return res.status(404).json({
            success: false,
            message: 'Product not found'
          });
        }

        // Validation
        if (price && price <= 0) {
          return res.status(400).json({
            success: false,
            message: 'Price must be greater than 0'
          });
        }

        const updateData = {};
        if (name) updateData.name = name;
        if (description) updateData.description = description;
        if (price) updateData.price = parseFloat(price);
        if (category) updateData.category = category;
        if (stock !== undefined) updateData.stock = parseInt(stock);

        const updatedProduct = updateProduct(id, updateData);

        res.status(200).json({
          success: true,
          data: updatedProduct,
          message: 'Product updated successfully'
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Error updating product',
          error: error.message
        });
      }
      break;

    case 'DELETE':
      try {
        const deleted = deleteProduct(id);
        
        if (!deleted) {
          return res.status(404).json({
            success: false,
            message: 'Product not found'
          });
        }

        res.status(200).json({
          success: true,
          message: 'Product deleted successfully'
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Error deleting product',
          error: error.message
        });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
      res.status(405).json({
        success: false,
        message: `Method ${method} not allowed`
      });
  }
}

export default withAuth(handler);
