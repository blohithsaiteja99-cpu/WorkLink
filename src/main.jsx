import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter, Routes, Route, Navigate, NavLink, Outlet, useNavigate, useLocation
} from "react-router-dom";
import {
  LayoutDashboard, BriefcaseBusiness, Users, FileText, Bell, MessageCircle,
  UserRound, Building2, Settings, LogOut, Search, Plus, MapPin, Clock3,
  CalendarDays, Star, Check, AlertTriangle, Filter, ArrowRight, ShieldCheck,
  BarChart3, ClipboardList, Ban, CircleCheck, Menu, X, ChevronDown, Send,
  Eye, UserCheck, Zap, Flag, MoreHorizontal
} from "lucide-react";
import "./styles.css";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { ROLES, DEMO_CREDENTIALS } from "./constants/roles.js";
import { ROUTES, ROLE_HOME } from "./constants/routes.js";
import jobService from "./services/jobService.js";
import workerService from "./services/workerService.js";
import applicationService from "./services/applicationService.js";
import notificationService from "./services/notificationService.js";
import messageService from "./services/messageService.js";
import adminService from "./services/adminService.js";

const iconMap = {
  dashboard: LayoutDashboard, jobs: BriefcaseBusiness, workers: Users,
  applications: FileText, notifications: Bell, messages: MessageCircle,
  profile: UserRound, company: Building2, settings: Settings, logout: LogOut,
  search: Search, plus: Plus, location: MapPin, clock: Clock3,
  calendar: CalendarDays, star: Star, check: Check, alert: AlertTriangle,
  filter: Filter, arrow: ArrowRight, admin: ShieldCheck, reports: BarChart3,
  complaints: Flag, users: Users, verify: UserCheck, emergency: Zap,
  menu: Menu, close: X, send: Send, eye: Eye, block: Ban, more: MoreHorizontal
};

function Icon({ name, size = 17, strokeWidth = 1.9 }) {
  const C = iconMap[name] || CircleCheck;
  return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
            <Route path="/admin/*" element={<AdminLayout />} />
          </Route>
          <Route element={<ProtectedRoute roles={[ROLES.MANAGER]} />}>
            <Route path="/manager/*" element={<ManagerLayout />} />
          </Route>
          <Route element={<ProtectedRoute roles={[ROLES.WORKER]} />}>
            <Route path="/worker/*" element={<WorkerLayout />} />
          </Route>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

function ProtectedRoute({ roles }) {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!roles.includes(role)) return <Navigate to={ROLE_HOME[role] || "/login"} replace />;
  return <Outlet />;
}

function HomeRedirect() {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_HOME[role]} replace />;
}

