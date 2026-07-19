import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/NavBar";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import PrivateRoute from "./PrivateRoute";

const ShortenUrlPage = lazy(() => import("./components/ShortenUrlPage"));
const LandingPage = lazy(() => import("./components/LandingPage"));
const AboutPage = lazy(() => import("./components/AboutPage"));
const RegisterPage = lazy(() => import("./components/RegisterPage"));
const LoginPage = lazy(() => import("./components/LoginPage"));
const DashboardLayout = lazy(() => import("./components/Dashboard/DashboardLayout"));
const ErrorPage = lazy(() => import("./components/ErrorPage"));

// <PrivateRoute publicPage={true}>
//      <RegisterPage />
// </PrivateRoute>

const AppRouter = () => {
  const location = useLocation();
  const hideHeaderFooter = location.pathname.startsWith("/s");

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {!hideHeaderFooter && <Navbar />}
      <Toaster position="bottom-center" />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/s/:url" element={<ShortenUrlPage />} />

            <Route path="/register" element={<PrivateRoute publicPage={true}><RegisterPage /></PrivateRoute>} />
            <Route path="/login" element={<PrivateRoute publicPage={true}><LoginPage /></PrivateRoute>} />

            <Route path="/dashboard" element={<PrivateRoute publicPage={false}><DashboardLayout /></PrivateRoute>} />
            <Route path="/error" element={<ErrorPage />} />
            <Route path="*" element={<ErrorPage message="We can't seem to find the page you're looking for" />} />
          </Routes>
        </Suspense>
      </main>
      {!hideHeaderFooter && <Footer />}
    </div>
  );
}


export default AppRouter;

export const SubDomainRouter = () => {
    return (
        <Routes>
          <Route path="/:url" element={<ShortenUrlPage />} />
        </Routes>
    )
}