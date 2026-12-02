import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Sidebar } from "./Sidebar";
import { ScrollToTop } from "./Seo";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <ScrollToTop />
      {/* Klaviatura foydalanuvchilari uchun */}
      <a href="#main" className="skip-link rounded-lg bg-gold px-4 py-2 text-gold-foreground">
        Asosiy kontentga o'tish
      </a>
      <Header />
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Sidebar />
        <main id="main" className="min-w-0 space-y-6">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