function LoginPage() {
  const { login, register, loading, error: authError } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState(ROLES.WORKER);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [professions, setProfessions] = useState([]);
  const [customProfession, setCustomProfession] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const professionOptions = ["Electrician","Carpenter","Plumber","Painter","Welder","Construction Worker","Event Helper","Driver","Maintenance Worker"];

  const toggleProfession = (p) => setProfessions(current =>
    current.includes(p) ? current.filter(x => x !== p) : [...current, p]
  );
  const addCustomProfession = () => {
    const value = customProfession.trim();
    if (value && !professions.includes(value)) setProfessions(current => [...current, value]);
    setCustomProfession("");
  };

  const submit = async (e) => {
    e.preventDefault(); setError(""); setSuccess("");
    try {
      if (mode === "register") {
        if (role === ROLES.ADMIN) {
          setError("Admin accounts cannot be created through public registration."); return;
        }
        if (role === ROLES.WORKER && professions.length === 0) {
          setError("Please select at least one profession."); return;
        }
        await register({
          name: name.trim(),
          mobile: mobile.trim(),
          email: email.trim(),
          password,
          role,
          professions: role === ROLES.WORKER ? professions : []
        });

        // Registration is complete, but the user is NOT logged in automatically.
        setSuccess("Registration Completed. Your account has been saved. Please sign in with your email and password.");
        setName("");
        setMobile("");
        setEmail("");
        setPassword("");
        setProfessions([]);
        setCustomProfession("");
        setMode("login");
        setRole(role);
      } else {
        const result = await login(email.trim(), password, { name: name.trim(), role });
        navigate(ROLE_HOME[result.user.role], { replace: true });
      }
    } catch (err) { setError(err.message || "Unable to continue."); }
  };

  return <div className="login-shell">
    <div className="login-brand"><div className="brand-mark">W</div><div><strong>WorkLink</strong><span>Right Workers to right place</span></div></div>
    <div className="login-layout">
      <section className="login-hero">
        <span className="hero-badge">WORKFORCE MARKETPLACE</span>
        <h1>Reliable work. Reliable workers.</h1>
        <p>WorkLink connects skilled workers with managers and organizations, making it simple to find the right person for the right job.</p>
        <div className="login-feature-grid"><div><b>01</b><span>Find skilled workers</span></div><div><b>02</b><span>Multiple professions</span></div><div><b>03</b><span>Easy job matching</span></div><div><b>04</b><span>Simple communication</span></div></div>
      </section>
      <section className="login-card">
        <div className="login-card-head"><div className="eyebrow">WELCOME TO WORKLINK</div><h2>{mode === "login" ? "Sign in to WorkLink" : "Create your WorkLink account"}</h2><p>{mode === "login" ? "Choose your role and continue." : "Enter your details to create a prototype account."}</p></div>
        <div className="login-mode-tabs">
          <button type="button" className={mode==="login"?"active":""} onClick={()=>{setMode("login");setError("");setSuccess("")}}>Sign In</button>
          <button type="button" className={mode==="register"?"active":""} onClick={()=>{setMode("register");setError("");setSuccess("")}}>Registration</button>
        </div>
        <div className="login-role-tabs">{[[ROLES.ADMIN,"Admin","Platform"],[ROLES.MANAGER,"Manager","Hire workers"],[ROLES.WORKER,"Worker","Find work"]].map(([key,label,desc])=>
          <button type="button" key={key} className={role===key?"login-role active":"login-role"} onClick={()=>setRole(key)}><strong>{label}</strong><small>{desc}</small></button>)}</div>
        <form className="login-form enlarged-login-form" onSubmit={submit}>
          {mode==="register" && <><label className="field"><span>Full name</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name" required/></label>
          <label className="field"><span>Mobile number</span><input type="tel" value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Enter mobile number" required/></label></>}
          {mode==="login" && role!==ROLES.ADMIN && <label className="field"><span>Name <small>(optional)</small></span><input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name"/></label>}
          <label className="field"><span>Email address</span><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label>
          <label className="field"><span>Password</span><div className="password-field"><input type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" required/><button type="button" onClick={()=>setShowPassword(v=>!v)}>{showPassword?"Hide":"Show"}</button></div></label>
          {mode==="register" && role===ROLES.WORKER && <div className="profession-picker">
            <span className="profession-title">Work profession <small>Select one or more</small></span>
            <div className="profession-options">{professionOptions.map(p=><button type="button" key={p} className={professions.includes(p)?"profession-chip selected":"profession-chip"} onClick={()=>toggleProfession(p)}>{professions.includes(p)?"✓ ":"+ "}{p}</button>)}</div>
            <div className="custom-profession"><input value={customProfession} onChange={e=>setCustomProfession(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();addCustomProfession()}}} placeholder="Add any other profession..."/><button type="button" className="btn secondary" onClick={addCustomProfession}>Add</button></div>
            {professions.length>0 && <div className="selected-professions">{professions.map(p=><span key={p}>{p}</span>)}</div>}
          </div>}
          {success&&<div className="login-success">{success}</div>}
          {(error||authError)&&<div className="login-error">{error||authError}</div>}
          <button className="btn primary login-submit" disabled={loading}>{loading?"Please wait...":mode==="login"?`Continue as ${role.toLowerCase()} →`:"Create Account →"}</button>
        </form>
        <div className="prototype-note"><strong>Prototype mode</strong><span>No backend required. Accounts are stored locally in this browser.</span></div>
      </section>
    </div>
  </div>;
}

const managerNav = [
  [ROUTES.MANAGER_DASHBOARD, "Dashboard", "dashboard"],
  [ROUTES.MANAGER_JOBS, "Find Jobs", "jobs"],
  [ROUTES.MANAGER_WORKERS, "Workers", "workers"],
  [ROUTES.MANAGER_APPLICATIONS, "Applications", "applications"],
  [ROUTES.MANAGER_NOTIFICATIONS, "Notifications", "notifications"],
  [ROUTES.MANAGER_MESSAGES, "Messages", "messages"],
  [ROUTES.MANAGER_PROFILE, "My Profile", "profile"],
  [ROUTES.MANAGER_COMPANY, "Company", "company"],
  [ROUTES.MANAGER_SETTINGS, "Settings", "settings"]
];

const workerNav = [
  [ROUTES.WORKER_DASHBOARD, "Dashboard", "dashboard"],
  [ROUTES.WORKER_FIND_JOBS, "Find Jobs", "jobs"],
  [ROUTES.WORKER_APPLICATIONS, "My Applications", "applications"],
  [ROUTES.WORKER_UPCOMING, "Upcoming Work", "calendar"],
  [ROUTES.WORKER_NOTIFICATIONS, "Notifications", "notifications"],
  [ROUTES.WORKER_MESSAGES, "Messages", "messages"],
  [ROUTES.WORKER_PROFILE, "My Profile", "profile"],
  [ROUTES.WORKER_HISTORY, "Work History", "file"],
  [ROUTES.WORKER_SETTINGS, "Settings", "settings"]
];

const adminNav = [
  [ROUTES.ADMIN_DASHBOARD, "Overview", "dashboard"],
  [ROUTES.ADMIN_USERS, "Users", "users"],
  [ROUTES.ADMIN_JOBS, "Jobs", "jobs"],
  [ROUTES.ADMIN_APPLICATIONS, "Applications", "applications"],
  [ROUTES.ADMIN_COMPLAINTS, "Complaints", "complaints"],
  [ROUTES.ADMIN_REPORTS, "Reports", "reports"],
  [ROUTES.ADMIN_SETTINGS, "Settings", "settings"]
];

function AppLayout({ nav, title, subtitle, roleLabel, accent = "blue", children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const isActive = (path) => location.pathname === path ||
    (path !== "/" && location.pathname.startsWith(`${path}/`));

  const logoutAndGo = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className={`app-shell ${accent === "orange" ? "admin-shell" : ""}`}>
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">W</div>
          <div><strong>WorkLink</strong><small>{subtitle}</small></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}><Icon name="close"/></button>
        </div>
        <div className={`role-badge ${accent}`}>{roleLabel}</div>
        <nav>
          <p className="nav-label">{accent === "orange" ? "ADMINISTRATION" : "MAIN"}</p>
          {nav.map(([path, label, icon]) => (
            <NavLink key={path} to={path} onClick={() => setMobileOpen(false)}
              className={() => `nav-item ${isActive(path) ? "active" : ""}`}>
              <Icon name={icon}/><span>{label}</span>
              {label === "Notifications" && <b className="nav-badge">3</b>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item" onClick={logoutAndGo}><Icon name="logout"/><span>Log out</span></button>
          <div className="mini-user">
            <div className="avatar">{user?.avatar || "WL"}</div>
            <div><strong>{user?.name || "WorkLink User"}</strong><small>{roleLabel}</small></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(true)}><Icon name="menu"/></button>
          <div className="mobile-brand"><span className="brand-mark">W</span> WorkLink</div>
          <div className="global-search">
            <Icon name="search"/>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search jobs, workers, skills..." />
          </div>
          <div className="top-actions">
            <button className="circle-btn" onClick={() => navigate(accent === "orange" ? ROUTES.ADMIN_SETTINGS : (roleLabel === "Worker" ? ROUTES.WORKER_NOTIFICATIONS : ROUTES.MANAGER_NOTIFICATIONS))}>
              <Icon name="bell"/><i>3</i>
            </button>
            <div className="top-avatar">{user?.avatar || "WL"}</div>
          </div>
        </header>
        <div className="content">
          {children}
        </div>
      </main>
    </div>
  );
}

function ManagerLayout() {
  return (
    <AppLayout nav={managerNav} subtitle="Workforce Marketplace" roleLabel="Manager" accent="blue">
      <Routes>
        <Route path="*" element={<ManagerRoutes />} />
      </Routes>
    </AppLayout>
  );
}

function WorkerLayout() {
  return (
    <AppLayout nav={workerNav} subtitle="Workforce Marketplace" roleLabel="Worker" accent="blue">
      <Routes>
        <Route path="*" element={<WorkerRoutes />} />
      </Routes>
    </AppLayout>
  );
}

function AdminLayout() {
  return (
    <AppLayout nav={adminNav} subtitle="Admin Console" roleLabel="System Admin" accent="orange">
      <Routes>
        <Route path="*" element={<AdminRoutes />} />
      </Routes>
    </AppLayout>
  );
}

// ManagerRoutes owns the /manager/* child routes. Do not add a /manager -> /manager redirect here.
function ManagerRoutes() {
  return <Routes>
    <Route index element={<ManagerDashboard />} />
    <Route path="jobs" element={<ManagerJobs />} />
    <Route path="jobs/new" element={<PostJobPage />} />
    <Route path="workers" element={<ManagerWorkers />} />
    <Route path="applications" element={<ManagerApplications />} />
    <Route path="emergency" element={<EmergencyHiringPage />} />
    <Route path="notifications" element={<NotificationsPage />} />
    <Route path="messages" element={<MessagesPage />} />
    <Route path="profile" element={<ProfilePage />} />
    <Route path="company" element={<CompanyPage />} />
    <Route path="settings" element={<SettingsPage />} />
    <Route path="*" element={<Navigate to="/manager" replace />} />
  </Routes>;
}

function WorkerRoutes() {
  return <Routes>
    <Route index element={<WorkerDashboard />} />
    <Route path="jobs" element={<WorkerJobs />} />
    <Route path="applications" element={<WorkerApplications />} />
    <Route path="upcoming" element={<UpcomingWork />} />
    <Route path="notifications" element={<NotificationsPage />} />
    <Route path="messages" element={<MessagesPage />} />
    <Route path="profile" element={<ProfilePage />} />
    <Route path="history" element={<WorkHistory />} />
    <Route path="settings" element={<SettingsPage />} />
    <Route path="*" element={<Navigate to="/worker" replace />} />
  </Routes>;
}

function AdminRoutes() {
  return <Routes>
    <Route index element={<AdminDashboard />} />
    <Route path="users" element={<AdminUsers />} />
    <Route path="jobs" element={<AdminJobs />} />
    <Route path="applications" element={<AdminApplications />} />
    <Route path="complaints" element={<AdminComplaints />} />
    <Route path="reports" element={<AdminReports />} />
    <Route path="settings" element={<SettingsPage admin />} />
    <Route path="*" element={<Navigate to="/admin" replace />} />
  </Routes>;
}

function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-header">
    <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
    {action}
  </div>;
}

function StatCard({ icon, label, value, note, tone = "blue" }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon name={icon}/></div>
    <div><span>{label}</span><strong>{value}</strong><small>{note}</small></div>
  </div>;
}

function Panel({ title, description, action, children, className = "" }) {
  return <section className={`panel ${className}`}><div className="panel-head"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>{children}</section>;
}

function ManagerDashboard() {
  const navigate = useNavigate();
  const { user: managerUser } = useAuth();
  const [jobs, setJobs] = useState([]);
  useEffect(() => { jobService.getAll().then(setJobs); }, []);
  return <div>
    <PageHeader eyebrow="MANAGER DASHBOARD" title={`Good evening, ${managerUser?.name || "Manager"} 👋`}
      description="Here’s what’s happening with your workforce today."
      action={<div className="header-actions"><button className="btn secondary" onClick={() => navigate("/manager/emergency")}><Icon name="emergency"/> Emergency Hire</button><button className="btn primary" onClick={() => navigate("/manager/jobs/new")}><Icon name="plus"/> Post a Job</button></div>} />
    <div className="stats-grid">
      <StatCard icon="jobs" label="Active Jobs" value={jobs.filter(j => j.status === "Open").length || 4} note="+2 this week" tone="blue"/>
      <StatCard icon="workers" label="Workers Hired" value="32" note="+8 this month" tone="green"/>
      <StatCard icon="applications" label="Applications" value="74" note="18 new today" tone="purple"/>
      <StatCard icon="alert" label="Need Confirmation" value="2" note="Within 1 hour" tone="orange"/>
    </div>
    <div className="dashboard-grid">
      <Panel title="Active Jobs" description="Monitor your current requirements" action={<button className="link-btn" onClick={() => navigate("/manager/jobs")}>View all →</button>}>
        <div className="job-list">{jobs.slice(0, 4).map(job => <JobRow key={job.id} job={job} onClick={() => navigate("/manager/jobs")} />)}</div>
      </Panel>
      <Panel title="Application Pipeline" description="Review and select workers" action={<button className="link-btn" onClick={() => navigate("/manager/applications")}>Manage →</button>}>
        <div className="pipeline"><div><strong>24</strong><span>New</span></div><div><strong>18</strong><span>Reviewing</span></div><div><strong>12</strong><span>Selected</span></div></div>
        <Progress label="Selection progress" value="12 / 20" percent={60}/>
      </Panel>
    </div>
    <Panel title="Confirmation Check" description="Selected workers must confirm before work begins." className="confirmation-panel">
      <div className="confirmation-card"><div className="alert-icon"><Icon name="clock"/></div><div><strong>2 workers need confirmation</strong><p>Electrician Required starts tomorrow at 9:00 AM. Confirmation check is due at 8:00 AM.</p></div><button className="btn secondary" onClick={() => navigate("/manager/applications")}>Review Workers</button></div>
    </Panel>
    <section className="panel emergency-banner"><div className="emergency-symbol"><Icon name="emergency"/></div><div><strong>Emergency hiring is ready</strong><p>If selected workers do not confirm, notify nearby available workers with an incentive.</p></div><button className="btn dark" onClick={() => navigate("/manager/emergency")}>Start Emergency Hiring</button></section>
  </div>;
}

function WorkerDashboard() {
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [jobs, setJobs] = useState([]);
  useEffect(() => { jobService.getAll().then(setJobs); }, []);
  const recommended = jobs.filter(j => j.profession === "Electrician").slice(0, 3);
  return <div>
    <PageHeader eyebrow="WORKER DASHBOARD" title={`Welcome back, ${currentUser?.name || "Worker"} 👋`} description="Find work that matches your skills, location and availability." action={<button className="btn primary" onClick={() => navigate("/worker/jobs")}><Icon name="search"/> Find Jobs</button>} />
    <div className="stats-grid"><StatCard icon="jobs" label="Available Jobs" value="18" note="Near Bhimavaram" tone="blue"/><StatCard icon="check" label="Completed Tasks" value="86" note="+6 this month" tone="green"/><StatCard icon="star" label="Your Rating" value="4.9" note="Excellent" tone="orange"/><StatCard icon="calendar" label="Upcoming Work" value="2" note="Next: Tomorrow" tone="purple"/></div>
    <Panel title="Recommended Jobs" description="Matched using your skills, location and availability" action={<button className="link-btn" onClick={() => navigate("/worker/jobs")}>See all →</button>}>
      <div className="recommend-grid">{recommended.map(job => <MiniJob key={job.id} job={job} />)}</div>
    </Panel>
    <Panel title="Upcoming Work" description="Keep your commitments and maintain your reputation." className="mt-panel">
      <div className="upcoming"><div className="date-box"><b>25</b><span>AUG</span></div><div><strong>Electrician Required</strong><p>Ravi Events · Bhimavaram · 9:00 AM – 5:00 PM</p></div><span className="pill green">Confirmed</span></div>
    </Panel>
  </div>;
}

function JobRow({ job, onClick }) {
  return <button className="job-row" onClick={onClick}><div className="job-avatar">{job.title.slice(0,1)}</div><div className="job-info"><strong>{job.title}</strong><span>{job.company} · {job.location}</span></div><div className="job-detail"><b>₹{job.pay}/day</b><span>{job.required} workers</span></div><span className={job.urgent ? "pill red" : "pill green"}>{job.status}</span><Icon name="arrow"/></button>;
}

function MiniJob({ job, onApply }) {
  return <div className="mini-job"><div className="job-top"><span className={job.urgent ? "pill red" : "pill blue"}>{job.urgent ? "Emergency" : "Match"}</span><span>♡</span></div><h3>{job.title}</h3><p>{job.company}</p><div className="mini-meta"><span><Icon name="location" size={12}/> {job.location}</span><b>₹{job.pay}/day</b></div><button className="btn secondary full" onClick={onApply}>View Job</button></div>;
}

function JobCard({ job, worker = false, onApply, onApplicants }) {
  return <div className="job-card"><div className="job-card-head"><div className="job-avatar large">{job.title[0]}</div><div><span className={job.urgent ? "pill red" : "pill blue"}>{job.type}</span><h2>{job.title}</h2><p>{job.company}</p></div><button className="heart" aria-label="Save job">♡</button></div>
    <div className="job-card-meta"><span><Icon name="location"/> {job.location}</span><span><Icon name="calendar"/> {job.date}</span><span><Icon name="clock"/> {job.startTime} – {job.endTime}</span></div>
    <div className="skill-tags">{job.skills.map(s => <span key={s}>{s}</span>)}</div>
    <p className="job-description">{job.description}</p>
    <div className="job-card-foot"><div><b>₹{job.pay}</b><span>/day</span><small> · {job.required} workers needed</small></div>{worker ? <button className="btn primary" onClick={onApply}>Apply Now</button> : <button className="btn secondary" onClick={onApplicants}>View Applicants ({job.applicants})</button>}</div>
  </div>;
}

function ManagerJobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  useEffect(() => { jobService.getAll().then(setJobs); }, []);
  const shown = jobs.filter(j => (filter === "All" || (filter === "Emergency" ? j.urgent : j.type === filter)) && `${j.title} ${j.company} ${j.location}`.toLowerCase().includes(search.toLowerCase()));
  return <div><PageHeader eyebrow="JOB MARKETPLACE" title="Manage Jobs" description="Post requirements and monitor your workforce." action={<div className="header-actions"><button className="btn secondary" onClick={() => navigate("/manager/emergency")}>Emergency Hire</button><button className="btn primary" onClick={() => navigate("/manager/jobs/new")}><Icon name="plus"/> Post a Job</button></div>}/>
    <div className="toolbar"><div className="search-box"><Icon name="search"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search jobs, companies or locations..."/></div><div className="filter-tabs">{["All","Daily","Emergency"].map(x=><button key={x} className={filter===x?"selected":""} onClick={()=>setFilter(x)}>{x}</button>)}</div></div>
    <div className="job-cards">{shown.map(job=><JobCard key={job.id} job={job} onApplicants={()=>navigate("/manager/applications")}/>)}</div>
  </div>;
}

function WorkerJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [profession, setProfession] = useState("All");
  const [message, setMessage] = useState("");
  useEffect(() => { jobService.getAll().then(setJobs); }, []);
  const professions = ["All", ...new Set(jobs.map(j => j.profession).filter(Boolean))];
  const shown = jobs.filter(j => (profession==="All" || j.profession===profession) && `${j.title} ${j.company} ${j.location} ${j.skills.join(" ")}`.toLowerCase().includes(search.toLowerCase()));
  const apply = async (job) => { await applicationService.apply(job.id, 1); setMessage(`Application submitted for ${job.title}.`); setTimeout(()=>setMessage(""),2500); };
  return <div><PageHeader eyebrow="JOB MARKETPLACE" title="Find Your Next Job" description="Discover opportunities matched to your profile."/>
    {message && <div className="success-banner"><Icon name="check"/> {message}</div>}
    <div className="advanced-filter"><div className="search-box"><Icon name="search"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search jobs, skills, companies..."/></div><select value={profession} onChange={e=>setProfession(e.target.value)}>{professions.map(p=><option key={p}>{p}</option>)}</select><button className="filter-btn"><Icon name="filter"/> More Filters</button></div>
    <div className="job-cards">{shown.map(job=><JobCard key={job.id} job={job} worker onApply={()=>apply(job)}/>)}</div>
  </div>;
}

function PostJobPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({title:"",profession:"Electrician",company:"Ravi Events",location:"Bhimavaram",pay:"1000",date:"Aug 28, 2026",startTime:"9:00 AM",endTime:"5:00 PM",required:"5",skills:"Wiring, Maintenance",description:""});
  const update = (k,v) => setForm(f=>({...f,[k]:v}));
  const submit = async e => { e.preventDefault(); await jobService.create({...form,pay:Number(form.pay),required:Number(form.required),skills:form.skills.split(",").map(s=>s.trim()).filter(Boolean),type:"Daily"}); navigate("/manager/jobs"); };
  return <div><PageHeader eyebrow="JOB CREATION" title="Post a New Job" description="Publish a clear requirement so suitable workers can find it."/>
    <form className="panel form-panel job-form" onSubmit={submit}><div className="form-grid">
      <Field label="Job Title" value={form.title} onChange={v=>update("title",v)} placeholder="Electrician Required" required/>
      <Field label="Profession" value={form.profession} onChange={v=>update("profession",v)}/>
      <Field label="Company" value={form.company} onChange={v=>update("company",v)}/>
      <Field label="Location" value={form.location} onChange={v=>update("location",v)}/>
      <Field label="Daily Pay (₹)" type="number" value={form.pay} onChange={v=>update("pay",v)}/>
      <Field label="Workers Required" type="number" value={form.required} onChange={v=>update("required",v)}/>
      <Field label="Work Date" value={form.date} onChange={v=>update("date",v)}/>
      <Field label="Start Time" value={form.startTime} onChange={v=>update("startTime",v)}/>
      <Field label="End Time" value={form.endTime} onChange={v=>update("endTime",v)}/>
      <Field label="Skills (comma separated)" value={form.skills} onChange={v=>update("skills",v)}/>
    </div><label className="field full-field"><span>Job Description</span><textarea value={form.description} onChange={e=>update("description",e.target.value)} placeholder="Describe the work, required experience and expectations." required/></label>
      <div className="guideline-box"><Icon name="clock"/><div><strong>12-hour notification guideline</strong><p>Ideally publish the job at least 12 hours before the work begins. This is a guideline, not a restriction.</p></div></div>
      <div className="modal-actions"><button type="button" className="btn secondary" onClick={()=>navigate("/manager/jobs")}>Cancel</button><button className="btn primary"><Icon name="check"/> Publish Job</button></div>
    </form>
  </div>;
}

