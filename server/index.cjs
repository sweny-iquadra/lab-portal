const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'lab-portal-secret-key';

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads', { recursive: true });
}

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Mock database - in memory for this demo
let users = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    role: 'Admin',
    name: 'Dr. Sarah Johnson',
    email: 'admin@labportal.com'
  },
  {
    id: '2',
    username: 'labstaff',
    password: 'admin123',
    role: 'Lab Staff',
    name: 'Michael Chen',
    email: 'labstaff@labportal.com'
  },
  {
    id: '3',
    username: 'phlebotomist',
    password: 'admin123',
    role: 'Phlebotomist',
    name: 'Lisa Rodriguez',
    email: 'phlebotomist@labportal.com'
  }
];

let orders = [
  {
    id: 'ORD-001',
    patientName: 'John Smith',
    patientId: 'P001',
    testType: 'Complete Blood Count',
    collectionMethod: 'Venipuncture',
    status: 'Completed',
    priority: 'Normal',
    assignedTo: 'Lisa Rodriguez',
    createdDate: '2024-01-15T10:30:00Z',
    collectedDate: '2024-01-15T14:00:00Z',
    completedDate: '2024-01-16T09:15:00Z',
    notes: 'Routine checkup',
    reportFile: null
  },
  {
    id: 'ORD-002',
    patientName: 'Emily Davis',
    patientId: 'P002',
    testType: 'Lipid Panel',
    collectionMethod: 'Venipuncture',
    status: 'In Progress',
    priority: 'High',
    assignedTo: 'Lisa Rodriguez',
    createdDate: '2024-01-16T08:15:00Z',
    collectedDate: '2024-01-16T11:30:00Z',
    completedDate: null,
    notes: 'Fasting required',
    reportFile: null
  },
  {
    id: 'ORD-003',
    patientName: 'Robert Johnson',
    patientId: 'P003',
    testType: 'Urinalysis',
    collectionMethod: 'Clean Catch',
    status: 'Assigned',
    priority: 'Normal',
    assignedTo: 'Lisa Rodriguez',
    createdDate: '2024-01-16T15:45:00Z',
    collectedDate: null,
    completedDate: null,
    notes: 'Mid-stream collection',
    reportFile: null
  },
  {
    id: 'ORD-004',
    patientName: 'Maria Garcia',
    patientId: 'P004',
    testType: 'Glucose Test',
    collectionMethod: 'Finger Stick',
    status: 'New',
    priority: 'High',
    assignedTo: null,
    createdDate: '2024-01-17T09:00:00Z',
    collectedDate: null,
    completedDate: null,
    notes: 'Random glucose',
    reportFile: null
  }
];

let staff = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    role: 'Admin',
    email: 'admin@labportal.com',
    phone: '(555) 123-4567',
    department: 'Administration',
    status: 'Active'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Lab Staff',
    email: 'labstaff@labportal.com',
    phone: '(555) 234-5678',
    department: 'Laboratory',
    status: 'Active'
  },
  {
    id: '3',
    name: 'Lisa Rodriguez',
    role: 'Phlebotomist',
    email: 'phlebotomist@labportal.com',
    phone: '(555) 345-6789',
    department: 'Sample Collection',
    status: 'Active'
  }
];

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token.' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Login with debug logging
app.post('/api/auth/login', async (req, res) => {
  console.log('=== LOGIN ATTEMPT ===');
  console.log('Request body:', req.body);
  
  const { username, password, role } = req.body;
  console.log('Extracted data:', { username, password, role });
  
  const user = users.find(u => u.username === username && u.role === role);
  console.log('Found user:', user ? 'YES' : 'NO');
  console.log('Available users:', users.map(u => ({ username: u.username, role: u.role })));
  
  if (!user) {
    console.log('User not found for username:', username, 'and role:', role);
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  console.log('Comparing password...');
  const validPassword = password === user.password;
  console.log('Password valid:', validPassword);
  
  if (!validPassword) {
    console.log('Invalid password for user:', username);
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  console.log('Login successful for:', username);
  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      name: user.name,
      email: user.email
    }
  });
});

// Get dashboard statistics
app.get('/api/dashboard/stats', authenticateToken, (req, res) => {
  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'New' || o.status === 'Assigned').length,
    inProgressOrders: orders.filter(o => o.status === 'In Progress').length,
    completedOrders: orders.filter(o => o.status === 'Completed').length
  };
  res.json(stats);
});

// Get recent orders
app.get('/api/dashboard/recent-orders', authenticateToken, (req, res) => {
  const recentOrders = orders
    .sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate))
    .slice(0, 10);
  res.json(recentOrders);
});

