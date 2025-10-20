// import { Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";

// import OverviewPage from "./pages/OverviewPage";
// import ProductPage from "./pages/ProductPage";

// import SalesPage from "./pages/SalesPage";
// import UsersPage from "./pages/UsersPage";
// import SettingsPage from "./pages/SettingsPage";

// import AnalyticsPage from "./pages/AnalyticsPage";
// import OrdersPage from "./pages/OrdersPage";

// import PrivateRoute from "./components/PrivateRoute";
// import { useAuth } from "./auth/AuthContext";
// import AppLayout from "./layout/AppLayout";

// export default function App() {
//   const { user } = useAuth();

//   const HomeRedirect = () => {
//     if (!user) return <Navigate to="/login" replace />;
//     return <Navigate to="/overview" replace />;
//   };

//   return (
//     <Routes>
//       <Route path="/" element={<HomeRedirect />} />
//       <Route path="/login" element={<Login />} />

//       {/* [NEW] Every app page sits under the layout (so Sidebar shows) */}
//       <Route element={<PrivateRoute allowRoles={["admin", "sales"]} />}>
//         <Route element={<AppLayout />}>
//           {/* [NEW] Shared (admin + sales) */}
//           <Route path="/overview" element={<OverviewPage />} /> {/* [NEW] */}
//           <Route path="/sales" element={<SalesPage />} /> {/* [NEW] */}
//           <Route path="/analytics" element={<AnalyticsPage />} /> {/* [NEW] */}
//           <Route path="/orders" element={<OrdersPage />} /> {/* [NEW] */}
//           {/* [NEW] Admin-only routes (sales CANNOT access) */}
//           <Route element={<PrivateRoute allowRoles={["admin"]} />}>
//             {" "}
//             {/* [NEW] wrapper */}
//             <Route path="/products" element={<ProductPage />} />{" "}
//             {/* [NEW] admin-only */}
//             <Route path="/users" element={<UsersPage />} />{" "}
//             {/* [NEW] admin-only */}
//             <Route path="/settings" element={<SettingsPage />} />{" "}
//             {/* [NEW] admin-only */}
//           </Route>
//         </Route>
//       </Route>
//     </Routes>
//   );
// }

// App.jsx
// App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import AppLayout from "./layout/AppLayout";
import { useAuth } from "./auth/AuthContext";

import OverviewPage from "./pages/OverviewPage";
import ProductPage from "./pages/ProductPage";
import SalesPage from "./pages/SalesPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import OrdersPage from "./pages/OrdersPage";
import Login from "./pages/Login";

export default function App() {
  const { user } = useAuth();

  const HomeRedirect = () => {
    if (!user) return <Navigate to="/login" replace />;
    return <Navigate to="/overview" replace />; // ✅ OK
  };

  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<Login />} />

      {/* 🔒 ✅ All app pages are protected + share the sidebar layout */}
      <Route element={<PrivateRoute allowRoles={["admin", "sales"]} />}>
        <Route element={<AppLayout />}>
          {/* shared */}
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          {/* admin-only */}
          <Route element={<PrivateRoute allowRoles={["admin"]} />}>
            <Route path="/products" element={<ProductPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
