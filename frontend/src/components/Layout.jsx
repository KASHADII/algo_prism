import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useLocation } from "react-router-dom";

const Layout = ({ children }) => {
    const { logout, user } = useContext(AuthContext);
    const location = useLocation();

    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: "dashboard" },
        { name: "Problem Set", path: "/problems", icon: "code" },
        { name: "Roadmap", path: "/roadmap", icon: "map" },
        { name: "Spaced Repetition", path: "/review", icon: "update" },
    ];

    return (
        <div className="bg-background text-on-surface font-body selection:bg-secondary selection:text-on-secondary min-h-screen">
            {/* Top Navigation */}
            <header className="fixed top-0 w-full z-50 bg-[#091328]/80 backdrop-blur-xl border-b border-blue-500/10 shadow-[0_0_20px_rgba(133,173,255,0.1)] flex items-center justify-between px-6 h-16">
                <div className="flex items-center gap-8">
                    <Link to="/" className="text-xl font-black tracking-tighter text-blue-400 uppercase font-['Space_Grotesk']">ALGO_PRISM</Link>
                    <nav className="hidden md:flex items-center gap-6 font-['Space_Grotesk'] tracking-tight">
                        <Link className="text-slate-400 hover:text-blue-300 transition-colors" to="/problems">Practice</Link>
                        <Link className="text-slate-400 hover:text-blue-300 transition-colors" to="/roadmap">Roadmap</Link>
                        <a className="text-slate-400 hover:text-blue-300 transition-colors" href="#">Leaderboard</a>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative group cursor-pointer">
                        <span className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">search</span>
                    </div>
                    <Link to="/profile" className="relative group cursor-pointer block">
                        <span className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">settings</span>
                    </Link>
                    <Link to="/profile" className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center overflow-hidden hover:border-primary transition-colors">
                        <span className="material-symbols-outlined text-sm text-secondary">person</span>
                    </Link>
                </div>
            </header>

            {/* Side Navigation */}
            <aside className="h-screen w-64 fixed left-0 top-0 border-r border-blue-500/10 bg-[#060e20] flex flex-col pt-20 pb-6 z-40 hidden md:flex">
                <div className="px-6 mb-8">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-sm bg-surface-container-high border border-primary/20 flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>deployed_code</span>
                        </div>
                        <div className="truncate">
                            <h3 className="text-sm font-headline font-bold text-on-surface truncate">{user?.name}</h3>
                            <p className="text-[10px] font-label tracking-widest text-secondary truncate">{user?.email}</p>
                        </div>
                    </div>
                    <button className="w-full py-2 bg-gradient-to-br from-primary to-primary-dim text-on-primary font-label text-[10px] tracking-widest uppercase font-bold rounded-sm active:scale-95 transition-all">
                        New Session
                    </button>
                </div>

                <nav className="flex-1 space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-6 py-3 font-label text-xs tracking-widest uppercase group transition-colors ${isActive ? 'text-secondary bg-secondary/5 border-r-2 border-secondary' : 'text-slate-500 hover:text-slate-200'}`}
                            >
                                <span className={`material-symbols-outlined text-sm ${!isActive && 'group-hover:translate-x-1 transition-transform'}`}>{item.icon}</span>
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto px-6 space-y-2">
                    <button onClick={logout} className="w-full flex items-center gap-3 text-error hover:text-error-dim font-label text-xs tracking-widest uppercase transition-colors">
                        <span className="material-symbols-outlined text-sm">logout</span>
                        <span>Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="md:ml-64 pt-24 px-6 pb-12 min-h-screen flex flex-col">
                <div className="max-w-7xl mx-auto w-full flex-1">
                    {children}
                </div>
                {/* Global Footer / Secondary Stats */}
                <footer className="max-w-7xl mx-auto w-full mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-outline-variant/10">
                    <div>
                        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Rank Progress</p>
                        <p className="text-xl font-headline font-bold">Top 4.2%</p>
                    </div>
                    <div>
                        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Weekly Solved</p>
                        <p className="text-xl font-headline font-bold">28 Problems</p>
                    </div>
                    <div>
                        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Time Investment</p>
                        <p className="text-xl font-headline font-bold">14.5 Hours</p>
                    </div>
                    <div>
                        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Next Milestone</p>
                        <p className="text-xl font-headline font-bold text-secondary">Diamond</p>
                    </div>
                </footer>
            </main>

            {/* Bottom Nav for Mobile */}
            <nav className="md:hidden fixed bottom-0 w-full bg-[#091328]/95 backdrop-blur-xl border-t border-blue-500/10 px-6 py-4 flex items-center justify-around z-50">
                {navItems.map(item => (
                    <Link key={item.path} to={item.path}>
                        <span className={`material-symbols-outlined ${location.pathname === item.path ? 'text-secondary' : 'text-on-surface-variant'}`} style={location.pathname === item.path ? {fontVariationSettings: "'FILL' 1"} : {}}>
                            {item.icon}
                        </span>
                    </Link>
                ))}
            </nav>
        </div>
    );
};

export default Layout;
