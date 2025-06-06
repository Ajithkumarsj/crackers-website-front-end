import React from "react";
import {
  Users,
  ShoppingCart,
  IndianRupee,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const statsConfig = [
  {
    key: "total_users",
    label: "Total Users",
    icon: <Users className="w-7 h-7 text-blue-500" />, 
    color: "border-blue-500",
  },
  {
    key: "total_orders",
    label: "Total Orders",
    icon: <ShoppingCart className="w-7 h-7 text-green-500" />,
    color: "border-green-500",
  },
  {
    key: "total_order_amount",
    label: "Total Amount",
    icon: <IndianRupee className="w-7 h-7 text-yellow-500" />,
    color: "border-yellow-500",
    isCurrency: true,
  },
  {
    key: "pending_orders",
    label: "Pending Orders",
    icon: <Clock className="w-7 h-7 text-orange-500" />,
    color: "border-orange-500",
  },
  {
    key: "confirmed_orders",
    label: "Confirmed Orders",
    icon: <CheckCircle2 className="w-7 h-7 text-green-700" />,
    color: "border-green-700",
  },
  {
    key: "cancelled_orders",
    label: "Cancelled Orders",
    icon: <XCircle className="w-7 h-7 text-red-500" />,
    color: "border-red-500",
  },
];

const DashboardCards = ({ stats }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {statsConfig.map((stat) => (
        <div
          key={stat.key}
          className={`flex items-center bg-headerBg rounded-lg shadow p-5 border-l-4 ${stat.color} hover:shadow-lg transition-shadow duration-200`}
        >
          <div className="mr-4">{stat.icon}</div>
          <div>
            <div className="text-sm text-dropdownTextSecondary">{stat.label}</div>
            <div className="text-2xl font-bold text-dropdownTextPrimary">
              {stat.isCurrency
                ? formatCurrency(stats[stat.key] || 0)
                : formatNumber(stats[stat.key] || 0)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
