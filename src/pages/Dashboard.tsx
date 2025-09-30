import React from "react";
import { useOrders } from "../context/OrdersContext";
import StatsCard from "../components/Dashboard/StatsCard";
import { ClipboardList, Clock, Loader, CheckCircle } from "lucide-react";
import RecentOrdersTable from "../components/Dashboard/RecentOrdersTable";

const Dashboard: React.FC = () => {
  const { orders } = useOrders();

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === "New").length,
    inProgressOrders: orders.filter((o) => o.status === "In Progress").length,
    completedOrders: orders.filter((o) => o.status === "Completed").length,
  };

  const recentOrders = orders.slice(-5).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          Welcome to the Lab Portal Management System
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Orders" value={stats.totalOrders} icon={ClipboardList} color="blue" />
        <StatsCard title="Pending Orders" value={stats.pendingOrders} icon={Clock} color="yellow" />
        <StatsCard title="In Progress" value={stats.inProgressOrders} icon={Loader} color="purple" />
        <StatsCard title="Completed" value={stats.completedOrders} icon={CheckCircle} color="green" />
      </div>

      <RecentOrdersTable orders={recentOrders} />
    </div>
  );
};

export default Dashboard;