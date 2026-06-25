import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import AppLayout from "./components/Layout/AppLayout.jsx";
import DashboardPage from "./pages/Dashboard/DashboardPage.jsx";
import ProfilesPage from "./pages/Profiles/ProfilesPage.jsx";
import FastfetchPage from "./pages/Fastfetch/FastfetchPage.jsx";
import RequirementsPage from "./pages/Requirements/RequirementsPage.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="perfiles" element={<ProfilesPage />} />
            <Route path="fastfetch" element={<FastfetchPage />} />
            <Route path="requisitos" element={<RequirementsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