// Orders CRUD
app.get('/api/orders', authenticateToken, (req, res) => {
  let filteredOrders = [...orders];
  
  // Apply filters
  if (req.query.status && req.query.status !== 'All') {
    filteredOrders = filteredOrders.filter(order => order.status === req.query.status);
  }
  
  if (req.query.search) {
    const searchTerm = req.query.search.toLowerCase();
    filteredOrders = filteredOrders.filter(order => 
      order.patientName.toLowerCase().includes(searchTerm) ||
      order.id.toLowerCase().includes(searchTerm) ||
      order.testType.toLowerCase().includes(searchTerm)
    );
  }

  res.json(filteredOrders);
});

app.post('/api/orders', authenticateToken, (req, res) => {
  const newOrder = {
    id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
    ...req.body,
    createdDate: new Date().toISOString(),
    status: 'New',
    collectedDate: null,
    completedDate: null,
    reportFile: null
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id', authenticateToken, (req, res) => {
  const orderIndex = orders.findIndex(o => o.id === req.params.id);
  if (orderIndex === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }

  orders[orderIndex] = { ...orders[orderIndex], ...req.body };
  
  // Update timestamps based on status
  if (req.body.status === 'In Progress' && !orders[orderIndex].collectedDate) {
    orders[orderIndex].collectedDate = new Date().toISOString();
  }
  if (req.body.status === 'Completed' && !orders[orderIndex].completedDate) {
    orders[orderIndex].completedDate = new Date().toISOString();
  }
  
  res.json(orders[orderIndex]);
});

app.delete('/api/orders/:id', authenticateToken, (req, res) => {
  const orderIndex = orders.findIndex(o => o.id === req.params.id);
  if (orderIndex === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }

  orders.splice(orderIndex, 1);
  res.json({ message: 'Order deleted successfully' });
});

// Staff management
app.get('/api/staff', authenticateToken, (req, res) => {
  res.json(staff);
});

app.post('/api/staff', authenticateToken, (req, res) => {
  const newStaff = {
    id: String(staff.length + 1),
    ...req.body,
    status: 'Active'
  };
  staff.push(newStaff);
  res.status(201).json(newStaff);
});

app.put('/api/staff/:id', authenticateToken, (req, res) => {
  const staffIndex = staff.findIndex(s => s.id === req.params.id);
  if (staffIndex === -1) {
    return res.status(404).json({ message: 'Staff member not found' });
  }

  staff[staffIndex] = { ...staff[staffIndex], ...req.body };
  res.json(staff[staffIndex]);
});

app.delete('/api/staff/:id', authenticateToken, (req, res) => {
  const staffIndex = staff.findIndex(s => s.id === req.params.id);
  if (staffIndex === -1) {
    return res.status(404).json({ message: 'Staff member not found' });
  }

  staff.splice(staffIndex, 1);
  res.json({ message: 'Staff member deleted successfully' });
});

// File upload for reports
app.post('/api/upload/report/:orderId', authenticateToken, upload.single('report'), (req, res) => {
  const orderIndex = orders.findIndex(o => o.id === req.params.orderId);
  if (orderIndex === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  orders[orderIndex].reportFile = {
    filename: req.file.filename,
    originalName: req.file.originalname,
    path: req.file.path,
    uploadedAt: new Date().toISOString()
  };

  res.json({ 
    message: 'Report uploaded successfully',
    file: orders[orderIndex].reportFile
  });
});

// Analytics data
app.get('/api/analytics', authenticateToken, (req, res) => {
  const analytics = {
    ordersByStatus: [
      { name: 'New', value: orders.filter(o => o.status === 'New').length },
      { name: 'Assigned', value: orders.filter(o => o.status === 'Assigned').length },
      { name: 'In Progress', value: orders.filter(o => o.status === 'In Progress').length },
      { name: 'Completed', value: orders.filter(o => o.status === 'Completed').length }
    ],
    ordersByPriority: [
      { name: 'High', value: orders.filter(o => o.priority === 'High').length },
      { name: 'Normal', value: orders.filter(o => o.priority === 'Normal').length },
      { name: 'Low', value: orders.filter(o => o.priority === 'Low').length }
    ],
    testTypes: [
      { name: 'Blood Tests', value: orders.filter(o => o.testType.includes('Blood')).length },
      { name: 'Urinalysis', value: orders.filter(o => o.testType.includes('Urin')).length },
      { name: 'Other', value: orders.filter(o => !o.testType.includes('Blood') && !o.testType.includes('Urin')).length }
    ]
  };
  
  res.json(analytics);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});