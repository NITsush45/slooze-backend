import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  Store,
  ChevronRight,
  Truck,
  CookingPot,
  Star,
  MapPin,
  Calendar,
  User,
  CreditCard,
  Shield,
  Sparkles,
  X,
  Check,
  Play,
  AlertCircle,
} from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);
  const { user: authUser } = useAuth();
  const router = useRouter();

  const fetchOrders = async () => {
    try {
      setRefreshing(true);
      setError("");

      const token = window.localStorage?.getItem("token");

      if (!token) {
        throw new Error("No authentication token found");
      }

      const response = await axios.get("http://localhost:3001/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(response.data);
    } catch (error) {
      console.error("Error fetching orders:", error);

      // Handle different types of errors
      if (error.response) {
        // Server responded with error status
        if (error.response.status === 401) {
          setError("Please log in to view your orders");
        } else if (error.response.status === 403) {
          setError("You do not have permission to view orders");
        } else {
          setError("Failed to load orders");
        }
      } else if (error.request) {
        setError("Unable to connect to server. Please check your connection.");
      } else {
        // Something else happened
        setError(error.message || "Failed to load orders. Please try again.");
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = window.localStorage?.getItem("token");
      setUser(token ? { token, ...authUser } : null);
      setAuthLoading(false);
    };
    checkAuth();
  }, [authUser]);

  useEffect(() => {
    if (!authLoading && user) {
      fetchOrders();
    } else if (!authLoading && !user) {
      setError("Please log in to view your orders");
      setLoading(false);
    }
  }, [user, authLoading]);

  // Order Actions
  const cancelOrder = async (orderId) => {
    try {
      setActionLoading(orderId);
      const token = localStorage.getItem("token");

      await axios.patch(
        `http://localhost:3001/orders/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update local state
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, status: "cancelled" } : order
        )
      );
    } catch (error) {
      console.error("Error cancelling order:", error);
      setError(error.response?.data?.message || "Failed to cancel order");
    } finally {
      setActionLoading(null);
    }
  };

  const confirmOrder = async (orderId) => {
    try {
      setActionLoading(orderId);
      const token = localStorage.getItem("token");

      await axios.patch(
        `http://localhost:3001/orders/${orderId}/confirm`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update local state
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, status: "preparing" } : order
        )
      );
    } catch (error) {
      console.error("Error confirming order:", error);
      setError(error.response?.data?.message || "Failed to confirm order");
    } finally {
      setActionLoading(null);
    }
  };

  const completeOrder = async (orderId) => {
    try {
      setActionLoading(orderId);
      const token = localStorage.getItem("token");

      await axios.patch(
        `http://localhost:3001/orders/${orderId}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update local state
      setOrders(
        orders.map((order) =>
          order.id === orderId ? { ...order, status: "completed" } : order
        )
      );
    } catch (error) {
      console.error("Error completing order:", error);
      setError(error.response?.data?.message || "Failed to complete order");
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case "preparing":
        return <CookingPot className="w-6 h-6 text-orange-500" />;
      case "pending":
        return <Clock className="w-6 h-6 text-blue-500" />;
      case "cancelled":
        return <XCircle className="w-6 h-6 text-red-500" />;
      default:
        return <Package className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "from-green-500 to-emerald-600";
      case "preparing":
        return "from-orange-500 to-amber-600";
      case "pending":
        return "from-blue-500 to-cyan-600";
      case "cancelled":
        return "from-red-500 to-pink-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getStatusDescription = (status) => {
    switch (status) {
      case "completed":
        return "Your order has been completed";
      case "preparing":
        return "Chef is preparing your order";
      case "pending":
        return "Order is being processed";
      case "cancelled":
        return "Order has been cancelled";
      default:
        return "Order status unknown";
    }
  };

  const canCancelOrder = (order) => {
    return order.status === "pending" || order.status === "preparing";
  };

  const canConfirmOrder = (order) => {
    return user?.role === "admin" || user?.role === "manager";
  };

  const canCompleteOrder = (order) => {
    return (
      (user?.role === "admin" || user?.role === "manager") &&
      order.status === "preparing"
    );
  };

  const handleLogin = () => {
    window.location.href = "/login";
  };

  const handleBrowseRestaurants = () => {
    window.location.href = "/restaurants";
  };

  // ... rest of your existing loading and error states ...

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-8">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-4000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-indigo-200 rounded-2xl animate-ping opacity-20"></div>
              <div className="relative bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-2xl shadow-2xl">
                <Package className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Order Management
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track and manage your orders in real-time
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 mb-8 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchOrders}
            disabled={refreshing}
            className="bg-white text-gray-700 px-6 py-3 rounded-2xl border border-gray-200 hover:border-indigo-300 transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw
              className={`w-5 h-5 ${refreshing ? "animate-spin" : ""}`}
            />
            {refreshing ? "Refreshing..." : "Refresh Orders"}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBrowseRestaurants}
            className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-2xl hover:from-orange-600 hover:to-red-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            New Order
          </motion.button>
        </motion.div>

        {/* Orders List */}
        <AnimatePresence>
          {orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-12 text-center border border-white/20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
              >
                <Package className="w-12 h-12 text-indigo-600" />
              </motion.div>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4"
              >
                No Orders Yet
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-600 mb-8 text-lg max-w-md mx-auto"
              >
                Start your culinary journey by placing your first order!
              </motion.p>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px -10px rgba(249, 115, 22, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBrowseRestaurants}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-10 py-4 rounded-2xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-2xl hover:shadow-3xl font-semibold text-lg inline-flex items-center gap-3"
              >
                <Sparkles className="w-5 h-5" />
                Browse Restaurants
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6"
            >
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                  }}
                  className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl hover:shadow-2xl p-6 border border-white/20 transition-all duration-300"
                >
                  {/* Order Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6 gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                          Order #{order.id}
                        </h3>
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                        >
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status}</span>
                        </motion.div>
                      </div>
                      <div className="flex flex-wrap gap-4 text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-indigo-500" />
                          <span>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-orange-500" />
                          <span>
                            {new Date(order.createdAt).toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-green-500" />
                          <span>${order.totalAmount?.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2">
                      {/* Cancel Button - for customers */}
                      {canCancelOrder(order) && user?.role === "member" && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => cancelOrder(order.id)}
                          disabled={actionLoading === order.id}
                          className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center gap-2 disabled:opacity-50"
                        >
                          {actionLoading === order.id ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <X className="w-4 h-4" />
                          )}
                          Cancel Order
                        </motion.button>
                      )}

                      {/* Confirm Button - for managers/admins */}
                      {canConfirmOrder(order) && order.status === "pending" && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => confirmOrder(order.id)}
                          disabled={actionLoading === order.id}
                          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center gap-2 disabled:opacity-50"
                        >
                          {actionLoading === order.id ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                          Start Preparing
                        </motion.button>
                      )}

                      {/* Complete Button - for managers/admins */}
                      {canCompleteOrder(order) && (
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => completeOrder(order.id)}
                          disabled={actionLoading === order.id}
                          className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center gap-2 disabled:opacity-50"
                        >
                          {actionLoading === order.id ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                          Mark Complete
                        </motion.button>
                      )}

                      {/* Reorder Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => console.log("Reorder:", order.id)}
                        className="bg-indigo-500 text-white px-4 py-2 rounded-xl hover:bg-indigo-600 transition-all duration-200 shadow-lg hover:shadow-xl font-medium flex items-center gap-2"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Reorder
                      </motion.button>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="bg-gradient-to-br from-gray-50 to-indigo-50 rounded-2xl p-5 mb-6">
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                      <Package className="w-5 h-5 text-indigo-600" />
                      Order Items
                    </h4>
                    <div className="grid gap-3">
                      {order.items?.map((item, itemIndex) => (
                        <motion.div
                          key={itemIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 + itemIndex * 0.1 }}
                          className="bg-white rounded-xl p-4 hover:shadow-md transition-all duration-200 border border-gray-100"
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                              <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center font-bold text-indigo-700 text-sm"
                              >
                                {item.quantity}x
                              </motion.div>
                              <div>
                                <h5 className="font-semibold text-gray-900">
                                  {item.name}
                                </h5>
                                <p className="text-gray-600 text-sm">
                                  ${item.price} each
                                </p>
                              </div>
                            </div>
                            <span className="font-bold text-green-600 text-lg">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Order Footer */}
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between pt-5 border-t border-gray-200 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Store className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">
                          {order.restaurant?.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-gray-600">
                            Payment Completed
                          </span>
                        </div>
                        <div className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                          Total: ${order.totalAmount?.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