function ManagerWorkers() {
  const [workers, setWorkers] = useState([]);
  const [sort, setSort] = useState("rating");
  const [search, setSearch] = useState("");
  useEffect(()=>{workerService.getAll().then(setWorkers)},[]);
  const sorted = useMemo(()=>workers.filter(w=>`${w.name} ${w.profession} ${w.skills.join(" ")}`.toLowerCase().includes(search.toLowerCase())).sort((a,b)=>sort==="rating"?b.rating-a.rating:sort==="distance"?a.distance-b.distance:b.tasks-a.tasks),[workers,sort,search]);
  return <div><PageHeader eyebrow="WORKER DIRECTORY" title="Find Reliable Workers" description="Compare rating, completed tasks, availability and proximity."/>
    <div className="worker-summary"><div><strong>1,248</strong><span>workers in your area</span></div><div><strong>4.7★</strong><span>average rating</span></div><div><strong>86%</strong><span>available today</span></div></div>
    <div className="toolbar"><div className="search-box"><Icon name="search"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search profession or skill..."/></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="rating">Sort: Rating</option><option value="distance">Sort: Distance</option><option value="tasks">Sort: Experience</option></select></div>
    <div className="worker-table"><div className="table-head"><span>WORKER</span><span>PROFESSION</span><span>REPUTATION</span><span>PROXIMITY</span><span>STATUS</span><span></span></div>
      {sorted.map(w=><div className="table-row" key={w.id}><div className="worker-name"><div className="avatar">{w.avatar}</div><div><strong>{w.name}</strong><small>{w.tasks} completed tasks</small></div></div><div>{w.profession}<small>{w.skills.join(" · ")}</small></div><div><b>★ {w.rating}</b><small>{w.attendance}% attendance</small></div><div>{w.distance} km<small>From job</small></div><div><span className={w.availability==="Available"?"pill green":"pill gray"}>{w.availability}</span></div><button className="icon-btn"><Eye size={14}/></button></div>)}
    </div></div>;
}

