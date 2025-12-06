"use client";

import { useState, useEffect } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("orders");
    if (stored) {
      setOrders(JSON.parse(stored));
    } else {
      const defaultOrders = [
        { id: 1, customer: "Ali", product: "Laptop", quantity: 2, status: "Pending" },
        { id: 2, customer: "Sara", product: "Smart Phone", quantity: 1, status: "Pending" },
      ];
      setOrders(defaultOrders);
    }
  }, []);

  const updateOrders = (newList) => {
    setOrders(newList);
    localStorage.setItem("orders", JSON.stringify(newList));
  };

  const handleApprove = (id) => {
    updateOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Approved" } : o))
    );
  };

  const handleCancel = (id) => {
    updateOrders(
      orders.map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o))
    );
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this order?")) {
      updateOrders(orders.filter((o) => o.id !== id));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">🛒 Orders Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white/10 backdrop-blur-md border border-gray-700 p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <h2 className="text-xl font-semibold mb-2">{order.customer}</h2>
            <p className="text-gray-300 mb-1">📦 Product: {order.product}</p>
            <p className="text-gray-300 mb-1">🔢 Quantity: {order.quantity}</p>
            <p className={`mb-3 font-semibold ${
              order.status === "Approved" ? "text-green-400" : order.status === "Cancelled" ? "text-red-400" : "text-yellow-400"
            }`}>
              Status: {order.status}
            </p>

            <div className="flex gap-2 flex-wrap">
              {order.status !== "Approved" && (
                <button
                  onClick={() => handleApprove(order.id)}
                  className="bg-green-600 px-3 py-1 rounded-md hover:bg-green-500 transition"
                >
                  Approve
                </button>
              )}
              {order.status !== "Cancelled" && (
                <button
                  onClick={() => handleCancel(order.id)}
                  className="bg-red-600 px-3 py-1 rounded-md hover:bg-red-500 transition"
                >
                  Cancel
                </button>
              )}
              <button
                onClick={() => handleDelete(order.id)}
                className="bg-gray-600 px-3 py-1 rounded-md hover:bg-gray-500 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
