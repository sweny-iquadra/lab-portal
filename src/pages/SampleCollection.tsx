import React, { useState, useEffect } from 'react';
import { Order } from '../types';
import { api } from '../utils/api';
import { TestTube, Calendar, User, Clock } from 'lucide-react';
import { format } from 'date-fns';

const SampleCollection: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCollectionOrders();
  }, []);

  const fetchCollectionOrders = async () => {
    try {
      const data = await api.getOrders();
      // Filter orders that are relevant for sample collection (New, Assigned, In Progress)
      const collectionOrders = data.filter((order: Order) =>
        order.status !== 'Completed'
      );
      setOrders(collectionOrders);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssignPhlebotomist = async (orderId: string, phlebotomist: string) => {
    try {
      await api.updateOrder(orderId, {
        assignedTo: phlebotomist,
        status: 'Assigned'
      });
      fetchCollectionOrders();
    } catch (error) {
      console.error('Failed to assign phlebotomist:', error);
    }
  };

  const handleUpdateStatus = async (orderId: string, status: Order['status']) => {
    try {
      await api.updateOrder(orderId, { status });
      fetchCollectionOrders();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  /* const getStatusBadgeClass = (status: Order['status']) => {
     switch (status) {
       case 'New':
         return 'bg-blue-100 text-blue-800';
       case 'Assigned':
         return 'bg-yellow-100 text-yellow-800';
       case 'In Progress':
         return 'bg-purple-100 text-purple-800';
       case 'Completed':
         return 'bg-green-100 text-green-800';
       default:
         return 'bg-gray-100 text-gray-800';
     }
   };
 
   const getPriorityColor = (priority: Order['priority']) => {
     switch (priority) {
       case 'High':
         return 'border-l-red-500 bg-red-50';
       case 'Normal':
         return 'border-l-green-500 bg-green-50';
       case 'Low':
         return 'border-l-gray-500 bg-gray-50';
       default:
         return 'border-l-gray-500 bg-gray-50';
     }
   }; */

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const newOrders = orders.filter(order => order.status === 'New');
  const assignedOrders = orders.filter(order => order.status === 'Assigned');
  const inProgressOrders = orders.filter(order => order.status === 'In Progress');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sample Collection</h1>
        <p className="text-gray-600">Manage sample collection assignments and progress</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* New Orders */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-4 border-b bg-blue-50">
            <h3 className="text-lg font-semibold text-blue-900 flex items-center gap-2">
              <TestTube className="h-5 w-5" />
              New Orders ({newOrders.length})
            </h3>
          </div>
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            {newOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAssign={handleAssignPhlebotomist}
                onUpdateStatus={handleUpdateStatus}
                showAssignButton={true}
              />
            ))}
            {newOrders.length === 0 && (
              <p className="text-gray-500 text-center py-8">No new orders</p>
            )}
          </div>
        </div>

        {/* Assigned Orders */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-4 border-b bg-yellow-50">
            <h3 className="text-lg font-semibold text-yellow-900 flex items-center gap-2">
              <User className="h-5 w-5" />
              Assigned ({assignedOrders.length})
            </h3>
          </div>
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            {assignedOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAssign={handleAssignPhlebotomist}
                onUpdateStatus={handleUpdateStatus}
                showStartButton={true}
              />
            ))}
            {assignedOrders.length === 0 && (
              <p className="text-gray-500 text-center py-8">No assigned orders</p>
            )}
          </div>
        </div>

        {/* In Progress Orders */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-4 border-b bg-purple-50">
            <h3 className="text-lg font-semibold text-purple-900 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              In Progress ({inProgressOrders.length})
            </h3>
          </div>
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            {inProgressOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAssign={handleAssignPhlebotomist}
                onUpdateStatus={handleUpdateStatus}
                showCompleteButton={true}
              />
            ))}
            {inProgressOrders.length === 0 && (
              <p className="text-gray-500 text-center py-8">No orders in progress</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Order Card Component
interface OrderCardProps {
  order: Order;
  onAssign: (orderId: string, phlebotomist: string) => void;
  onUpdateStatus: (orderId: string, status: Order['status']) => void;
  showAssignButton?: boolean;
  showStartButton?: boolean;
  showCompleteButton?: boolean;
}

const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onAssign,
  onUpdateStatus,
  showAssignButton,
  showStartButton,
  showCompleteButton
}) => {
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [phlebotomistName, setPhlebotomistName] = useState('');

  const getStatusBadgeClass = (status: Order['status']) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800';
      case 'Assigned':
        return 'bg-yellow-100 text-yellow-800';
      case 'In Progress':
        return 'bg-purple-100 text-purple-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: Order['priority']) => {
    switch (priority) {
      case 'High':
        return 'border-l-red-500';
      case 'Normal':
        return 'border-l-green-500';
      case 'Low':
        return 'border-l-gray-500';
      default:
        return 'border-l-gray-500';
    }
  };

  const handleAssignSubmit = () => {
    if (phlebotomistName.trim()) {
      onAssign(order.id, phlebotomistName.trim());
      setPhlebotomistName('');
      setShowAssignForm(false);
    }
  };

  return (
    <div className={`border-l-4 ${getPriorityColor(order.priority)} bg-white p-4 rounded-r-lg shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">{order.id}</h4>
          <p className="text-sm text-gray-600">{order.patientName}</p>
        </div>
        <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeClass(order.status)}`}>
          {order.status}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <TestTube className="h-4 w-4" />
          <span>{order.testType}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="h-4 w-4" />
          <span>{format(new Date(order.createdDate), 'MMM dd, yyyy')}</span>
        </div>
        {order.assignedTo && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <User className="h-4 w-4" />
            <span>{order.assignedTo}</span>
          </div>
        )}
      </div>

      <div className="text-xs text-gray-500 mb-3">
        <span className={`px-2 py-1 rounded-full ${order.priority === 'High' ? 'bg-red-100 text-red-800' :
          order.priority === 'Normal' ? 'bg-green-100 text-green-800' :
            'bg-gray-100 text-gray-800'
          }`}>
          {order.priority} Priority
        </span>
      </div>

      {order.notes && (
        <p className="text-sm text-gray-600 mb-3 italic">"{order.notes}"</p>
      )}

      {showAssignButton && (
        <div>
          {!showAssignForm ? (
            <button
              onClick={() => setShowAssignForm(true)}
              className="w-full bg-blue-600 text-white px-3 py-2 rounded-md text-sm hover:bg-blue-700 transition-colors"
            >
              Assign Phlebotomist
            </button>
          ) : (
            <div className="space-y-2">
              <input
                type="text"
                value={phlebotomistName}
                onChange={(e) => setPhlebotomistName(e.target.value)}
                placeholder="Enter phlebotomist name"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAssignSubmit}
                  className="flex-1 bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700"
                >
                  Assign
                </button>
                <button
                  onClick={() => {
                    setShowAssignForm(false);
                    setPhlebotomistName('');
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {showStartButton && (
        <button
          onClick={() => onUpdateStatus(order.id, 'In Progress')}
          className="w-full bg-purple-600 text-white px-3 py-2 rounded-md text-sm hover:bg-purple-700 transition-colors"
        >
          Start Collection
        </button>
      )}

      {showCompleteButton && (
        <button
          onClick={() => onUpdateStatus(order.id, 'Completed')}
          className="w-full bg-green-600 text-white px-3 py-2 rounded-md text-sm hover:bg-green-700 transition-colors"
        >
          Mark as Collected
        </button>
      )}
    </div>
  );
};

export default SampleCollection;