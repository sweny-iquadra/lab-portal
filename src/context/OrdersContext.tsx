import React, { createContext, useContext, useState, useEffect } from "react";
import { Order } from "../types"; // make sure this points to your Order type

// 1. Define the shape of the context
interface OrdersContextType {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

// 2. Create context
const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

// 3. Provider component
export const OrdersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  // ✅ Demo: simulate WebSocket / API fetching with random orders
  useEffect(() => {
    const timer = setInterval(() => {
      const testTypes = ["Blood Sugar", "Cholesterol", "COVID-19", "Thyroid"];
      const randomTest = testTypes[Math.floor(Math.random() * testTypes.length)];

      const newOrder: Order = {
        id: `ORD-${Math.floor(Math.random() * 1000)}`,
        patientName: "Random User",
        patientId: `P${Math.floor(Math.random() * 1000)}`,
        testType: randomTest,
        collectionMethod: "In-Person",
        status: "New",
        priority: "Normal",
        assignedTo: null,
        createdDate: new Date().toISOString(),
        collectedDate: null,
        completedDate: null,
        notes: "",
        reportFile: null,
      };

      setOrders((prev) => {
        const updated = [...prev, newOrder];
        return updated.slice(-10); // keep only last 10 orders
      });
    }, 25000); // runs every 25s

    return () => clearInterval(timer);
  }, []);

  return (
    <OrdersContext.Provider value={{ orders, setOrders }}>
      {children}
    </OrdersContext.Provider>
  );
};

// 4. Hook for easier usage
export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrdersProvider");
  }
  return context;
};

export default OrdersContext;