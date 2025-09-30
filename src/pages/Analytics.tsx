import React from "react";
import { useOrders } from "../context/OrdersContext";
import { TrendingUp, Activity, Calendar, Users } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

const Analytics: React.FC = () => {
  const { orders } = useOrders();

  // 📊 Calculate stats
  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === "Completed").length;
  const pendingOrders = orders.filter((o) => o.status === "New").length;
  const inProgressOrders = orders.filter((o) => o.status === "In Progress").length;

  const completionRate = totalOrders
    ? Math.round((completedOrders / totalOrders) * 100)
    : 0;

  // 📈 Chart data
  const ordersByStatus = [
    { name: "Pending", value: pendingOrders },
    { name: "In Progress", value: inProgressOrders },
    { name: "Completed", value: completedOrders },
  ];

  const ordersByPriority = [
    { name: "Low", value: orders.filter((o) => o.priority === "Low").length },
    { name: "Normal", value: orders.filter((o) => o.priority === "Normal").length },
    { name: "High", value: orders.filter((o) => o.priority === "High").length },
  ];

  // put this inside the Analytics component, before `return`
  const renderPieLabel = (props: any) => {
    const { name, percent } = props;
    const pct = Math.round((percent || 0) * 100);
    return `${name} ${pct}%`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-600">Insights and trends for lab operations</p>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6 flex items-center">
          <div className="bg-blue-100 p-3 rounded-lg">
            <TrendingUp className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6 flex items-center">
          <div className="bg-green-100 p-3 rounded-lg">
            <Activity className="h-6 w-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Completion Rate</p>
            <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6 flex items-center">
          <div className="bg-yellow-100 p-3 rounded-lg">
            <Calendar className="h-6 w-6 text-yellow-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Pending Orders</p>
            <p className="text-2xl font-bold text-gray-900">{pendingOrders}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6 flex items-center">
          <div className="bg-purple-100 p-3 rounded-lg">
            <Users className="h-6 w-6 text-purple-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Active Staff</p>
            <p className="text-2xl font-bold text-gray-900">12</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Status */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Orders by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ordersByStatus}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Orders by Priority */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Orders by Priority</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ordersByPriority}
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={renderPieLabel as any}
                dataKey="value"
              >
                {ordersByPriority.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;