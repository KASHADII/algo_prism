import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { roadmapData } from "../data/roadmapData";

const Roadmap = () => {
    const { token } = useContext(AuthContext);
    const [userProblems, setUserProblems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProblems();
    }, []);

    const fetchProblems = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/problems', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUserProblems(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching problems:", error);
            setLoading(false);
        }
    };

    const toggleProblem = async (prob, levelData) => {
        const matchingProb = userProblems.find(p => p.title.toLowerCase() === prob.name.toLowerCase() && p.status === 'Solved');
        
        if (matchingProb) {
            // Already solved, user is unticking: we delete it to reset progress.
            try {
                await axios.delete(`http://localhost:5000/api/problems/${matchingProb._id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchProblems();
            } catch (err) { console.error(err); }
        } else {
            // Check if it exists but isn't solved
            const existingProb = userProblems.find(p => p.title.toLowerCase() === prob.name.toLowerCase());
            
            if (existingProb) {
                try {
                    await axios.put(`http://localhost:5000/api/problems/${existingProb._id}`, {
                        status: 'Solved'
                    }, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    fetchProblems();
                } catch (err) { console.error(err); }
            } else {
                // Doesn't exist, create it as Solved
                try {
                    await axios.post('http://localhost:5000/api/problems', {
                        title: prob.name,
                        platform: 'LeetCode',
                        topic: levelData.title,
                        difficulty: prob.difficulty,
                        status: 'Solved',
                        notes: 'Completed via Roadmap'
                    }, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    fetchProblems();
                } catch (err) { console.error(err); }
            }
        }
    };

    const getDifficultyColor = (diff) => {
        if (diff === 'Easy') return 'text-secondary border-secondary/20 bg-secondary/10';
        if (diff === 'Medium') return 'text-primary border-primary/20 bg-primary/10';
        return 'text-error border-error/20 bg-error/10';
    };

    let totalPoints = 0;
    let unlockedLevel = 1;

    // Process levels to calculate XP and lock states
    const processedRoadmap = roadmapData.map((level) => {
        const totalProbs = level.problems.length;
        let solvedCount = 0;

        const processedProbs = level.problems.map(prob => {
            const isCompleted = userProblems.some(p => p.title.toLowerCase() === prob.name.toLowerCase() && p.status === 'Solved');
            if (isCompleted) {
                solvedCount++;
                totalPoints += 5;
            }
            return { ...prob, isCompleted };
        });

        // Current level is visually locked if its level strictly exceeds the globally unlocked limit
        const isLocked = level.level > unlockedLevel;

        // If this level is 100% solved, unlock the next one
        if (solvedCount === totalProbs) {
            unlockedLevel = Math.max(unlockedLevel, level.level + 1);
        }

        return {
            ...level,
            problems: processedProbs,
            isLocked,
            solvedCount,
            totalProbs
        };
    });

    return (
        <div className="max-w-4xl mx-auto animate-in fade-in duration-500 relative pb-20">
            {/* Atmospheric Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] -z-10 pointer-events-none"></div>

            <header className="mb-12 text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="w-8 h-[2px] bg-secondary"></span>
                    <span className="font-label text-secondary tracking-[0.3em] uppercase text-xs">Skill Tree</span>
                    <span className="w-8 h-[2px] bg-secondary"></span>
                </div>
                <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter text-on-surface uppercase mb-8">Roadmap</h1>
                
                {/* Gamification HUD */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 glass-card p-6 rounded-lg border-t-2 border-primary/50 shadow-[0_0_30px_rgba(133,173,255,0.1)] inline-block w-full max-w-2xl mx-auto bg-surface-container-high">
                    <div className="flex flex-col items-center">
                        <span className="text-secondary font-label uppercase tracking-[0.3em] text-[10px] mb-1">Total XP</span>
                        <div className="flex items-end gap-1">
                            <span className="text-5xl font-black text-on-surface leading-none tracking-tighter">{totalPoints}</span>
                            <span className="text-sm font-bold text-secondary mb-1">PTS</span>
                        </div>
                    </div>
                    <div className="h-12 w-px bg-outline-variant/30 hidden md:block"></div>
                    <div className="flex flex-col items-center">
                        <span className="text-primary font-label uppercase tracking-[0.3em] text-[10px] mb-1">Current Rank</span>
                        <span className="text-2xl font-bold text-on-surface uppercase tracking-widest text-primary">Lvl. {Math.max(1, unlockedLevel - 1)} Master</span>
                    </div>
                    <div className="h-12 w-px bg-outline-variant/30 hidden md:block"></div>
                    <div className="flex flex-col items-center">
                         <span className="text-outline font-label uppercase tracking-[0.3em] text-[10px] mb-1">Unlocked</span>
                         <span className="text-2xl font-bold text-on-surface uppercase tracking-widest">{unlockedLevel} / 6</span>
                    </div>
                </div>
            </header>

            <div className="relative">
                {/* Center pulsing rail */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-4 bottom-0 w-1 bg-surface-variant rounded-full overflow-hidden">
                    <div className="w-full h-32 bg-gradient-to-b from-transparent via-primary to-transparent animate-[pulse_3s_ease-in-out_infinite] shadow-[0_0_10px_rgba(133,173,255,0.8)]"></div>
                    <div className="absolute top-0 left-0 w-full bg-primary/40 transition-all duration-1000" style={{ height: `${((unlockedLevel-1)/6)*100}%` }}></div>
                </div>

                <div className="space-y-12">
                    {processedRoadmap.map((level, idx) => {
                        const isEven = idx % 2 === 0;
                        const isLocked = level.isLocked;
                        const isFullySolved = level.solvedCount === level.totalProbs;

                        return (
                            <div key={level.level} className={`relative flex flex-col md:flex-row gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                                
                                {/* Center Node Connector */}
                                <div className={`absolute left-6 md:left-1/2 -translate-x-1/2 mt-6 w-8 h-8 rounded-full border-4 ${isLocked ? 'bg-surface-variant border-surface-container-highest' : (isFullySolved ? 'bg-secondary border-[#091328] shadow-[0_0_20px_rgba(191,243,101,0.6)]' : 'bg-primary border-[#091328] shadow-[0_0_20px_rgba(133,173,255,0.6)]')} flex items-center justify-center z-10 transition-colors duration-500`}>
                                    {!isLocked && <div className={`w-3 h-3 ${isFullySolved ? 'bg-[#091328]' : 'bg-[#091328] animate-ping'} rounded-full`}></div>}
                                </div>

                                {/* Content Card */}
                                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                                    <div className={`glass-card p-6 md:p-8 rounded-xl border-t-2 relative overflow-hidden group transition-all duration-500 ${isLocked ? 'border-outline-variant/30 bg-surface-container-low/70' : (isFullySolved ? 'border-secondary/80 bg-surface-container-high hover:bg-surface-container-highest' : 'border-primary/50 bg-surface-container-high hover:bg-surface-container-highest')}`}>
                                        
                                        {!isLocked && <div className={`absolute inset-0 bg-gradient-to-br ${isFullySolved ? 'from-secondary/5' : 'from-primary/5'} to-transparent pointer-events-none`}></div>}

                                        <div className={`flex items-center gap-3 mb-2 ${isEven ? 'md:justify-end' : ''}`}>
                                            <span className={`font-headline font-black text-2xl ${isLocked ? 'text-on-surface-variant' : (isFullySolved ? 'text-secondary' : 'text-primary')}`}>Lvl. {level.level}</span>
                                            {isLocked && <span className="material-symbols-outlined text-sm text-outline">lock</span>}
                                            {isFullySolved && <span className="material-symbols-outlined text-sm text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>verified</span>}
                                        </div>
                                        
                                        <h3 className="font-headline text-3xl font-bold text-on-surface mb-3 tracking-tighter">{level.title}</h3>
                                        <p className="text-sm font-body text-on-surface-variant mb-4 leading-relaxed">{level.description}</p>
                                        
                                        {/* Progress text */}
                                        <div className={`flex items-center gap-4 mb-6 ${isEven ? 'md:justify-end' : ''}`}>
                                            <div className="w-32 h-2 bg-surface-container-lowest rounded-full overflow-hidden">
                                                <div className={`h-full ${isFullySolved ? 'bg-secondary' : 'bg-primary'} transition-all duration-500`} style={{ width: `${(level.solvedCount / level.totalProbs) * 100}%` }}></div>
                                            </div>
                                            <p className={`font-label text-[10px] uppercase tracking-widest ${isFullySolved ? 'text-secondary' : 'text-outline-variant'}`}>
                                                {level.solvedCount} / {level.totalProbs}
                                            </p>
                                        </div>

                                        <div className="space-y-4">
                                            {level.problems.map((prob, i) => (
                                                <div key={i} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg border transition-all ${isLocked ? 'bg-surface-container-lowest/50 border-outline-variant/20' : (prob.isCompleted ? 'bg-secondary/5 border-secondary/30 shadow-[0_0_15px_rgba(191,243,101,0.05)]' : 'bg-surface-container-lowest border-outline-variant/20 hover:border-primary/50 shadow-sm')}`}>
                                                    
                                                    <div className="flex items-center gap-4 flex-1">
                                                        {/* Custom Checkbox/Tickmark */}
                                                        <button 
                                                            onClick={async () => {
                                                                // Removed `!isLocked` restriction so the user can freely tick
                                                                if (loading) return;
                                                                await toggleProblem(prob, level);
                                                            }}
                                                            disabled={loading}
                                                            className={`flex-shrink-0 transition-transform hover:scale-110 active:scale-90 ${prob.isCompleted ? 'text-secondary drop-shadow-[0_0_5px_rgba(191,243,101,0.5)]' : 'text-outline hover:text-primary'}`}
                                                            title={prob.isCompleted ? "Mark as incomplete" : "Mark as solved (+5 XP)"}
                                                        >
                                                            <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: prob.isCompleted ? "'FILL' 1" : "'FILL' 0"}}>
                                                                {prob.isCompleted ? 'check_circle' : 'radio_button_unchecked'}
                                                            </span>
                                                        </button>

                                                        <div className="flex flex-col text-left">
                                                            <a 
                                                                href={prob.link}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className={`group/link font-bold text-base mb-1 flex items-center gap-2 w-fit ${prob.isCompleted ? 'text-on-surface-variant line-through opacity-70' : 'text-on-surface hover:text-primary transition-colors'}`}
                                                            >
                                                                {prob.name}
                                                                <span className={`material-symbols-outlined text-[14px] opacity-0 group-hover/link:opacity-100 transition-opacity ${prob.isCompleted ? 'text-on-surface-variant' : 'text-primary'}`}>open_in_new</span>
                                                            </a>
                                                            <div className="flex items-center gap-3">
                                                                <span className={`px-2 py-0.5 text-[10px] font-label uppercase tracking-widest border rounded-sm w-fit ${getDifficultyColor(prob.difficulty)}`}>
                                                                    {prob.difficulty}
                                                                </span>
                                                                {prob.isCompleted && (
                                                                    <span className="font-label text-secondary text-[9px] uppercase tracking-widest font-bold whitespace-nowrap bg-secondary/10 px-2 py-0.5 rounded-sm flex items-center gap-1"><span className="material-symbols-outlined text-[10px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>+5 XP</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Empty spacer for the other half of the grid on desktop */}
                                <div className="hidden md:block md:w-1/2"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Roadmap;
