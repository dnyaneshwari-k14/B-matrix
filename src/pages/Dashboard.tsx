import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { User, LogOut, BarChart3, Settings, Home, Layers } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          {/* Side Nav */}
          <aside className="rounded-3xl bg-card border border-border p-6 shadow-sm">
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground">Dashboard</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Quick links for your business controls.
              </p>
            </div>

            <nav className="space-y-2">
              <Link
                to="/dashboard"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
              >
                <Home className="h-4 w-4" />
                Overview
              </Link>
              <Link
                to="/leads"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
              >
                <BarChart3 className="h-4 w-4" />
                Leads
              </Link>
              <Link
                to="/profile"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
              >
                <User className="h-4 w-4" />
                Profile
              </Link>
              <Link
                to="/settings"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
              >
                <Settings className="h-4 w-4" />
                Settings
              </Link>
              <Link
                to="/admin/panel"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
              >
                <Layers className="h-4 w-4" />
                Admin Panel
              </Link>
            </nav>

            <div className="mt-8 border-t border-border/70 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Help
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Need help? Reach out to support or consult the docs.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <Button variant="outline" className="w-full" size="sm">
                  Contact Support
                </Button>
                <Button variant="ghost" className="w-full" size="sm">
                  View Docs
                </Button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div>
            <div className="mb-10">
              <h1 className="text-4xl font-bold mb-2">Welcome back</h1>
              <p className="text-lg text-muted-foreground">
                Here's a quick overview of what’s happening with your business.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Leads</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">24</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link to="/leads" className="text-sm font-medium text-primary hover:underline">
                    View leads
                  </Link>
                  <div className="text-xs text-muted-foreground">Updated 30m ago</div>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Profile Completeness</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">72%</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link to="/profile" className="text-sm font-medium text-primary hover:underline">
                    Update profile
                  </Link>
                  <div className="text-xs text-muted-foreground">Last updated 2d ago</div>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Notifications</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">3 new</p>
                  </div>
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Settings className="h-5 w-5 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <Link to="/settings" className="text-sm font-medium text-primary hover:underline">
                    View settings
                  </Link>
                  <div className="text-xs text-muted-foreground">Updated 1h ago</div>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-semibold">Your Businesses</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Quick access to your business cards and actions.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="rounded-2xl bg-card border border-border p-4 shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-lg font-semibold text-foreground">Business {idx + 1}</p>
                        <p className="text-sm text-muted-foreground">Category</p>
                      </div>
                      <div className="rounded-lg bg-primary/10 p-2">
                        <Building2 className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      A brief description of the business, services, and location.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Link to="/" className="text-xs font-medium text-primary hover:underline">
                        View
                      </Link>
                      <Link to="/" className="text-xs font-medium text-primary hover:underline">
                        Edit
                      </Link>
                      <Button variant="outline" size="xs" className="ml-auto">
                        Manage
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;
