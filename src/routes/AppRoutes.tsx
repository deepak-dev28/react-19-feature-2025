import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "../components/organism/Layout";
import Loading from "../components/atoms/Loading";
import { useAuth } from "../hooks/useAuth";
import Login from "../pages/Login";
import type { JSX } from "react/jsx-runtime";
import ModuleHistory from "../pages/modules/ModuleHistory";
import ForgotPassword from "../pages/ForgotPassword";
import OTPVerification from "../pages/OTPVerification";
import ResetPassword from "../pages/ResetPassword";
import { Settings } from "lucide-react";

const Home = lazy(() => import("../pages/home/Home"));
const History = lazy(() => import("../pages/History"));
const NotFound = lazy(() => import("../pages/NotFound"));
const ModuleLanding = lazy(() => import("../pages/modules/ModuleLanding"));
const ModulePage = lazy(() => import("../pages/modules/ModulePage"));
const AdminPanel = lazy(() => import("../pages/AdminPanel"));
const Register = lazy(() => import("../pages/Register"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Work = lazy(() => import("../pages/Work"));
const UpdateUserPage = lazy(() => import("../pages/UpdateUserPage"));
//const Settings = lazy(() => import("../pages/Settings"));

function RequireAuth({
  children,
  adminOnly = false,
}: {
  children: JSX.Element;
  adminOnly?: boolean;
}) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && !user.isAdmin) return <Navigate to="/" replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <RequireAuth>
                <Home />
              </RequireAuth>
            }
          />
          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/history"
            element={
              <RequireAuth>
                <History />
              </RequireAuth>
            }
          />
          <Route
            path="/work"
            element={
              <RequireAuth>
                <Work />
              </RequireAuth>
            }
          />

          {/* Dynamic AI Modules */}
          <Route
            path="/modules"
            element={
              <RequireAuth>
                <ModuleLanding />
              </RequireAuth>
            }
          />
          <Route
            path="/modules/:moduleId"
            element={
              <RequireAuth>
                <ModulePage />
              </RequireAuth>
            }
          />
          <Route
            path="/modules/:moduleId/history"
            element={
              <RequireAuth>
                <ModuleHistory />
              </RequireAuth>
            }
          />

          {/* Admin Panel Route - admin only */}
          <Route
            path="/admin"
            element={
              <RequireAuth adminOnly>
                <AdminPanel />
              </RequireAuth>
            }
          />
          <Route
            path="/update-user/:userId"
            element={
              <RequireAuth adminOnly>
                <UpdateUserPage />
              </RequireAuth>
            }
          />
          <Route
            path="/settings"
            element={
              <RequireAuth>
                <Settings />
              </RequireAuth>
            }
          />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp-verification" element={<OTPVerification />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
