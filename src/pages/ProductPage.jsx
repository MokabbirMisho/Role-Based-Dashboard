import { motion } from "framer-motion";
import { AlertTriangle, DollarSign, Package, TrendingUp } from "lucide-react";
import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import ProductsTable from "../components/products/ProductsTable";
import SalesTrendChart from "../components/products/SalesTrendChart";
import CategoryDistributionChart from "../components/overview/CategoryDistributionChart";

const productStats = [
  {
    name: "Total Products",
    icon: Package,
    value: "1234",
    color: "#6366F1",
  },
  {
    name: "Top Selling",
    icon: TrendingUp,
    value: "89",
    color: "#10B981",
  },
  {
    name: "Low Stock",
    icon: DollarSign,
    value: "$543,210",
    color: "#F59E0B",
  },
  {
    name: "Total Revenue",
    icon: DollarSign,
    value: "$543,210",
    color: "#EF4444",
  },
];

const ProductPage = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Products" />
      <main className="max-w-7xl mx-auto py-6 px-4 lg:px-8">
        {/* STATS */}
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {productStats.map((product) => (
            <StatCard
              key={product.name}
              name={product.name}
              icon={product.icon}
              value={product.value}
              color={product.color}
            />
          ))}
        </motion.div>
        <ProductsTable />

        <div className="grid grid-col-1 lg:grid-cols-2 gap-8">
          <SalesTrendChart />
          <CategoryDistributionChart />
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