function ManagerApplications() {
  const [apps,setApps]=useState([]);
  const [message,setMessage]=useState("");
  useEffect(()=>{applicationService.getAll().then(setApps)},[]);
  const select = async id => { await applicationService.updateStatus(id,"Selected"); setApps(a=>a.map(x=>x.id===id?{...x,status:"Selected"}:x)); setMessage("Worker selected. Confirmation request can now be sent."); setTimeout(()=>setMessage(""),2500); };
  return <div><PageHeader eyebrow="HIRING PIPELINE" title="Applications" description="Review candidates and select the right workers."/>
    {message && <div className="success-banner"><Icon name="check"/> {message}</div>}
    <div className="application-stats"><div><span>Total Applications</span><b>74</b></div><div><span>Under Review</span><b>{apps.filter(a=>a.status!=="Selected").length}</b></div><div><span>Selected</span><b>{apps.filter(a=>a.status==="Selected").length}</b></div><div><span>Awaiting Confirmation</span><b>2</b></div></div>
    <Panel title="Electrician Required" description="24 applicants · 10 workers required · Aug 25" action={<span className="pill blue">10 workers needed</span>}>
      <div className="application-list">{apps.map(a=><div className="application-row" key={a.id}><div className="avatar">{a.avatar}</div><div className="applicant"><strong>{a.worker}</strong><span>{a.job}</span></div><div><b>★ {a.rating}</b><small>{a.tasks} completed</small></div><div><b>{a.distance}</b><small>distance</small></div><div><small>Applied</small><span>{a.applied}</span></div><span className={a.status==="Selected"?"pill green":"pill orange"}>{a.status}</span>{a.status!=="Selected"&&<button className="btn primary small" onClick={()=>select(a.id)}>Select</button>}</div>)}</div>
    </Panel>
  </div>;
}

function EmergencyHiringPage() {
  const [sent,setSent]=useState(false);
  const [workers,setWorkers]=useState([]);
  useEffect(()=>{workerService.getNearby(7).then(setWorkers)},[]);
  if(sent) return <div><PageHeader eyebrow="EMERGENCY HIRING" title="Notifications Sent" description="Available workers have been notified about the urgent opportunity."/><section className="panel success-state"><div className="success-circle"><Icon name="check" size={28}/></div><h2>Emergency request is live</h2><p>{workers.length} nearby available workers were notified.</p><button className="btn primary" onClick={()=>setSent(false)}>Back to Emergency Hiring</button></section></div>;
  return <div><PageHeader eyebrow="EMERGENCY HIRING" title="Replace Unconfirmed Workers" description="Fill last-minute shortages with available workers and an emergency incentive."/>
    <section className="panel emergency-detail"><div className="emergency-title"><span className="pill red">URGENT</span><h2>Electrician Required</h2><p>2 workers needed · Bhimavaram · Tomorrow · 9:00 AM – 5:00 PM</p></div>
      <div className="emergency-pay"><div><small>Normal payment</small><b>₹1,000/day</b></div><div className="arrow-plus">+</div><div><small>Emergency incentive</small><b>₹200/day</b></div><div className="total"><small>Emergency offer</small><b>₹1,200/day</b></div></div>
      <div className="notice inline"><div className="notice-icon red"><Icon name="emergency"/></div><div><strong>{workers.length} nearby workers are available</strong><p>They match the required skills and are currently available.</p></div></div>
      <div className="emergency-workers">{workers.map(w=><div className="emergency-worker" key={w.id}><div className="avatar">{w.avatar}</div><div><strong>{w.name}</strong><span>{w.profession} · ★ {w.rating} · {w.distance} km</span></div><span className="pill green">Available</span></div>)}</div>
      <button className="btn danger emergency-cta" onClick={()=>setSent(true)}><Icon name="bell"/> Notify Available Workers</button>
    </section>
  </div>;
}

