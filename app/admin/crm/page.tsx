"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Users,
  Search,
  Download,
  Filter,
  RefreshCw,
  Phone,
  Mail,
  Building2,
  Calendar,
  Sparkles,
  Trash2,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Briefcase,
  Share2,
  ChevronDown,
  X,
  UserPlus,
  ExternalLink,
  Lock,
  KeyRound,
  Fingerprint,
  LogOut,
  Settings,
  AlertCircle,
  Eye,
  EyeOff,
  Smartphone,
  UserCheck,
  ShieldAlert,
  Crown
} from "lucide-react";
import {
  BookCallSubmission,
  getSubmissions,
  updateSubmissionStatus,
  deleteSubmission,
  exportSubmissionsCSV,
  addSubmission,
} from "@/lib/crm-store";
import {
  AdminUser,
  getAdminUsers,
  getCurrentAdmin,
  isAuthenticated,
  loginWithPassword,
  logoutAdmin,
  addAdminUser,
  deleteAdminUser,
  updateAdminUser,
  isBiometricSupported,
  getTotalRegisteredBiometrics,
  registerBiometricForAdmin,
  loginWithBiometric,
} from "@/lib/admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminCRMPage() {
  // Auth state
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [usernameInput, setUsernameInput] = useState("admin");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [totalBiometrics, setTotalBiometrics] = useState(0);
  const [biometricLoading, setBiometricLoading] = useState(false);

  // Multi-Admin Management Modal state
  const [isAdminManagerOpen, setIsAdminManagerOpen] = useState(false);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [isNewAdminFormOpen, setIsNewAdminFormOpen] = useState(false);
  const [newAdminData, setNewAdminData] = useState({
    username: "",
    fullName: "",
    email: "",
    passwordHash: "",
    role: "CRM Admin" as AdminUser["role"],
  });

  // Settings / Profile Modal state
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editPassword, setEditPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [settingsMsg, setSettingsMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // CRM Data state
  const [submissions, setSubmissions] = useState<BookCallSubmission[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [serviceFilter, setServiceFilter] = useState<string>("ALL");
  const [sourceFilter, setSourceFilter] = useState<string>("ALL");
  const [selectedSub, setSelectedSub] = useState<BookCallSubmission | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Lead Form state
  const [newLead, setNewLead] = useState({
    fullName: "",
    email: "",
    phone: "",
    businessName: "",
    service: "Web Application Development",
    source: "LinkedIn",
  });

  const refreshAdminList = () => {
    const users = getAdminUsers();
    setAdminUsers(users);
    setTotalBiometrics(getTotalRegisteredBiometrics());
    const active = getCurrentAdmin();
    setCurrentAdmin(active);
  };

  useEffect(() => {
    refreshAdminList();
    setAuthChecked(true);

    const isBioSupported = isBiometricSupported();
    setBiometricAvailable(isBioSupported);

    if (isAuthenticated()) {
      setSubmissions(getSubmissions());
    }
  }, []);

  const reloadData = () => {
    const data = getSubmissions();
    setSubmissions(data);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Password Login handler
  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const res = loginWithPassword(usernameInput, passwordInput);
    if (res.success && res.admin) {
      setCurrentAdmin(res.admin);
      setSubmissions(getSubmissions());
      setPasswordInput("");
      showToast(`Welcome back, ${res.admin.fullName}!`);
    } else {
      setAuthError(res.error || "Invalid username or password.");
    }
  };

  // Biometric / Fingerprint Login handler
  const handleBiometricLogin = async () => {
    setAuthError(null);
    setBiometricLoading(true);

    if (totalBiometrics === 0) {
      setAuthError("No fingerprints registered yet. Log in with password first to pair your phone sensor.");
      setBiometricLoading(false);
      return;
    }

    const res = await loginWithBiometric();
    setBiometricLoading(false);

    if (res.success && res.admin) {
      setCurrentAdmin(res.admin);
      setSubmissions(getSubmissions());
      showToast(res.message);
    } else {
      setAuthError(res.message);
    }
  };

  // Register Fingerprint for Current Admin or Selected Admin
  const handleRegisterBiometricForUser = async (targetAdminId: string) => {
    setBiometricLoading(true);
    setSettingsMsg(null);
    const res = await registerBiometricForAdmin(targetAdminId);
    setBiometricLoading(false);

    if (res.success) {
      refreshAdminList();
      setSettingsMsg({ type: "success", text: res.message });
      showToast("Fingerprint paired successfully!");
    } else {
      setSettingsMsg({ type: "error", text: res.message });
    }
  };

  // Add New Admin Account
  const handleCreateNewAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminData.username || !newAdminData.passwordHash || !newAdminData.fullName) return;

    addAdminUser(newAdminData);
    refreshAdminList();
    setIsNewAdminFormOpen(false);
    setNewAdminData({
      username: "",
      fullName: "",
      email: "",
      passwordHash: "",
      role: "CRM Admin",
    });
    showToast("New admin created successfully!");
  };

  // Delete Admin Account
  const handleDeleteAdmin = (adminId: string, name: string) => {
    if (adminId === currentAdmin?.id) {
      alert("You cannot delete your own active admin account.");
      return;
    }
    if (confirm(`Are you sure you want to remove admin access for ${name}?`)) {
      const ok = deleteAdminUser(adminId);
      if (ok) {
        refreshAdminList();
        showToast(`Admin ${name} removed.`);
      } else {
        alert("Cannot delete the last remaining admin account.");
      }
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setCurrentAdmin(null);
    showToast("Logged out of Admin CRM.");
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAdmin) return;
    if (editPassword && editPassword !== confirmPassword) {
      setSettingsMsg({ type: "error", text: "Passwords do not match!" });
      return;
    }
    updateAdminUser(currentAdmin.id, { passwordHash: editPassword });
    refreshAdminList();
    setSettingsMsg({ type: "success", text: "Password updated successfully!" });
    setEditPassword("");
    setConfirmPassword("");
  };

  const handleStatusChange = (id: string, newStatus: BookCallSubmission["status"]) => {
    const updated = updateSubmissionStatus(id, newStatus);
    setSubmissions(updated);
    if (selectedSub && selectedSub.id === id) {
      setSelectedSub({ ...selectedSub, status: newStatus });
    }
    showToast(`Status updated to "${newStatus}"`);
  };

  const handleDeleteSub = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete lead submission for ${name}?`)) {
      const updated = deleteSubmission(id);
      setSubmissions(updated);
      if (selectedSub?.id === id) setSelectedSub(null);
      showToast(`Lead submission deleted.`);
    }
  };

  const handleAddManualLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLead.fullName || !newLead.email) return;

    addSubmission(newLead);
    reloadData();
    setIsAddModalOpen(false);
    setNewLead({
      fullName: "",
      email: "",
      phone: "",
      businessName: "",
      service: "Web Application Development",
      source: "LinkedIn",
    });
    showToast("New manual lead added successfully!");
  };

  // Filtered dataset
  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => {
      const matchesSearch =
        sub.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.source.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === "ALL" || sub.status === statusFilter;
      const matchesService = serviceFilter === "ALL" || sub.service === serviceFilter;
      const matchesSource = sourceFilter === "ALL" || sub.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesService && matchesSource;
    });
  }, [submissions, searchQuery, statusFilter, serviceFilter, sourceFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = submissions.length;
    const newLeads = submissions.filter((s) => s.status === "New").length;
    const contacted = submissions.filter((s) => s.status === "Contacted").length;
    const scheduled = submissions.filter((s) => s.status === "Scheduled").length;
    return { total, newLeads, contacted, scheduled };
  }, [submissions]);

  // Unique services and sources for filters
  const uniqueServices = useMemo(() => {
    return Array.from(new Set(submissions.map((s) => s.service))).filter(Boolean);
  }, [submissions]);

  const uniqueSources = useMemo(() => {
    return Array.from(new Set(submissions.map((s) => s.source))).filter(Boolean);
  }, [submissions]);

  const getStatusBadgeStyle = (status: BookCallSubmission["status"]) => {
    switch (status) {
      case "New":
        return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
      case "Contacted":
        return "bg-amber-500/10 text-amber-600 border-amber-500/20";
      case "Scheduled":
        return "bg-sky-500/10 text-sky-600 border-sky-500/20";
      case "Archived":
        return "bg-neutral-500/10 text-neutral-600 border-neutral-500/20";
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500 font-ui text-sm">
          <RefreshCw className="w-5 h-5 animate-spin text-slate-900" />
          <span>Verifying Admin Session...</span>
        </div>
      </div>
    );
  }

  // UNAUTHENTICATED LOGIN SCREEN
  if (!currentAdmin) {
    return (
      <div className="min-h-screen bg-[#090A0F] text-white font-ui relative flex items-center justify-center p-4 overflow-hidden selection:bg-amber-500 selection:text-black">
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/15 via-indigo-500/10 to-transparent rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-md w-full relative z-10 space-y-6">
          {/* Header Branding */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-500 text-black flex items-center justify-center font-bold text-2xl mx-auto shadow-xl shadow-amber-500/20">
              W
            </div>
            <h1 className="text-3xl font-extrabold font-brand tracking-tight">
              WhiteSea Admin CRM
            </h1>
            <p className="text-sm text-neutral-400 max-w-xs mx-auto">
              Multi-Admin Security Portal for Book a Call form submissions
            </p>
          </div>

          {/* Login Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-neutral-900/80 backdrop-blur-2xl border border-white/10 shadow-2xl space-y-6">
            {authError && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {/* Fingerprint / Biometric Section */}
            {biometricAvailable && (
              <div className="p-4 rounded-2xl bg-gradient-to-b from-amber-500/10 to-amber-500/5 border border-amber-500/20 text-center space-y-3">
                <div className="flex items-center justify-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  <Fingerprint className="w-4 h-4" />
                  <span>Biometric Sensor Active</span>
                </div>
                <p className="text-xs text-neutral-300">
                  {totalBiometrics > 0
                    ? `Scan fingerprint to auto-login to your admin account (${totalBiometrics} fingerprint linked).`
                    : "Mobile fingerprint scanner detected! Log in with password once to link your phone."}
                </p>
                <Button
                  onClick={handleBiometricLogin}
                  disabled={biometricLoading}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs py-3 rounded-xl transition-all shadow-md shadow-amber-500/20 flex items-center justify-center gap-2"
                >
                  <Fingerprint className="w-4 h-4" />
                  <span>
                    {biometricLoading
                      ? "Scanning Fingerprint..."
                      : totalBiometrics > 0
                      ? "Touch Sensor / Scan Fingerprint"
                      : "Login with Mobile Fingerprint"}
                  </span>
                </Button>
              </div>
            )}

            {/* Divider */}
            {biometricAvailable && (
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-neutral-800" />
                <span className="bg-neutral-900 px-3 text-[11px] uppercase tracking-widest text-neutral-500 font-semibold absolute">
                  Or sign in as Admin
                </span>
              </div>
            )}

            {/* Password Login Form */}
            <form onSubmit={handlePasswordLogin} className="space-y-4 text-left">
              <div>
                <Label htmlFor="username" className="text-xs font-semibold text-neutral-300">
                  Select or Enter Admin Username
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="username"
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="admin"
                    className="bg-neutral-950/80 border-neutral-800 text-white placeholder:text-neutral-600 rounded-xl h-11 text-sm focus:ring-amber-500"
                  />
                </div>
                <div className="flex items-center gap-2 mt-2 overflow-x-auto pb-1">
                  {adminUsers.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUsernameInput(u.username)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors shrink-0 ${
                        usernameInput === u.username
                          ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                          : "bg-neutral-800/60 text-neutral-400 border-neutral-700 hover:text-white"
                      }`}
                    >
                      👤 {u.username}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-xs font-semibold text-neutral-300">
                  Password
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter password..."
                    className="bg-neutral-950/80 border-neutral-800 text-white placeholder:text-neutral-600 rounded-xl h-11 text-sm pr-10 focus:ring-amber-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-neutral-500 mt-1">
                  Default: <code className="text-amber-400">admin</code> / <code className="text-amber-400">admin123</code> | <code className="text-amber-400">sarah</code> / <code className="text-amber-400">sarah2026</code>
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-white hover:bg-neutral-200 text-black font-bold py-3 rounded-xl transition-all shadow-md"
              >
                <span>Unlock CRM Dashboard</span>
              </Button>
            </form>
          </div>

          <div className="text-center">
            <Link
              href="/"
              className="text-xs text-neutral-500 hover:text-neutral-300 inline-flex items-center gap-1 transition-colors"
            >
              <span>← Return to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED ADMIN CRM DASHBOARD
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-ui selection:bg-slate-900 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-800 animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Admin CRM Top Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-slate-900/10">
              W
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold font-brand tracking-tight text-slate-900">
                  WhiteSea CRM
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-emerald-600" />
                  <span>{currentAdmin.fullName} ({currentAdmin.role})</span>
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Book a Call Submissions & Discovery Lead Pipeline
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <Button
              onClick={reloadData}
              variant="outline"
              className="rounded-xl border-slate-300 hover:bg-slate-100 text-xs font-semibold py-1.5 px-3"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              Refresh
            </Button>

            <Button
              onClick={() => exportSubmissionsCSV(filteredSubmissions)}
              variant="outline"
              className="rounded-xl border-slate-300 hover:bg-slate-100 text-xs font-semibold py-1.5 px-3"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Export CSV
            </Button>

            <Button
              onClick={() => setIsAddModalOpen(true)}
              className="rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-1.5 px-3"
            >
              <UserPlus className="w-3.5 h-3.5 mr-1.5" />
              Add Lead
            </Button>

            <Button
              onClick={() => setIsAdminManagerOpen(true)}
              variant="outline"
              className="rounded-xl border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 text-xs font-semibold py-1.5 px-3"
            >
              <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-amber-600" />
              Manage Admins ({adminUsers.length})
            </Button>

            <Button
              onClick={() => setIsSettingsOpen(true)}
              variant="outline"
              className="rounded-xl border-slate-300 hover:bg-slate-100 text-xs font-semibold py-1.5 px-3"
            >
              <Settings className="w-3.5 h-3.5 mr-1.5 text-slate-600" />
              Profile
            </Button>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="rounded-xl border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold py-1.5 px-3"
            >
              <LogOut className="w-3.5 h-3.5 mr-1.5" />
              Logout
            </Button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors ml-1 shrink-0"
            >
              <span>Main Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Metric KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                Total Submissions
              </p>
              <h3 className="text-3xl font-extrabold font-brand text-slate-900 mt-1">
                {stats.total}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">All time book-a-call requests</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider">
                New Leads
              </p>
              <h3 className="text-3xl font-extrabold font-brand text-emerald-600 mt-1">
                {stats.newLeads}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">Awaiting initial response</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-amber-600 uppercase tracking-wider">
                Contacted
              </p>
              <h3 className="text-3xl font-extrabold font-brand text-amber-600 mt-1">
                {stats.contacted}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">In communication</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-sky-600 uppercase tracking-wider">
                Calls Scheduled
              </p>
              <h3 className="text-3xl font-extrabold font-brand text-sky-600 mt-1">
                {stats.scheduled}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">Discovery calls confirmed</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative md:col-span-1">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search name, email, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 transition-all font-ui"
              />
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 font-ui cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Archived">Archived</option>
              </select>
            </div>

            {/* Service Filter */}
            <div>
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 font-ui cursor-pointer"
              >
                <option value="ALL">All Services</option>
                {uniqueServices.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>

            {/* Source Filter */}
            <div>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900 font-ui cursor-pointer"
              >
                <option value="ALL">All Lead Sources</option>
                {uniqueSources.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>
              Showing <strong className="text-slate-900">{filteredSubmissions.length}</strong> of{" "}
              {submissions.length} lead submissions
            </span>
            {(searchQuery ||
              statusFilter !== "ALL" ||
              serviceFilter !== "ALL" ||
              sourceFilter !== "ALL") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("ALL");
                  setServiceFilter("ALL");
                  setSourceFilter("ALL");
                }}
                className="text-amber-600 hover:text-amber-700 font-medium underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Submissions Data Display */}
        <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
          {filteredSubmissions.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="text-base font-semibold text-slate-700">No submissions found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try clearing your search query or selecting a different status filter to view entries.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/75 border-b border-slate-200 text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                      <th className="py-3.5 px-5">Lead & Contact</th>
                      <th className="py-3.5 px-4">Business</th>
                      <th className="py-3.5 px-4">Service Required</th>
                      <th className="py-3.5 px-4">Lead Source</th>
                      <th className="py-3.5 px-4">Date Submitted</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                    {filteredSubmissions.map((sub) => (
                      <tr
                        key={sub.id}
                        className="hover:bg-slate-50/60 transition-colors group cursor-pointer"
                        onClick={() => setSelectedSub(sub)}
                      >
                        <td className="py-4 px-5">
                          <div className="font-bold text-slate-900 text-sm">{sub.fullName}</div>
                          <div className="flex items-center gap-3 text-slate-500 mt-1">
                            <a
                              href={`mailto:${sub.email}`}
                              onClick={(e) => e.stopPropagation()}
                              className="hover:text-slate-900 flex items-center gap-1"
                            >
                              <Mail className="w-3 h-3 text-slate-400" />
                              <span>{sub.email}</span>
                            </a>
                            {sub.phone && (
                              <a
                                href={`tel:${sub.phone}`}
                                onClick={(e) => e.stopPropagation()}
                                className="hover:text-slate-900 flex items-center gap-1"
                              >
                                <Phone className="w-3 h-3 text-slate-400" />
                                <span>{sub.phone}</span>
                              </a>
                            )}
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            <span>{sub.businessName || "N/A"}</span>
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <span className="inline-flex px-2.5 py-1 rounded-lg bg-slate-100 font-medium text-slate-800 text-[11px]">
                            {sub.service}
                          </span>
                        </td>

                        <td className="py-4 px-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-800 font-semibold text-[11px]">
                            <Share2 className="w-3 h-3 text-amber-600" />
                            {sub.source}
                          </span>
                        </td>

                        <td className="py-4 px-4 text-slate-500 font-mono text-[11px]">
                          {sub.submittedAt}
                        </td>

                        <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={sub.status}
                            onChange={(e) =>
                              handleStatusChange(
                                sub.id,
                                e.target.value as BookCallSubmission["status"]
                              )
                            }
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold border cursor-pointer focus:outline-none transition-all ${getStatusBadgeStyle(
                              sub.status
                            )}`}
                          >
                            <option value="New">🟢 New</option>
                            <option value="Contacted">🟡 Contacted</option>
                            <option value="Scheduled">🔵 Scheduled</option>
                            <option value="Archived">⚪ Archived</option>
                          </select>
                        </td>

                        <td className="py-4 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedSub(sub)}
                              className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                              title="View details"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteSub(sub.id, sub.fullName)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete submission"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards Grid View */}
              <div className="block lg:hidden divide-y divide-slate-100">
                {filteredSubmissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-4 sm:p-5 space-y-3 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-slate-900 text-base">{sub.fullName}</h4>
                        <p className="text-xs text-slate-500">{sub.businessName}</p>
                      </div>
                      <select
                        value={sub.status}
                        onChange={(e) =>
                          handleStatusChange(
                            sub.id,
                            e.target.value as BookCallSubmission["status"]
                          )
                        }
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusBadgeStyle(
                          sub.status
                        )}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Archived">Archived</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs py-2 bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase">Service</span>
                        <span className="font-semibold text-slate-800">{sub.service}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase">Source</span>
                        <span className="font-semibold text-amber-700">{sub.source}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <div className="flex items-center gap-3">
                        <a href={`mailto:${sub.email}`} className="hover:text-slate-900">
                          <Mail className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                          {sub.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedSub(sub)}
                          className="px-2.5 py-1 bg-slate-900 text-white rounded-lg text-[11px] font-semibold"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteSub(sub.id, sub.fullName)}
                          className="p-1 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* MULTI-ADMIN MANAGEMENT MODAL */}
      {isAdminManagerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsAdminManagerOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold font-brand text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-amber-600" />
                  <span>Admin User Directory & Fingerprint Controls</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Manage admin accounts and link mobile fingerprints for each admin user
                </p>
              </div>
              <Button
                onClick={() => setIsNewAdminFormOpen(!isNewAdminFormOpen)}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-1.5 px-3 rounded-xl"
              >
                <Plus className="w-3.5 h-3.5 mr-1" />
                Add Admin
              </Button>
            </div>

            {/* Add New Admin Form */}
            {isNewAdminFormOpen && (
              <form
                onSubmit={handleCreateNewAdmin}
                className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-4 animate-in slide-in-from-top-2"
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-amber-600" />
                  Create New Admin Account
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="na_name" className="text-xs text-slate-700">Full Name *</Label>
                    <Input
                      id="na_name"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={newAdminData.fullName}
                      onChange={(e) => setNewAdminData({ ...newAdminData, fullName: e.target.value })}
                      className="bg-white h-9 text-xs"
                    />
                  </div>

                  <div>
                    <Label htmlFor="na_user" className="text-xs text-slate-700">Username *</Label>
                    <Input
                      id="na_user"
                      required
                      placeholder="arivera"
                      value={newAdminData.username}
                      onChange={(e) => setNewAdminData({ ...newAdminData, username: e.target.value })}
                      className="bg-white h-9 text-xs"
                    />
                  </div>

                  <div>
                    <Label htmlFor="na_email" className="text-xs text-slate-700">Work Email</Label>
                    <Input
                      id="na_email"
                      type="email"
                      placeholder="alex@whitesealabs.com"
                      value={newAdminData.email}
                      onChange={(e) => setNewAdminData({ ...newAdminData, email: e.target.value })}
                      className="bg-white h-9 text-xs"
                    />
                  </div>

                  <div>
                    <Label htmlFor="na_pass" className="text-xs text-slate-700">Password *</Label>
                    <Input
                      id="na_pass"
                      type="password"
                      required
                      placeholder="Set password..."
                      value={newAdminData.passwordHash}
                      onChange={(e) => setNewAdminData({ ...newAdminData, passwordHash: e.target.value })}
                      className="bg-white h-9 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Label htmlFor="na_role" className="text-xs text-slate-700">Role</Label>
                    <select
                      id="na_role"
                      value={newAdminData.role}
                      onChange={(e) =>
                        setNewAdminData({ ...newAdminData, role: e.target.value as AdminUser["role"] })
                      }
                      className="w-full h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs text-slate-800"
                    >
                      <option value="CRM Admin">CRM Admin</option>
                      <option value="Super Admin">Super Admin</option>
                      <option value="Sales Manager">Sales Manager</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsNewAdminFormOpen(false)}
                    className="rounded-xl text-xs py-1 px-3"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="rounded-xl text-xs py-1 px-3 bg-amber-600 text-white">
                    Save New Admin
                  </Button>
                </div>
              </form>
            )}

            {/* List of Active Admins */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Admin Accounts</h4>

              <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                {adminUsers.map((admin) => (
                  <div key={admin.id} className="p-4 bg-white hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{admin.fullName}</span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200">
                          @{admin.username}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-800 text-[10px] font-bold border border-amber-500/20">
                          {admin.role}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span>{admin.email || "No email"}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-emerald-700 font-medium">
                          <Fingerprint className="w-3.5 h-3.5 text-emerald-600" />
                          {admin.biometrics?.length || 0} Fingerprint(s) Linked
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <Button
                        onClick={() => handleRegisterBiometricForUser(admin.id)}
                        disabled={biometricLoading}
                        variant="outline"
                        className="rounded-xl text-[11px] font-semibold py-1 px-2.5 border-slate-300 hover:bg-emerald-50 hover:text-emerald-700"
                        title="Link mobile fingerprint sensor"
                      >
                        <Fingerprint className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                        <span>Pair Fingerprint</span>
                      </Button>

                      {adminUsers.length > 1 && admin.id !== currentAdmin?.id && (
                        <button
                          onClick={() => handleDeleteAdmin(admin.id, admin.fullName)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove admin"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 text-right">
              <Button onClick={() => setIsAdminManagerOpen(false)} className="rounded-xl px-5 text-xs py-1.5">
                Done
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-5 relative">
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-xl font-bold font-brand text-slate-900">Admin Account Profile</h3>
              <p className="text-xs text-slate-500">Currently logged in as <strong className="text-slate-900">{currentAdmin.fullName}</strong> (@{currentAdmin.username})</p>
            </div>

            {settingsMsg && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  settingsMsg.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{settingsMsg.text}</span>
              </div>
            )}

            {/* Mobile Fingerprint Pairing Box */}
            {biometricAvailable ? (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                  <Fingerprint className="w-4 h-4 text-amber-600" />
                  <span>Mobile Fingerprint Sensor for {currentAdmin.username}</span>
                </div>
                <p className="text-xs text-amber-800">
                  {currentAdmin.biometrics?.length
                    ? `✅ ${currentAdmin.biometrics.length} Fingerprint scanner linked to your account. You can log in directly with your mobile fingerprint.`
                    : "Pair your phone's fingerprint sensor now to enable 1-touch login!"}
                </p>
                <Button
                  onClick={() => handleRegisterBiometricForUser(currentAdmin.id)}
                  disabled={biometricLoading}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs py-2.5 rounded-xl shadow-xs"
                >
                  <Fingerprint className="w-4 h-4 mr-1.5" />
                  <span>
                    {biometricLoading
                      ? "Scanning Fingerprint..."
                      : currentAdmin.biometrics?.length
                      ? "Link Another Fingerprint"
                      : "Pair Phone Fingerprint Sensor"}
                  </span>
                </Button>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-slate-100 text-slate-600 text-xs flex items-center gap-2">
                <Smartphone className="w-4 h-4 shrink-0 text-slate-400" />
                <span>Biometric hardware sensor is not detected on this browser/device.</span>
              </div>
            )}

            {/* Change Password Form */}
            <form onSubmit={handleUpdatePassword} className="space-y-3.5 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Update Password</h4>

              <div>
                <Label htmlFor="s_pass" className="text-xs">New Password</Label>
                <Input
                  id="s_pass"
                  type="password"
                  value={editPassword}
                  onChange={(e) => setEditPassword(e.target.value)}
                  placeholder="Enter new password..."
                  className="mt-1 h-9 text-xs"
                />
              </div>

              <div>
                <Label htmlFor="s_cpass" className="text-xs">Confirm New Password</Label>
                <Input
                  id="s_cpass"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password..."
                  className="mt-1 h-9 text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsSettingsOpen(false)}
                  className="rounded-xl text-xs py-1.5 px-3"
                >
                  Close
                </Button>
                <Button type="submit" className="rounded-xl text-xs py-1.5 px-3 bg-slate-900 text-white">
                  Save Password
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lead Detail Modal */}
      {selectedSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden space-y-6 p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedSub(null)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-800 flex items-center justify-center font-bold text-xl">
                {selectedSub.fullName.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold font-brand text-slate-900">
                  {selectedSub.fullName}
                </h3>
                <p className="text-xs text-slate-500">ID: {selectedSub.id}</p>
              </div>
            </div>

            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Email</span>
                <a href={`mailto:${selectedSub.email}`} className="font-semibold text-slate-900 underline">
                  {selectedSub.email}
                </a>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Phone</span>
                <a href={`tel:${selectedSub.phone}`} className="font-semibold text-slate-900 underline">
                  {selectedSub.phone || "Not provided"}
                </a>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Company / Business</span>
                <span className="font-semibold text-slate-900">{selectedSub.businessName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Requested Service</span>
                <span className="font-semibold text-slate-900">{selectedSub.service}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60">
                <span className="text-slate-500">Lead Source</span>
                <span className="font-semibold text-amber-700">{selectedSub.source}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Submitted At</span>
                <span className="font-mono text-slate-700">{selectedSub.submittedAt}</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-semibold text-slate-600">Update Lead Status</Label>
              <div className="grid grid-cols-2 gap-2">
                {(["New", "Contacted", "Scheduled", "Archived"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(selectedSub.id, st)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all ${
                      selectedSub.status === st
                        ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => handleDeleteSub(selectedSub.id, selectedSub.fullName)}
                className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete Lead
              </button>
              <Button
                onClick={() => setSelectedSub(null)}
                className="rounded-xl px-5 text-xs font-semibold py-1.5"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Manual Lead Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 sm:p-8 space-y-5 relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-xl font-bold font-brand text-slate-900">Add New Lead</h3>
              <p className="text-xs text-slate-500">Manually insert a client inquiry into CRM</p>
            </div>

            <form onSubmit={handleAddManualLead} className="space-y-4 text-left">
              <div>
                <Label htmlFor="m_name">Full Name *</Label>
                <Input
                  id="m_name"
                  required
                  placeholder="John Doe"
                  value={newLead.fullName}
                  onChange={(e) => setNewLead({ ...newLead, fullName: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="m_email">Email *</Label>
                <Input
                  id="m_email"
                  type="email"
                  required
                  placeholder="john@company.com"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="m_phone">Phone Number</Label>
                <Input
                  id="m_phone"
                  placeholder="+1 (555) 019-2834"
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="m_company">Business / Company Name</Label>
                <Input
                  id="m_company"
                  placeholder="Acme Global Inc"
                  value={newLead.businessName}
                  onChange={(e) => setNewLead({ ...newLead, businessName: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="m_service">Service</Label>
                <select
                  id="m_service"
                  value={newLead.service}
                  onChange={(e) => setNewLead({ ...newLead, service: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  <option value="Web Application Development">Web Application Development</option>
                  <option value="Mobile App Engineering (iOS & Android)">Mobile App Engineering (iOS & Android)</option>
                  <option value="AI & Workflow Automation">AI & Workflow Automation</option>
                  <option value="Custom SaaS & Cloud Infrastructure">Custom SaaS & Cloud Infrastructure</option>
                  <option value="UI/UX & Product Design">UI/UX & Product Design</option>
                  <option value="Other Custom Solution">Other Custom Solution</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl text-xs font-semibold py-1.5 px-3"
                >
                  Cancel
                </Button>
                <Button type="submit" className="rounded-xl text-xs font-semibold py-1.5 px-3 bg-slate-900 text-white">
                  Save Lead
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
