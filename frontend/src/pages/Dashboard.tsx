import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, BarChart3, Settings, Home, Layers, Briefcase, Plus, Clock, CheckCircle, Building2 } from "lucide-react";

const Dashboard = () => {
  const [isBusinessLoggedIn, setIsBusinessLoggedIn] = useState(false);
  const [pendingVacancies, setPendingVacancies] = useState<any[]>([]);
  const [approvedVacancies, setApprovedVacancies] = useState<any[]>([]);
  const [pendingBusinesses, setPendingBusinesses] = useState<any[]>([]);
  const [approvedBusinesses, setApprovedBusinesses] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    setIsBusinessLoggedIn(localStorage.getItem("businessLoggedIn") === "true");

    if (localStorage.getItem("businessLoggedIn") === "true") {
      const businessEmail = localStorage.getItem("businessEmail");

      const allPendingVacancies = JSON.parse(localStorage.getItem("pendingVacancies") || "[]");
      const allApprovedVacancies = JSON.parse(localStorage.getItem("approvedVacancies") || "[]");
      setPendingVacancies(allPendingVacancies.filter((v: any) => v.businessEmail === businessEmail));
      setApprovedVacancies(allApprovedVacancies.filter((v: any) => v.businessEmail === businessEmail));

      const allPendingBusinesses = JSON.parse(localStorage.getItem("pendingBusinesses") || "[]");
      const allApprovedBusinesses = JSON.parse(localStorage.getItem("approvedBusinesses") || "[]");
      setPendingBusinesses(allPendingBusinesses.filter((b: any) => b.addedBy === businessEmail));
      setApprovedBusinesses(allApprovedBusinesses.filter((b: any) => b.addedBy === businessEmail));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("businessLoggedIn");
    localStorage.removeItem("businessEmail");
    localStorage.removeItem("businessName");
    navigate("/business-login");
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          {/* Side Nav */}
          {isBusinessLoggedIn ? (
            <aside className="lg:sticky lg:top-20 lg:self-start rounded-3xl bg-card border border-border p-6 shadow-sm">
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

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
                    Business Actions
                  </p>
                  <div className="space-y-2">
                    <Link
                      to="/add-business"
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
                    >
                      <Building2 className="h-4 w-4" />
                      Add Business
                    </Link>
                    <Link
                      to="/add-job"
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
                    >
                      <Plus className="h-4 w-4" />
                      Add Job
                    </Link>
                    <Link
                      to="/add-service"
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10"
                    >
                      <Briefcase className="h-4 w-4" />
                      Add Service
                    </Link>
                  </div>
                </div>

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
                  <Button variant="outline" className="w-full" size="sm" onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                  <Button variant="ghost" className="w-full" size="sm">
                    View Docs
                  </Button>
                </div>
              </div>
            </aside>
          ) : (
            <aside className="rounded-3xl bg-card border border-border p-6 shadow-sm">
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground">Business Dashboard</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Log in to access your business tools.
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  variant="hero"
                  className="w-full"
                  onClick={() => navigate("/business-login")}
                >
                  Business Login
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate("/register-business")}
                >
                  Register Business
                </Button>
              </div>
            </aside>
          )}

          {/* Main Content */}
          <div>
            <div className="mb-10">
              <h1 className="text-4xl font-bold mb-2">Welcome back, Business Owner</h1>
              <p className="text-lg text-muted-foreground">
                Manage your business listings, job postings, and track your growth on BusinessMatrix.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              <div className="rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Jobs</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{pendingVacancies.length}</p>
                  </div>
                  <div className="rounded-lg bg-amber-100 p-2">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground">Awaiting admin approval</p>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Jobs</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{approvedVacancies.length}</p>
                  </div>
                  <div className="rounded-lg bg-green-100 p-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground">Live on the platform</p>
                </div>
              </div>

              <div className="rounded-2xl bg-card border border-border p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Business Listings</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{approvedBusinesses.length}</p>
                  </div>
                  <div className="rounded-lg bg-blue-100 p-2">
                    <Building2 className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-1">
                  <p className="text-sm text-muted-foreground">
                    Active business listings visible to users.
                  </p>
                  {pendingBusinesses.length > 0 && (
                    <p className="text-sm text-amber-600">
                      {pendingBusinesses.length} listing(s) pending approval
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-semibold">Your Business Activities</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Quick access to manage your business listings and job postings.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="rounded-2xl bg-card border border-border p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-semibold text-foreground">Business Listings</p>
                      <p className="text-sm text-muted-foreground">Manage your business profiles</p>
                    </div>
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Add and manage your business information visible to users.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to="/add-business" className="text-xs font-medium text-primary hover:underline">
                      Add Business
                    </Link>
                    <Link to="/profile" className="text-xs font-medium text-primary hover:underline">
                      View Profile
                    </Link>
                  </div>
                </div>

                <div className="rounded-2xl bg-card border border-border p-4 shadow-sm col-span-full">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-semibold text-foreground">Your Business Listings</p>
                      <p className="text-sm text-muted-foreground">Approved and pending businesses you submitted</p>
                    </div>
                    <div className="rounded-lg bg-slate-100 p-2">
                      <Briefcase className="h-5 w-5 text-slate-700" />
                    </div>
                  </div>

                  {approvedBusinesses.length === 0 && pendingBusinesses.length === 0 ? (
                    <div className="mt-6 rounded-2xl bg-card border border-border p-8 text-center">
                      <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No business listings yet.</p>
                      <Link to="/add-business">
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Your First Business
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {approvedBusinesses.map((business) => (
                        <div key={business.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                          {/* Business Image */}
                          <div className="relative h-48 overflow-hidden bg-slate-100">
                            <img
                              src={business.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=200&fit=crop"}
                              alt={business.businessName}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute top-3 right-3">
                              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                                Approved
                              </span>
                            </div>
                            <div className="absolute top-3 left-3">
                              <span className="rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-800 backdrop-blur-sm">
                                {business.industry}
                              </span>
                            </div>
                          </div>

                          {/* Business Info */}
                          <div className="p-5">
                            <div className="mb-3">
                              <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">
                                {business.businessName}
                              </h3>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {business.description}
                              </p>
                            </div>

                            {/* Business Details */}
                            <div className="space-y-2 mb-4">
                              {business.address && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Home className="h-3 w-3" />
                                  <span className="line-clamp-1">{business.address}</span>
                                </div>
                              )}
                              {business.phone && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <User className="h-3 w-3" />
                                  <span>{business.phone}</span>
                                </div>
                              )}
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <CheckCircle className="h-3 w-3" />
                                <span>Approved: {new Date(business.approvedAt || business.addedAt).toLocaleDateString()}</span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate(`/add-business?id=${business.id}`)}
                                className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                <Settings className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                className="flex-1 hover:bg-red-600"
                                onClick={() => {
                                  if (window.confirm(`Are you sure you want to delete "${business.businessName}"?`)) {
                                    const updated = approvedBusinesses.filter(b => b.id !== business.id);
                                    localStorage.setItem("approvedBusinesses", JSON.stringify(updated));
                                    setApprovedBusinesses(updated);
                                  }
                                }}
                              >
                                <LogOut className="h-3 w-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {pendingBusinesses.map((business) => (
                        <div key={business.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 opacity-75">
                          {/* Business Image */}
                          <div className="relative h-48 overflow-hidden bg-slate-100">
                            <img
                              src={business.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=200&fit=crop"}
                              alt={business.businessName}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute top-3 right-3">
                              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                                Pending
                              </span>
                            </div>
                            <div className="absolute top-3 left-3">
                              <span className="rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-800 backdrop-blur-sm">
                                {business.industry}
                              </span>
                            </div>
                          </div>

                          {/* Business Info */}
                          <div className="p-5">
                            <div className="mb-3">
                              <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">
                                {business.businessName}
                              </h3>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {business.description}
                              </p>
                            </div>

                            {/* Business Details */}
                            <div className="space-y-2 mb-4">
                              {business.address && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Home className="h-3 w-3" />
                                  <span className="line-clamp-1">{business.address}</span>
                                </div>
                              )}
                              {business.phone && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <User className="h-3 w-3" />
                                  <span>{business.phone}</span>
                                </div>
                              )}
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                <span>Submitted: {new Date(business.addedAt).toLocaleDateString()}</span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => navigate(`/add-business?id=${business.id}`)}
                                className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                              >
                                <Settings className="h-3 w-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                className="flex-1 hover:bg-red-600"
                                onClick={() => {
                                  if (window.confirm(`Are you sure you want to delete "${business.businessName}"?`)) {
                                    const updated = pendingBusinesses.filter(b => b.id !== business.id);
                                    localStorage.setItem("pendingBusinesses", JSON.stringify(updated));
                                    setPendingBusinesses(updated);
                                  }
                                }}
                              >
                                <LogOut className="h-3 w-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl bg-card border border-border p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-semibold text-foreground">Job Postings</p>
                      <p className="text-sm text-muted-foreground">Create and manage job vacancies</p>
                    </div>
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Plus className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Post job opportunities and track approval status.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to="/add-job" className="text-xs font-medium text-primary hover:underline">
                      Add Job
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      {approvedVacancies.length} active, {pendingVacancies.length} pending
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-card border border-border p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-lg font-semibold text-foreground">Service Offerings</p>
                      <p className="text-sm text-muted-foreground">Manage your service listings</p>
                    </div>
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    Add services your business provides to customers.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to="/add-service" className="text-xs font-medium text-primary hover:underline">
                      Add Service
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      Coming soon
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-semibold">Your Job Postings</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Manage your job postings, edit details, or remove listings.
              </p>

              {pendingVacancies.length === 0 && approvedVacancies.length === 0 ? (
                <div className="mt-6 rounded-2xl bg-card border border-border p-8 text-center">
                  <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No job postings yet.</p>
                  <Link to="/add-job">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Post Your First Job
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="mt-6 space-y-8">
                  {/* Pending Jobs */}
                  {pendingVacancies.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-6">
                        <Clock className="h-5 w-5 text-amber-600" />
                        <h3 className="text-xl font-semibold">Pending Approval ({pendingVacancies.length})</h3>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {pendingVacancies.map((job) => (
                          <div key={job.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 opacity-75">
                            {/* Job Header */}
                            <div className="relative h-32 overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600">
                              <div className="absolute inset-0 bg-black/20"></div>
                              <div className="absolute top-3 right-3">
                                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                                  Pending
                                </span>
                              </div>
                              <div className="absolute bottom-3 left-3">
                                <span className="rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-800 backdrop-blur-sm">
                                  {job.company}
                                </span>
                              </div>
                            </div>

                            {/* Job Info */}
                            <div className="p-5">
                              <div className="mb-3">
                                <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">
                                  {job.title}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {job.description}
                                </p>
                              </div>

                              {/* Job Details */}
                              <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Home className="h-3 w-3" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <BarChart3 className="h-3 w-3" />
                                  <span>{job.salary}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Clock className="h-3 w-3" />
                                  <span>Submitted: {new Date(job.submittedAt || Date.now()).toLocaleDateString()}</span>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => navigate(`/add-job?id=${job.id}`)}
                                  className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                                >
                                  <Settings className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  className="flex-1 hover:bg-red-600"
                                  onClick={() => {
                                    if (window.confirm(`Are you sure you want to delete the job "${job.title}"?`)) {
                                      const updated = pendingVacancies.filter(v => v.id !== job.id);
                                      localStorage.setItem("pendingVacancies", JSON.stringify(updated));
                                      setPendingVacancies(updated);
                                    }
                                  }}
                                >
                                  <LogOut className="h-3 w-3 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Approved Jobs */}
                  {approvedVacancies.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-6">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <h3 className="text-xl font-semibold">Active Jobs ({approvedVacancies.length})</h3>
                      </div>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {approvedVacancies.map((job) => (
                          <div key={job.id} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                            {/* Job Header */}
                            <div className="relative h-32 overflow-hidden bg-gradient-to-r from-green-500 to-emerald-600">
                              <div className="absolute inset-0 bg-black/20"></div>
                              <div className="absolute top-3 right-3">
                                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                                  Active
                                </span>
                              </div>
                              <div className="absolute bottom-3 left-3">
                                <span className="rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-800 backdrop-blur-sm">
                                  {job.company}
                                </span>
                              </div>
                            </div>

                            {/* Job Info */}
                            <div className="p-5">
                              <div className="mb-3">
                                <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">
                                  {job.title}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                  {job.description}
                                </p>
                              </div>

                              {/* Job Details */}
                              <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Home className="h-3 w-3" />
                                  <span>{job.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <BarChart3 className="h-3 w-3" />
                                  <span>{job.salary}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <CheckCircle className="h-3 w-3" />
                                  <span>Approved: {new Date(job.approvedAt || Date.now()).toLocaleDateString()}</span>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => navigate(`/add-job?id=${job.id}`)}
                                  className="flex-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                                >
                                  <Settings className="h-3 w-3 mr-1" />
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  className="flex-1 hover:bg-red-600"
                                  onClick={() => {
                                    if (window.confirm(`Are you sure you want to delete the job "${job.title}"?`)) {
                                      const updated = approvedVacancies.filter(v => v.id !== job.id);
                                      localStorage.setItem("approvedVacancies", JSON.stringify(updated));
                                      setApprovedVacancies(updated);
                                    }
                                  }}
                                >
                                  <LogOut className="h-3 w-3 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="rounded-2xl bg-primary/5 border border-primary/20 p-6 text-center">
                    <p className="text-sm text-muted-foreground mb-3">Want to post more job opportunities?</p>
                    <Link to="/add-job">
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Another Job
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;
