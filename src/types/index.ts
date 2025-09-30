export interface User {
  id: string;
  username: string;
  role: 'Admin' | 'Lab Staff' | 'Phlebotomist';
  name: string;
  email: string;
}

export interface Order {
  id: string;
  patientName: string;
  patientId: string;
  testType: string;
  collectionMethod: string;
  status: 'New' | 'Assigned' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Normal' | 'High';
  assignedTo: string | null;
  createdDate: string;
  collectedDate: string | null;
  completedDate: string | null;
  notes: string;
  reportFile?: {
    filename: string;
    originalName: string;
    path: string;
    uploadedAt: string;
  } | null;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  department: string;
  status: 'Active' | 'Inactive';
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  inProgressOrders: number;
  completedOrders: number;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
