import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get("http://localhost:5000/api/analytics", config);
                setAnalytics(data);
            } catch (error) {
                console.error("Failed to fetch analytics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [user.token]);

    if (loading) return <div className="flex items-center justify-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
    if (!analytics) return <div className="text-error font-body">Failed to load data</div>;

    // Calculate percentage for donut chart
    const solved = analytics.solvedProblems || 0;
    const total = Math.max(analytics.totalProblems || 1, 1);
    const solvePercent = Math.min(100, Math.round((solved / total) * 100));
    const dashOffset = 251.2 - (251.2 * solvePercent) / 100;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Section */}
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <p className="font-label text-secondary tracking-[0.3em] uppercase mb-2">Overview</p>
                    <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tighter text-on-surface">DASHBOARD</h1>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-surface-container-high rounded-sm flex items-center gap-3 border-t border-outline-variant/30">
                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                        <span className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">System Status: Online</span>
                    </div>
                </div>
            </header>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Problems Solved (Large) */}
                <section className="md:col-span-8 bg-surface-container-high rounded-lg p-8 relative overflow-hidden group border-t border-outline-variant/30">
                    <div className="absolute -right-12 -top-12 w-48 h-48 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                            <path d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,77.4,-44.7C85.7,-31.3,91,-15.7,90.2,-0.5C89.3,14.7,82.4,29.3,73.4,42.1C64.4,54.8,53.3,65.7,40.1,72.9C26.9,80.1,13.5,83.6,-0.4,84.3C-14.3,85,-28.5,82.9,-41.4,75.6C-54.2,68.2,-65.7,55.6,-73.9,41.4C-82.2,27.2,-87.3,13.6,-86.6,0.4C-85.9,-12.8,-79.4,-25.6,-70.7,-37.2C-62,-48.8,-51.1,-59.2,-38.5,-66.9C-25.9,-74.6,-13,-79.6,0.9,-81.1C14.7,-82.6,29.5,-80.6,44.7,-76.4Z" fill="#85adff" transform="translate(100 100)"></path>
                        </svg>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="relative w-48 h-48">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                <circle className="text-surface-variant stroke-current" cx="50" cy="50" fill="transparent" r="40" strokeWidth="8"></circle>
                                <circle className="text-secondary stroke-current transition-all duration-1000 ease-out" cx="50" cy="50" fill="transparent" r="40" strokeLinecap="butt" strokeWidth="8" style={{ strokeDasharray: 251.2, strokeDashoffset: dashOffset, transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}></circle>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-headline font-bold">{solved}</span>
                                <span className="font-label text-[10px] text-on-surface-variant uppercase">Total Solved</span>
                            </div>
                        </div>
                        <div className="flex-1 grid grid-cols-2 gap-6 w-full">
                            {analytics.topicDistribution && analytics.topicDistribution.length > 0 ? (
                                analytics.topicDistribution.slice(0,4).map((topic, i) => {
                                    const colors = ['bg-secondary', 'bg-primary', 'bg-tertiary', 'bg-outline-variant'];
                                    const textColors = ['text-secondary', 'text-primary', 'text-tertiary', 'text-outline-variant'];
                                    const colorCls = colors[i % colors.length];
                                    const textCls = textColors[i % textColors.length];
                                    return (
                                        <div key={topic._id} className="space-y-1">
                                            <p className="font-label text-[10px] text-on-surface-variant tracking-widest uppercase truncate">{topic._id}</p>
                                            <div className="h-1 bg-surface-variant rounded-full overflow-hidden">
                                                <div className={`h-full ${colorCls}`} style={{ width: `${Math.min(100, topic.count * 10)}%` }}></div>
                                            </div>
                                            <p className={`text-xs font-mono ${textCls}`}>{topic.count} Problems</p>
                                        </div>
                                    )
                                })
                            ) : (
                                <div className="text-sm font-body text-outline col-span-2">No topic data available</div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Current Streak (Small) */}
                <section className="md:col-span-4 bg-surface-container-high rounded-lg p-8 flex flex-col justify-between border-l-4 border-secondary/40 border-t border-t-outline-variant/30">
                    <div className="flex justify-between items-start">
                        <span className="material-symbols-outlined text-secondary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>local_fire_department</span>
                        <span className="font-label text-[10px] text-secondary border border-secondary/20 px-2 py-1">ACTIVE</span>
                    </div>
                    <div>
                        <h2 className="text-6xl font-headline font-black text-on-surface leading-none mb-2">3</h2>
                        <p className="font-label tracking-widest text-on-surface-variant uppercase text-xs">Day Streak</p>
                    </div>
                    <div className="flex gap-1 mt-4">
                        <div className="w-full h-8 bg-secondary/20 rounded-sm border border-secondary/10"></div>
                        <div className="w-full h-8 bg-secondary/20 rounded-sm border border-secondary/10"></div>
                        <div className="w-full h-8 bg-secondary rounded-sm shadow-[0_0_10px_rgba(191,243,101,0.3)]"></div>
                        <div className="w-full h-8 bg-surface-variant/40 rounded-sm border border-outline-variant/10"></div>
                        <div className="w-full h-8 bg-surface-variant/40 rounded-sm border border-outline-variant/10"></div>
                    </div>
                </section>

                {/* Confidence Level (Small) */}
                <section className="md:col-span-4 bg-surface-container-high rounded-lg p-8 flex flex-col justify-between border-l-4 border-primary/40 border-t border-t-outline-variant/30">
                    <div>
                        <p className="font-label text-[10px] text-primary tracking-widest uppercase mb-4">Confidence Score</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-headline font-bold">{analytics.revisionNeeded ? Math.max(0, 100 - (analytics.revisionNeeded * 5)) : 95}</span>
                            <span className="text-xl text-primary font-headline">%</span>
                        </div>
                    </div>
                    <div className="mt-8 space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-label uppercase tracking-tighter">
                            <span className="text-on-surface-variant">Interview Ready</span>
                            <span className="text-secondary">Optimal</span>
                        </div>
                        <div className="relative h-2 bg-surface-container-lowest rounded-full">
                            <div className="absolute inset-y-0 left-0 bg-primary rounded-full shadow-[0_0_15px_rgba(133,173,255,0.4)]" style={{ width: `${analytics.revisionNeeded ? Math.max(0, 100 - (analytics.revisionNeeded * 5)) : 95}%`}}></div>
                        </div>
                    </div>
                </section>

                {/* Recent Activity Feed (Medium) / Weak Topics */}
                <section className="md:col-span-8 bg-surface-container-high rounded-lg p-8 border-t border-outline-variant/30">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="font-headline font-bold text-xl tracking-tight uppercase">Weak Topics</h2>
                        <button className="font-label text-[10px] text-primary uppercase tracking-widest hover:underline">View Log</button>
                    </div>
                    <div className="space-y-4">
                        {analytics.weakTopics && analytics.weakTopics.length > 0 ? (
                            analytics.weakTopics.map((topic, i) => (
                                <div key={topic._id} className="group flex items-center justify-between p-4 bg-surface-container rounded-sm border-l-2 border-transparent hover:border-error transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-sm bg-surface-container-lowest flex items-center justify-center font-mono text-error text-xs border border-error/20">
                                            {String(i+1).padStart(2, '0')}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-on-surface">{topic._id}</h4>
                                            <p className="text-[10px] font-label text-on-surface-variant uppercase">{topic.revisionCount} revisions needed</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-error/10 text-error font-label text-[10px] uppercase tracking-widest border border-error/20">Weak</span>
                                </div>
                            ))
                        ) : (
                            <div className="group flex items-center justify-between p-4 bg-surface-container rounded-sm border-l-2 border-transparent hover:border-secondary transition-all cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-sm bg-surface-container-lowest flex items-center justify-center font-mono text-secondary text-xs border border-secondary/20">
                                        OK
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-on-surface">No weak topics detected</h4>
                                        <p className="text-[10px] font-label text-on-surface-variant uppercase">Great job!</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 bg-secondary/10 text-secondary font-label text-[10px] uppercase tracking-widest border border-secondary/20">Optimal</span>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
