import swaggerSpec from '../../lib/swagger';

export default function handler(req, res) {
  const { method } = req;

  if (method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(swaggerSpec);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).json({
      success: false,
      message: `Method ${method} not allowed`
    });
  }
}