function NotificationsPage() {
  const [items,setItems]=useState([]);
  useEffect(()=>{notificationService.getAll().then(setItems)},[]);
  return <div><PageHeader eyebrow="ACTIVITY CENTER" title="Notifications" description="Stay ahead of applications, confirmations and urgent hiring."/>
    <div className="notification-list">{items.map(n=><div className="notice" key={n.id}><div className={`notice-icon ${n.type==="emergency"?"red":n.type==="confirmation"?"green":n.type==="rating"?"orange":"blue"}`}><Icon name={n.type==="emergency"?"alert":n.type==="confirmation"?"check":n.type==="rating"?"star":"bell"}/></div><div><strong>{n.title}</strong><p>{n.text}</p><small>{n.time}</small></div><button className="link-btn">View →</button></div>)}</div>
  </div>;
}

function MessagesPage() {
  const [convos,setConvos]=useState([]);
  const [selected,setSelected]=useState(null);
  const [message,setMessage]=useState("");
  useEffect(()=>{messageService.getConversations().then(c=>{setConvos(c);setSelected(c[0]?.id)})},[]);
  const convo=convos.find(c=>c.id===selected);
  const send=async e=>{e.preventDefault();if(!message.trim()||!selected)return;await messageService.sendMessage(selected,message.trim());setConvos(await messageService.getConversations());setMessage("");};
  return <div><PageHeader eyebrow="COMMUNICATION" title="Messages" description="Coordinate with workers and managers before work begins."/>
    <div className="chat-layout"><aside className="chat-list"><div className="chat-search"><Icon name="search"/><input placeholder="Search conversations"/></div>{convos.map(c=><button className={`conversation ${selected===c.id?"active":""}`} key={c.id} onClick={()=>setSelected(c.id)}><div className="avatar">{c.participant?.avatar}</div><div><strong>{c.participant?.name}</strong><p>{c.lastMessage}</p></div><small>{c.time}</small></button>)}</aside>
      <section className="chat-window">{convo&&<><div className="chat-head"><div className="avatar">{convo.participant?.avatar}</div><div><strong>{convo.participant?.name}</strong><span>{convo.participant?.profession} · <em>{convo.participant?.online ? "Online" : "Offline"}</em></span></div></div><div className="messages">{convo.messages.map(m=><div key={m.id} className={`bubble ${m.sender==="me"?"mine":"theirs"}`}>{m.text}<small>{m.time}</small></div>)}</div><form className="message-box" onSubmit={send}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Type a message..."/><button className="btn primary"><Icon name="send"/> Send</button></form></>}</section>
    </div>
  </div>;
}

function ProfilePage() {
  const { user } = useAuth();
  const [saved,setSaved]=useState(false);
  const worker=user?.role===ROLES.WORKER;
  return <div><PageHeader eyebrow="ACCOUNT" title={worker?"Worker Profile":"Manager Profile"} description="Keep your profile accurate so WorkLink can match the right opportunities." action={<button className="btn primary" onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2000)}}>Save Changes</button>}/>
    {saved&&<div className="success-banner"><Icon name="check"/> Profile saved.</div>}
    <div className="profile-grid"><section className="panel profile-card"><div className="profile-cover"></div><div className="profile-main"><div className="profile-avatar">{user?.avatar}</div><h2>{user?.name}</h2><p>{user?.profession}</p><div className="rating">★ {worker?"4.9":"4.8"} <span>· {worker?"86 completed tasks":"28 jobs posted"}</span></div></div></section>
      <section className="panel form-panel"><h2>Personal Information</h2><div className="form-grid"><Field label="Full Name" value={user?.name||""}/><Field label="Email" value={user?.email||""}/><Field label="Phone" value="+91 98765 43210"/><Field label="Location" value={worker?"Bhimavaram, Andhra Pradesh":"Bhimavaram, Andhra Pradesh"}/><Field label="Profession" value={user?.profession||""}/><Field label="Experience" value={worker?"5 years":"6 years"}/></div><label className="field full-field"><span>Skills</span><input defaultValue={worker?"Wiring, Maintenance, Event Electrical":"Event Management, Hiring, Operations"}/></label></section>
    </div></div>;
}

function CompanyPage() {
  const [saved,setSaved]=useState(false);
  return <div><PageHeader eyebrow="ORGANIZATION" title="Company Profile" description="Build trust by showing workers who they are working with." action={<button className="btn primary" onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2000)}}>Save Profile</button>}/>{saved&&<div className="success-banner"><Icon name="check"/> Company profile saved.</div>}<section className="panel company-form"><div className="company-logo">RE</div><div><div className="form-grid"><Field label="Company Name" value="Ravi Events & Management"/><Field label="Industry" value="Events & Hospitality"/><Field label="Location" value="Bhimavaram, Andhra Pradesh"/><Field label="Company Size" value="11–50 employees"/><Field label="Contact Email" value="contact@ravievents.demo"/><Field label="Phone" value="+91 98765 11111"/></div><label className="field full-field"><span>Description</span><textarea defaultValue="Event management company hiring reliable skilled workers for events, maintenance and venue operations."/></label></div></section><div className="company-metrics"><div><b>28</b><span>Jobs posted</span></div><div><b>312</b><span>Workers hired</span></div><div><b>4.8★</b><span>Company rating</span></div><div><b>96%</b><span>Completion rate</span></div></div></div>;
}

