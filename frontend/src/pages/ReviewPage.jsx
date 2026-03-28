import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const ReviewPage = () => {
    const { user } = useContext(AuthContext);
    const [dueProblems, setDueProblems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDueProblems();
    }, []);

    const fetchDueProblems = async () => {
        try {
            const { data } = await axios.get("http://localhost:5000/api/problems", {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            // Filter problems due today or earlier
            const now = new Date();
            const due = data.filter(p => new Date(p.nextReviewDate) <= now);
            setDueProblems(due);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleReview = async (id, recallQuality) => {
        try {
            await axios.put(`http://localhost:5000/api/problems/${id}`, { recallQuality }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            // Remove from current view
            setDueProblems(prev => prev.filter(p => p._id !== id));
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) return <div className="flex items-center justify-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

    const renderDecayIndicator = (problem) => {
        // Calculate decay severity roughly based on nextReviewDate
        // If overdue for many days, it's critical
        const now = new Date();
        const due = new Date(problem.nextReviewDate);
        const diffDays = Math.floor((now - due) / (1000 * 60 * 60 * 24));
        
        let severityClass = "bg-primary";
        let width = "50%";
        let statusText = "DUE";
        let icon = "schedule";
        let iconColor = "text-primary-fixed";
        let bgStyle = "";

        if (diffDays > 3) {
            severityClass = "bg-error";
            width = "85%";
            statusText = "HIGH DECAY";
            icon = "warning";
            iconColor = "text-error";
            bgStyle = "bg-error/10";
        } else if (diffDays > 0) {
            severityClass = "bg-secondary";
            width = "25%";
            statusText = "OVERDUE";
            icon = "event_available";
            iconColor = "text-secondary";
            bgStyle = "bg-secondary/10";
        }

        return (
            <div className="flex flex-col items-end gap-4">
                <div className="w-48 h-2 bg-surface-container-lowest rounded-full overflow-hidden flex">
                    <div className={`h-full ${severityClass}`} style={{ width }}></div>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => handleReview(problem._id, 'hard')} className="px-4 py-2 bg-surface-container-highest border border-outline-variant hover:border-error hover:text-error font-label text-[10px] tracking-widest uppercase transition-all">Hard</button>
                    <button onClick={() => handleReview(problem._id, 'good')} className="px-4 py-2 bg-surface-container-highest border border-outline-variant hover:border-primary hover:text-primary font-label text-[10px] tracking-widest uppercase transition-all">Good</button>
                    <button onClick={() => handleReview(problem._id, 'easy')} className="px-4 py-2 bg-surface-container-highest border border-outline-variant hover:border-secondary hover:text-secondary font-label text-[10px] tracking-widest uppercase transition-all">Easy</button>
                </div>
            </div>
        );
    };

    return (
        <div className="animate-in fade-in duration-500 relative">
            {/* Atmospheric Background Elements */}
            <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-tertiary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[5%] w-80 h-80 bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

            {/* Header Section */}
            <header className="mb-16 flex justify-between items-end">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-[2px] bg-secondary"></span>
                        <span className="font-label text-secondary tracking-[0.3em] uppercase text-xs">Spaced Repetition</span>
                    </div>
                    <h1 className="font-headline text-5xl font-bold tracking-tighter text-on-surface">Upcoming Reviews</h1>
                    <p className="text-on-surface-variant max-w-lg font-body">Review these problems to optimize retention. Prioritize reviews with high decay scores to maintain your knowledge.</p>
                </div>
                <div className="glass-card p-6 rounded-sm border-l-4 border-secondary text-right bg-surface-container-high relative overflow-hidden">
                    <div className="absolute inset-0 bg-secondary/5"></div>
                    <div className="relative z-10">
                        <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Queue</p>
                        <p className="font-headline text-3xl font-bold text-secondary">{dueProblems.length} Pending</p>
                    </div>
                </div>
            </header>

            {/* Tracker Layout: Bento Style */}
            <div className="grid grid-cols-12 gap-8">
                {/* Main List Area */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    {dueProblems.length === 0 ? (
                        <div className="glass-card p-12 text-center rounded-sm text-center">
                            <span className="material-symbols-outlined text-6xl text-secondary opacity-50 mb-4" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                            <h3 className="text-xl font-headline font-semibold text-on-surface mb-2">All Caught Up!</h3>
                            <p className="text-on-surface-variant font-body">No problems due for review today. Great job staying consistent.</p>
                        </div>
                    ) : (
                        dueProblems.map(p => {
                            const now = new Date();
                            const due = new Date(p.nextReviewDate);
                            const diffDays = Math.floor((now - due) / (1000 * 60 * 60 * 24));
                            
                            let severityData = {
                                statusText: diffDays > 0 ? "OVERDUE" : "DUE TODAY",
                                icon: diffDays > 3 ? "warning" : "schedule",
                                iconColor: diffDays > 3 ? "text-error" : (diffDays > 0 ? "text-primary-fixed" : "text-secondary")
                            };

                            let difficultyColor = "text-secondary border-secondary/20";
                            if (p.difficulty === 'Medium') difficultyColor = "text-primary border-primary/20";
                            if (p.difficulty === 'Hard') difficultyColor = "text-error border-error/20";

                            return (
                                <div key={p._id} className="glass-card p-8 group hover:bg-surface-container-high transition-all duration-300 rounded-sm">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <span className={`px-2 py-1 bg-surface-container-lowest font-label text-[10px] border ${difficultyColor}`}>{p.topic}</span>
                                                <span className={`font-label text-[10px] flex items-center gap-1 ${severityData.iconColor}`}>
                                                    <span className="material-symbols-outlined text-xs">{severityData.icon}</span>
                                                    {severityData.statusText}
                                                </span>
                                            </div>
                                            <h3 className="font-headline text-2xl font-semibold text-on-surface tracking-tight group-hover:text-primary transition-colors">{p.title}</h3>
                                            <p className="font-body text-sm text-on-surface-variant">Last encounter: <span className="text-on-surface">{new Date(p.lastReviewed || Date.now()).toLocaleDateString()}</span></p>
                                        </div>
                                        {renderDecayIndicator(p)}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Sidebar Stats & Insights */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    {/* Retention Metric Card */}
                    <div className="bg-surface-container-high p-8 relative overflow-hidden rounded-sm border-t border-secondary/30">
                        <div className="absolute top-0 right-0 p-2 opacity-20">
                            <span className="material-symbols-outlined text-6xl text-primary" style={{fontVariationSettings: "'FILL' 1"}}>psychology</span>
                        </div>
                        <p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2">Overall Retention</p>
                        <h4 className="font-headline text-4xl font-black text-on-surface mb-4">94.2%</h4>
                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-secondary text-xs font-bold">+1.2%</span>
                            <span className="text-on-surface-variant text-[10px] uppercase">Since last week</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-[10px] font-label text-on-surface-variant uppercase">
                                <span>Stability</span>
                                <span>High</span>
                            </div>
                            <div className="w-full h-1 bg-surface-container-lowest rounded-full">
                                <div className="h-full bg-primary" style={{ width: "80%" }}></div>
                            </div>
                        </div>
                    </div>

                    {/* 3D Geometric Anchor Section */}
                    <div className="glass-card p-8 flex flex-col items-center justify-center text-center space-y-4 rounded-sm">
                        <div className="w-32 h-32 relative mb-4">
                            {/* Pseudo 3D Cube using CSS shapes */}
                            <div className="absolute inset-0 bg-gradient-to-br from-tertiary to-tertiary-dim transform rotate-45 scale-75 shadow-[0_0_40px_rgba(172,138,255,0.3)]"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="material-symbols-outlined text-white text-4xl">memory</span>
                            </div>
                        </div>
                        <h5 className="font-headline text-lg font-bold tracking-tight">Insights</h5>
                        <p className="text-xs text-on-surface-variant leading-relaxed">Review <span className="text-tertiary">Segment Trees</span> soon to maintain retention.</p>
                    </div>

                    {/* Legend / Key */}
                    <div className="space-y-4 px-2">
                        <p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">Decay Key</p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 bg-error rounded-sm"></span>
                                <span className="text-xs text-on-surface-variant">Critical (Review Immediately)</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 bg-primary rounded-sm"></span>
                                <span className="text-xs text-on-surface-variant">Warning (Review within 24h)</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-3 h-3 bg-secondary rounded-sm"></span>
                                <span className="text-xs text-on-surface-variant">Stable (Long-term memory)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Decorative Bottom Gradient */}
            <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-tertiary to-secondary opacity-50 z-50 pointer-events-none"></div>
        </div>
    );
};

export default ReviewPage;
