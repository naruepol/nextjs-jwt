import { useState } from 'react'
import Link from 'next/link'
import Button from '../components/Button'
import styles from '../styles/home.module.css'

function Home() {

  return (
    <main className={styles.main}>
      <h1>Product Management System with JWT</h1>
      <p>
        A complete product management API with JWT authentication, featuring CRUD operations,
        search functionality, pagination, and comprehensive API documentation.
      </p>
      <hr className={styles.hr} />
      
      <div style={{ marginBottom: '30px' }}>
        <h2>🔐 Authentication Required</h2>
        <p>All product management features now require authentication. Please login or register to continue.</p>
        
        <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
          <Link href="/login">
            <Button>Login</Button>
          </Link>
          <Link href="/register">
            <Button>Register</Button>
          </Link>
        </div>
        
        <div style={{ 
          backgroundColor: '#e3f2fd', 
          padding: '15px', 
          borderRadius: '8px', 
          marginTop: '20px',
          fontSize: '14px'
        }}>
          <strong>Demo Accounts:</strong><br />
          <strong>Admin:</strong> username: admin, password: admin123<br />
          <strong>User:</strong> username: user, password: user123
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>📚 Features</h2>
        <ul style={{ textAlign: 'left', maxWidth: '500px' }}>
          <li>JWT-based authentication and authorization</li>
          <li>Complete CRUD operations for products</li>
          <li>Search functionality across products</li>
          <li>Pagination support</li>
          <li>Interactive API documentation with Swagger UI</li>
          <li>Real-time form validation</li>
          <li>Responsive design</li>
        </ul>
      </div>

      <div>
        <h2>🚀 Quick Links</h2>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/api-docs">
            <Button>API Documentation</Button>
          </Link>
          <Link href="/products">
            <Button>Product Manager</Button>
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Home
