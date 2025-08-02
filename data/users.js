import bcrypt from 'bcryptjs';

// In a real application, this would be stored in a database
let users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    password: '$2a$10$8KaMe.EpL8LfhGBBjmGzJe6aQ6KKx8aOsD8Kj.zLrNGCB3LGlIhS.' // password: admin123
  },
  {
    id: 2,
    username: 'user',
    email: 'user@example.com', 
    password: '$2a$10$L8Bc8nfYCnSb8VpY5y8O3Oe4z2L.K8cH2A8bZ3E6vKl1aJ9M0nY5a' // password: user123
  }
];

let nextUserId = 3;

export function getAllUsers() {
  return users.map(user => {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  });
}

export function getUserById(id) {
  const user = users.find(u => u.id === parseInt(id));
  if (user) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
}

export function getUserByUsername(username) {
  return users.find(u => u.username === username);
}

export function getUserByEmail(email) {
  return users.find(u => u.email === email);
}

export async function createUser(userData) {
  const { username, email, password } = userData;
  
  // Check if user already exists
  if (getUserByUsername(username) || getUserByEmail(email)) {
    throw new Error('User already exists');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = {
    id: nextUserId++,
    username,
    email,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  users.push(newUser);

  // Return user without password
  const { password: _, ...userWithoutPassword } = newUser;
  return userWithoutPassword;
}

export async function validateUserCredentials(username, password) {
  const user = getUserByUsername(username);
  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return null;
  }

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