function SettingsPage({admin=false}) {
  const [saved,setSaved]=useState(false);
  return <div><PageHeader eyebrow={admin?"SYSTEM CONFIGURATION":"PREFERENCES"} title="Settings" description={admin?"Configure WorkLink operational rules.":"Manage your account and notification preferences."} action={<button className="btn primary" onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2000)}}>Save Settings</button>}/>{saved&&<div className="success-banner"><Icon name="check"/> Settings saved.</div>}<section className="panel form-panel"><h2>{admin?"WorkLink Rules":"Account Preferences"}</h2><div className="form-grid"><Field label={admin?"Notification lead time":"Display name"} value={admin?"12 hours":"WorkLink User"}/><Field label={admin?"Confirmation check":"Email"} value={admin?"1 hour":"hello@worklink.demo"}/><Field label={admin?"Emergency incentive":"Language"} value={admin?"₹200/day":"English"}/><Field label={admin?"Worker search radius":"Timezone"} value={admin?"10 km":"Asia/Kolkata"}/></div><div className="setting-toggles"><label><input type="checkbox" defaultChecked/> Enable notifications</label><label><input type="checkbox" defaultChecked/> Require worker confirmation</label><label><input type="checkbox" defaultChecked/> Enable ratings and remarks</label><label><input type="checkbox"/> Auto-flag high complaint accounts</label></div></section></div>;
}

