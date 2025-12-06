"use client"; // Client-side state + modal

import { useState, useEffect } from "react";

export default function ProductsPage() {
  const [productList, setProductList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formProduct, setFormProduct] = useState({ name: "", price: "", stock: "" });

  useEffect(() => {
    const stored = localStorage.getItem("products");
    if (stored) {
      setProductList(JSON.parse(stored));
    } else {
      const defaultProducts = [
        { id: 1, name: "Laptop", price: "$1200", stock: 5 },
        { id: 2, name: "Smart Phone", price: "$800", stock: 12 },
      ];
      setProductList(defaultProducts);
    }
  }, []);

  const updateProducts = (newList) => {
    setProductList(newList);
    localStorage.setItem("products", JSON.stringify(newList));
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormProduct({
        name: product.name,
        price: product.price.replace("$", ""),
        stock: product.stock.toString(),
      });
    } else {
      setEditingProduct(null);
      setFormProduct({ name: "", price: "", stock: "" });
    }
    setIsModalOpen(true);
  };

  const handleSaveProduct = () => {
    if (!formProduct.name || !formProduct.price || !formProduct.stock) return;

    if (editingProduct) {
      updateProducts(
        productList.map((p) =>
          p.id === editingProduct.id
            ? { ...p, name: formProduct.name, price: `$${formProduct.price}`, stock: parseInt(formProduct.stock) }
            : p
        )
      );
    } else {
      updateProducts([
        ...productList,
        {
          id: productList.length + 1,
          name: formProduct.name,
          price: `$${formProduct.price}`,
          stock: parseInt(formProduct.stock),
        },
      ]);
    }

    setFormProduct({ name: "", price: "", stock: "" });
    setEditingProduct(null);
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      updateProducts(productList.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📦 Products Management</h1>
        <button
          onClick={() => openModal()}
          className="bg-green-600 px-4 py-2 rounded-md hover:bg-green-500 transition"
        >
          ➕ Add New Product
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productList.map((item) => (
          <div
            key={item.id}
            className="bg-white/10 backdrop-blur-md border border-gray-700 p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
            <p className="text-gray-300 mb-1">💰 Price: {item.price}</p>
            <p className="text-gray-300 mb-3">📦 Stock: {item.stock}</p>

            <div className="flex gap-3">
              <button
                onClick={() => openModal(item)}
                className="bg-indigo-600 px-4 py-1 rounded-md hover:bg-indigo-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-600 px-4 py-1 rounded-md hover:bg-red-500 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-gray-700 w-96">
            <h2 className="text-xl font-semibold mb-4">
              {editingProduct ? "✏️ Edit Product" : "➕ Add New Product"}
            </h2>

            <div className="flex flex-col gap-3 mb-4">
              <input
                type="text"
                placeholder="Product Name"
                value={formProduct.name}
                onChange={(e) => setFormProduct({ ...formProduct, name: e.target.value })}
                className="p-2 rounded-md bg-white/20 placeholder-gray-300 text-gray-200 border border-gray-600 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Price"
                value={formProduct.price}
                onChange={(e) => setFormProduct({ ...formProduct, price: e.target.value })}
                className="p-2 rounded-md bg-white/20 placeholder-gray-300 text-gray-200 border border-gray-600 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Stock"
                value={formProduct.stock}
                onChange={(e) => setFormProduct({ ...formProduct, stock: e.target.value })}
                className="p-2 rounded-md bg-white/20 placeholder-gray-300 text-gray-200 border border-gray-600 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-gray-600 px-4 py-1 rounded-md hover:bg-gray-500 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProduct}
                className="bg-green-600 px-4 py-1 rounded-md hover:bg-green-500 transition"
              >
                {editingProduct ? "Save" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
