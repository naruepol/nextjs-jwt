import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import Button from '../components/Button';
import styles from '../styles/home.module.css';

// Dynamically import SwaggerUI to avoid SSR issues
const SwaggerUI = dynamic(() => import('swagger-ui-react'), { ssr: false });

export default function ApiDocs() {
  const [showJson, setShowJson] = useState(false);
  const [swaggerSpec, setSwaggerSpec] = useState(null);

  useEffect(() => {
    // โหลด swagger spec จาก API endpoint แทนการ import โดยตรง
    fetch('/api/swagger')
      .then(res => res.json())
      .then(data => setSwaggerSpec(data))
      .catch(err => console.error('Error loading swagger spec:', err));
  }, []);

  if (!swaggerSpec) {
    return (
      <div className={styles.main}>
        <h1>Loading API Documentation...</h1>
      </div>
    );
  }

  return (
    <div className={styles.main}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <h1>API Documentation</h1>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Button onClick={() => setShowJson(!showJson)}>
            {showJson ? 'Hide JSON' : 'Show JSON'}
          </Button>
          <Button onClick={() => window.open('/products', '_blank')}>
            Open Product Manager
          </Button>
        </div>
      </div>

      <div style={{
        backgroundColor: '#f5f5f5',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        border: '1px solid #ddd'
      }}>
        <h3>Product Management API</h3>
        <p>
          This interactive documentation allows you to explore and test the Product Management API endpoints.
          You can make real API calls directly from this interface.
        </p>
        <ul style={{ marginLeft: '20px' }}>
          <li><strong>Try it out</strong>: Click on any endpoint to expand it and test with real data</li>
          <li><strong>Authentication</strong>: JWT token required for product endpoints (use Bearer token in Authorization header)</li>
          <li><strong>Base URL</strong>: All endpoints are relative to <code>http://localhost:3000</code></li>
          <li><strong>Response Format</strong>: All responses are in JSON format</li>
        </ul>
      </div>

      {showJson && (
        <div style={{
          backgroundColor: '#fff',
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h4>OpenAPI 3.0 Specification (JSON)</h4>
          <pre style={{
            backgroundColor: '#f8f8f8',
            padding: '15px',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '12px',
            maxHeight: '400px'
          }}>
            {JSON.stringify(swaggerSpec, null, 2)}
          </pre>
        </div>
      )}

      <div style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#fff'
      }}>
        <SwaggerUI 
          spec={swaggerSpec}
          docExpansion="list"
          defaultModelsExpandDepth={2}
          defaultModelExpandDepth={2}
        />
      </div>

      <div style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#f0f7ff',
        borderRadius: '8px',
        border: '1px solid #0070f3'
      }}>
        <h3>Quick Start Examples</h3>
        <p>Here are some quick examples to get you started with the API:</p>
        
        <h4>1. Get All Products</h4>
        <pre style={{
          backgroundColor: '#fff',
          padding: '10px',
          borderRadius: '4px',
          fontSize: '12px',
          overflow: 'auto'
        }}>
{`curl -X GET "http://localhost:3000/api/products" \\
     -H "accept: application/json"`}
        </pre>

        <h4>2. Create a New Product</h4>
        <pre style={{
          backgroundColor: '#fff',
          padding: '10px',
          borderRadius: '4px',
          fontSize: '12px',
          overflow: 'auto'
        }}>
{`curl -X POST "http://localhost:3000/api/products" \\
     -H "accept: application/json" \\
     -H "Content-Type: application/json" \\
     -d '{
       "name": "Test Product",
       "description": "A test product for API demo",
       "price": 29.99,
       "category": "Test",
       "stock": 100
     }'`}
        </pre>

        <h4>3. Search Products</h4>
        <pre style={{
          backgroundColor: '#fff',
          padding: '10px',
          borderRadius: '4px',
          fontSize: '12px',
          overflow: 'auto'
        }}>
{`curl -X GET "http://localhost:3000/api/products?search=iPhone" \\
     -H "accept: application/json"`}
        </pre>
      </div>
    </div>
  );
}

// Add custom CSS for Swagger UI
export async function getStaticProps() {
  return {
    props: {},
  };
}