function WorkerApplications() {
  const [apps,setApps]=useState([]);
  useEffect(()=>{applicationService.getAll().then(a=>setApps(a.filter(x=>x.workerId===1 || x.worker==="Arjun Kumar")))},[]);
  return <div><PageHeader eyebrow="MY WORK" title="My Applications" description="Track jobs you have applied for."/><div className="worker-application-grid">{apps.map(a=><div className="panel" key={a.id}><div className="job-top"><span className={a.status==="Selected"?"pill green":"pill orange"}>{a.status}</span><span>#{a.id}</span></div><h2 className="card-heading">{a.job}</h2><p className="muted">Applied {a.applied}</p><div className="application-meta"><span>★ {a.rating}</span><span>{a.distance}</span><span>{a.tasks} tasks</span></div></div>)}</div></div>;
}

function UpcomingWork() {
  const [confirmed,setConfirmed]=useState(false);
  return <div><PageHeader eyebrow="SCHEDULE" title="Upcoming Work" description="Confirm attendance and keep your commitments."/>
    <section className="panel confirmation-screen"><span className="pill blue">Tomorrow</span><h2>Electrician Required</h2><p>Ravi Events · Bhimavaram</p><div className="confirm-details"><div><small>TIME</small><b>9:00 AM – 5:00 PM</b></div><div><small>PAY</small><b>₹1,000/day</b></div><div><small>STATUS</small><b>{confirmed?"Confirmed":"Awaiting confirmation"}</b></div></div>{!confirmed?<div className="confirm-actions"><button className="btn primary" onClick={()=>setConfirmed(true)}><Icon name="check"/> Yes, I’ll Attend</button><button className="btn secondary">I Can’t Attend</button></div>:<div className="success-banner"><Icon name="check"/> Attendance confirmed. Please reach the venue by 8:45 AM.</div>}</section>
  </div>;
}

function WorkHistory() {
  const rows=[["Electrician Required","Ravi Events","Aug 20, 2026","₹1,000","5.0"],["Maintenance Electrical","BuildPro Works","Aug 17, 2026","₹1,100","4.8"],["Event Lighting","GreenLeaf Events","Aug 10, 2026","₹900","4.9"],["Venue Wiring","Ravi Events","Aug 03, 2026","₹1,000","5.0"]];
  return <div><PageHeader eyebrow="REPUTATION" title="Work History" description="Completed jobs contribute to your professional reputation."/><div className="worker-history"><div className="history-summary"><StatCard icon="check" label="Completed Tasks" value="86" note="+6 this month" tone="green"/><StatCard icon="star" label="Average Rating" value="4.9" note="Excellent" tone="orange"/><StatCard icon="verify" label="Attendance" value="98%" note="Highly reliable" tone="blue"/></div><div className="worker-table"><div className="table-head"><span>JOB</span><span>COMPANY</span><span>DATE</span><span>PAY</span><span>RATING</span><span></span></div>{rows.map(r=><div className="table-row" key={r[0]+r[2]}><div><strong>{r[0]}</strong></div><div>{r[1]}</div><div>{r[2]}</div><div>{r[3]}</div><div>★ {r[4]}</div><span className="pill green">Completed</span></div>)}</div></div></div>;
}

function AdminDashboard() {
  const [stats,setStats]=useState(null);
  useEffect(()=>{adminService.getStats().then(setStats)},[]);
  const s=stats||{totalUsers:2486,activeJobs:186,completedJobs:4821,openComplaints:12};
  return <div><PageHeader eyebrow="ADMINISTRATION" title="Platform Overview" description="Monitor the WorkLink marketplace, users, jobs and reliability." action={<button className="btn primary"><Icon name="reports"/> View Reports</button>}/><div className="stats-grid"><StatCard icon="users" label="Total Users" value={s.totalUsers.toLocaleString()} note="+124 this month" tone="blue"/><StatCard icon="jobs" label="Active Jobs" value={s.activeJobs} note="+18 this week" tone="green"/><StatCard icon="check" label="Completed Jobs" value={s.completedJobs.toLocaleString()} note="+9.4% this month" tone="purple"/><StatCard icon="alert" label="Open Complaints" value={s.openComplaints} note="3 high priority" tone="orange"/></div>
    <div className="dashboard-grid"><Panel title="User Distribution" description="Registered users by role"><div className="admin-role-bars"><Progress label="Workers" value="1,842" percent={74}/><Progress label="Managers" value="592" percent={24}/><Progress label="Admins" value="52" percent={2}/></div></Panel><Panel title="Platform Health" description="Current marketplace indicators"><div className="health-grid"><div><b>96.8%</b><span>Job completion</span></div><div><b>91.4%</b><span>Confirmation rate</span></div><div><b>4.7★</b><span>Avg. rating</span></div><div><b>2.1%</b><span>Complaint rate</span></div></div></Panel></div>
    <Panel title="Reliability Focus" description="The metrics that make WorkLink different"><div className="reliability-grid"><div><Icon name="verify"/><strong>91.4%</strong><span>Confirmation rate</span></div><div><Icon name="alert"/><strong>3.2%</strong><span>No-show rate</span></div><div><Icon name="emergency"/><strong>87%</strong><span>Emergency fill rate</span></div><div><Icon name="star"/><strong>96.8%</strong><span>Completion rate</span></div></div></Panel>
  </div>;
}

function AdminUsers() {
  const [users,setUsers]=useState([]);
  useEffect(()=>{adminService.getUsers().then(setUsers)},[]);
  const toggle=async u=>{const next=u.status==="Active"?"Suspended":"Active";await adminService.updateUserStatus(u.id,next);setUsers(await adminService.getUsers())};
  return <div><PageHeader eyebrow="USER MANAGEMENT" title="Platform Users" description="Manage workers, managers and verification status." action={<button className="btn primary"><Icon name="plus"/> Add User</button>}/><div className="admin-filter-row"><div className="search-box"><Icon name="search"/><input placeholder="Search users..."/></div><button className="filter-btn">All Roles <Icon name="arrow" size={12}/></button></div><div className="worker-table"><div className="table-head"><span>USER</span><span>ROLE</span><span>PROFESSION / COMPANY</span><span>RATING</span><span>STATUS</span><span></span></div>{users.map(u=><div className="table-row" key={u.id}><div className="worker-name"><div className="avatar">{u.avatar || u.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div><div><strong>{u.name}</strong><small>WL-{u.id}</small></div></div><div><span className={`role-chip ${u.role.toLowerCase()}`}>{u.role}</span></div><div>{u.profession||u.company||"—"}</div><div>{u.rating?`★ ${u.rating}`:"—"}</div><div><span className={u.status==="Active"?"pill green":"pill orange"}>{u.status}</span></div><button className="icon-btn" onClick={()=>toggle(u)}><Icon name={u.status==="Active"?"block":"check"} size={14}/></button></div>)}</div></div>;
}

function AdminJobs() {
  const [jobs,setJobs]=useState([]);
  useEffect(()=>{jobService.getAll().then(setJobs)},[]);
  return <div><PageHeader eyebrow="JOB MODERATION" title="All Jobs" description="Monitor job postings across the WorkLink platform."/><div className="admin-filter-row"><div className="search-box"><Icon name="search"/><input placeholder="Search jobs, companies or IDs..."/></div><button className="filter-btn">Status</button><button className="filter-btn">Date</button></div><div className="worker-table"><div className="table-head"><span>JOB</span><span>COMPANY</span><span>REQUIRED</span><span>APPLICATIONS</span><span>STATUS</span><span></span></div>{jobs.map(j=><div className="table-row" key={j.id}><div><strong>{j.title}</strong><small>WL-{j.id}</small></div><div>{j.company}</div><div>{j.required} workers</div><div>{j.applicants}</div><div><span className={j.urgent?"pill red":"pill green"}>{j.status}</span></div><button className="icon-btn"><Icon name="eye" size={14}/></button></div>)}</div></div>;
}

function AdminApplications() {
  const [apps,setApps]=useState([]);
  useEffect(()=>{applicationService.getAll().then(setApps)},[]);
  return <div><PageHeader eyebrow="APPLICATION MONITORING" title="All Applications" description="Platform-wide application activity."/><div className="application-stats"><div><span>Total Applications</span><b>74</b></div><div><span>New</span><b>24</b></div><div><span>Selected</span><b>{apps.filter(a=>a.status==="Selected").length}</b></div><div><span>Confirmed</span><b>8</b></div></div><Panel title="Recent Applications" description="Latest worker applications across active jobs"><div className="application-list">{apps.map(a=><div className="application-row" key={a.id}><div className="avatar">{a.avatar}</div><div className="applicant"><strong>{a.worker}</strong><span>{a.job}</span></div><div><b>★ {a.rating}</b><small>{a.tasks} tasks</small></div><div>{a.distance}</div><div>{a.applied}</div><span className="pill blue">{a.status}</span><button className="icon-btn"><Icon name="eye" size={14}/></button></div>)}</div></Panel></div>;
}

function AdminComplaints() {
  const [complaints,setComplaints]=useState([]);
  useEffect(()=>{adminService.getComplaints().then(setComplaints)},[]);
  const resolve=async id=>{await adminService.updateComplaintStatus(id,"Resolved");setComplaints(await adminService.getComplaints())};
  return <div><PageHeader eyebrow="TRUST & SAFETY" title="Complaints" description="Review issues reported by workers and managers."/><div className="complaint-grid">{complaints.map(c=><div className="panel complaint-card" key={c.id}><div className="job-top"><span className={`pill ${c.priority==="High"?"red":"orange"}`}>{c.priority} priority</span><span>#{c.id}</span></div><h2>{c.title}</h2><p>{c.description}</p><div className="complaint-meta"><span>{c.category}</span><span>{c.date}</span><span className={c.status==="Resolved"?"pill green":"pill orange"}>{c.status}</span></div>{c.status!=="Resolved"&&<button className="btn primary" onClick={()=>resolve(c.id)}><Icon name="check"/> Mark Resolved</button>}</div>)}</div></div>;
}

function AdminReports() {
  return <div><PageHeader eyebrow="ANALYTICS" title="Platform Reports" description="Measure demand, workforce activity and reliability."/><div className="stats-grid"><StatCard icon="jobs" label="Jobs This Month" value="1,284" note="+12.6%" tone="blue"/><StatCard icon="workers" label="Workers Active" value="1,617" note="+8.2%" tone="green"/><StatCard icon="check" label="Completion Rate" value="96.8%" note="+1.4%" tone="purple"/><StatCard icon="star" label="Average Rating" value="4.7" note="Across all workers" tone="orange"/></div><div className="dashboard-grid"><Panel title="Job Demand" description="This month's category demand"><div className="admin-role-bars"><Progress label="Electrical" value="384 jobs" percent={82}/><Progress label="Construction" value="312 jobs" percent={66}/><Progress label="Events" value="268 jobs" percent={57}/><Progress label="Maintenance" value="191 jobs" percent={41}/></div></Panel><Panel title="Reliability Metrics" description="Signals related to the no-show problem"><div className="health-grid"><div><b>91.4%</b><span>Confirmation rate</span></div><div><b>3.2%</b><span>No-show rate</span></div><div><b>87%</b><span>Emergency fill rate</span></div><div><b>2.1%</b><span>Complaint rate</span></div></div></Panel></div></div>;
}

function Progress({label,value,percent}) {
  return <div className="admin-bar"><div><span>{label}</span><b>{value}</b></div><div className="progress"><i style={{width:`${percent}%`}}/></div></div>;
}

function Field({label,value,onChange,type="text",placeholder="",required=false}) {
  return <label className="field"><span>{label}</span><input type={type} value={value} placeholder={placeholder} required={required} readOnly={!onChange} onChange={e=>onChange?.(e.target.value)} /></label>;
}

createRoot(document.getElementById("root")).render(<App />);
