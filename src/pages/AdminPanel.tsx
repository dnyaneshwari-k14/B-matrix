import { useState } from "react";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, Building, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const initialBusinesses = [
  { id: "b1", name: "Oak & Stone Bakery", category: "Food", status: "pending" },
  { id: "b2", name: "Riverside Co-Working", category: "Office", status: "pending" },
  { id: "b3", name: "Sunset Yoga Studio", category: "Fitness", status: "approved" },
];

const AdminPanel = () => {
  const toast = useToast();
  const [businesses, setBusinesses] = useState(initialBusinesses);

  const approveBusiness = (id: string) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "approved" } : b)),
    );

    toast.toast({
      title: "Business approved",
      description: "The business is now listed on the platform.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-amber-50 text-slate-900">
      <section className="container py-16">
        <div className="rounded-3xl bg-white shadow-xl ring-1 ring-slate-200/60 p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
              <p className="mt-2 max-w-xl text-base text-slate-600">
                Overview and quick actions for managing users, businesses, system settings, and security.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/dashboard">
                <Button className="h-11" size="sm">
                  Go to User Dashboard
                </Button>
              </Link>
              <Link to="/">
                <Button variant="outline" className="h-11" size="sm">
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-medium text-slate-700">Active Users</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">1,284</p>
              <p className="mt-2 text-xs text-slate-500">Last 30 days</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-medium text-slate-700">Pending Approvals</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">18</p>
              <p className="mt-2 text-xs text-slate-500">Businesses & Listings</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-medium text-slate-700">System Uptime</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">99.98%</p>
              <p className="mt-2 text-xs text-slate-500">Last 7 days</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm font-medium text-slate-700">Security Alerts</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">2</p>
              <p className="mt-2 text-xs text-slate-500">Action recommended</p>
            </div>
          </div>
        </div>

        <div id="admin-business-approvals" className="mt-10 rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Pending Business Approvals</h2>
              <p className="mt-1 text-sm text-slate-600">
                Approve new businesses before they appear on the marketplace.
              </p>
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              {businesses.filter((b) => b.status === "pending").length} pending
            </span>
          </div>

          <div className="mt-6 space-y-3">
            {businesses.map((business) => (
              <div
                key={business.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-base font-semibold text-slate-900">{business.name}</p>
                  <p className="text-sm text-slate-600">{business.category}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      business.status === "approved"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {business.status === "approved" ? "Approved" : "Pending"}
                  </span>
                  <Button
                    size="sm"
                    variant={business.status === "approved" ? "outline" : "secondary"}
                    onClick={() => approveBusiness(business.id)}
                    disabled={business.status === "approved"}
                  >
                    {business.status === "approved" ? "Approved" : "Approve"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200 hover:bg-slate-50 transition">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Users</h3>
                <p className="mt-1 text-sm text-slate-600">
                  View and manage registered users.
                </p>
              </div>
              <Users className="h-6 w-6 text-emerald-500" />
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Review user accounts, roles, and activity in one place.
            </p>
            <Button variant="secondary" className="mt-6 w-full">
              Manage Users
            </Button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200 hover:bg-slate-50 transition">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Businesses</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Review and approve submitted businesses.
                </p>
              </div>
              <Building className="h-6 w-6 text-indigo-500" />
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Edit listings, change statuses, and manage categories.
            </p>
            <Button
              variant="secondary"
              className="mt-6 w-full"
              onClick={() => document.getElementById("admin-business-approvals")?.scrollIntoView({ behavior: "smooth" })}
            >
              Manage Businesses
            </Button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200 hover:bg-slate-50 transition">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Security</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Manage access and enforce policies.
                </p>
              </div>
              <ShieldCheck className="h-6 w-6 text-rose-500" />
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Review logs, update credentials, and manage access.
            </p>
            <Button variant="secondary" className="mt-6 w-full">
              View Security Logs
            </Button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200 hover:bg-slate-50 transition">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">System</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Configure settings and monitor platform health.
                </p>
              </div>
              <Settings className="h-6 w-6 text-cyan-500" />
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Update platform settings, notification preferences, and more.
            </p>
            <Button variant="secondary" className="mt-6 w-full">
              System Settings
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AdminPanel;
