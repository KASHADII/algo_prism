import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const Problems = () => {
    const { user } = useContext(AuthContext);
    const [problems, setProblems] = useState([]);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ title: "", platform: "LeetCode", topic: "", difficulty: "Easy", status: "Revision Needed", notes: "" });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchProblems();
    }, []);

    const fetchProblems = async () => {
        try {
            const { data } = await axios.get("http://localhost:5000/api/problems", {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setProblems(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            if (editingId) {
                await axios.put(`http://localhost:5000/api/problems/${editingId}`, formData, config);
            } else {
                await axios.post("http://localhost:5000/api/problems", formData, config);
            }
            setShowModal(false);
            setEditingId(null);
            setFormData({ title: "", platform: "LeetCode", topic: "", difficulty: "Easy", status: "Revision Needed", notes: "" });
            fetchProblems();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await axios.delete(`http://localhost:5000/api/problems/${id}`, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            fetchProblems();
        } catch (error) {
            console.error(error);
        }
    };

    const openEdit = (p) => {
        setFormData({ title: p.title, platform: p.platform, topic: p.topic, difficulty: p.difficulty, status: p.status, notes: p.notes });
        setEditingId(p._id);
        setShowModal(true);
    };

    const filteredProblems = problems.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.topic.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="max-w-6xl mx-auto animate-in fade-in duration-500 relative">
            {/* Atmospheric Background Elements */}
            <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-tertiary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="w-8 h-[2px] bg-secondary"></span>
                        <span className="font-label text-secondary tracking-[0.3em] uppercase text-xs">Problem Set Database</span>
                    </div>
                    <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-on-surface uppercase">Your Problems</h1>
                    <p className="text-on-surface-variant font-body">Manage and track your DSA journey.</p>
                </div>
                <button 
                    onClick={() => { setEditingId(null); setShowModal(true); }}
                    className="bg-gradient-to-r from-primary to-primary-dim text-on-primary-container px-6 py-3 rounded-lg flex items-center gap-2 font-headline font-bold tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(133,173,255,0.2)] hover:shadow-[0_0_30px_rgba(133,173,255,0.4)] active:scale-[0.98]"
                >
                    <span className="material-symbols-outlined text-xl">add</span>
                    Add Problem
                </button>
            </div>

            <div className="glass-card rounded-sm border-t border-outline-variant/30 shadow-sm overflow-hidden bg-surface-container-high/60">
                <div className="p-6 border-b border-outline-variant/20 bg-surface-container-low/50">
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors text-xl">search</span>
                        <input 
                            type="text" 
                            placeholder="Search problems by title or topic..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40"
                        />
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-surface-container-lowest text-on-surface-variant text-xs font-label uppercase tracking-widest border-b border-outline-variant/30">
                                <th className="p-4 font-bold">Title</th>
                                <th className="p-4 font-bold">Topic</th>
                                <th className="p-4 font-bold">Difficulty</th>
                                <th className="p-4 font-bold">Status</th>
                                <th className="p-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/20 font-body">
                            {filteredProblems.map(p => {
                                let diffColor = "text-secondary border-secondary/20 bg-secondary/10";
                                if (p.difficulty === 'Medium') diffColor = "text-primary border-primary/20 bg-primary/10";
                                if (p.difficulty === 'Hard') diffColor = "text-error border-error/20 bg-error/10";

                                let statusColor = "text-outline-variant border-outline-variant/20 bg-surface-container-lowest";
                                if (p.status === 'Solved') statusColor = "text-secondary border-secondary/20 bg-secondary/10";

                                return (
                                    <tr key={p._id} className="hover:bg-surface-container-highest transition-colors group">
                                        <td className="p-4 font-bold text-on-surface font-headline">{p.title}</td>
                                        <td className="p-4 text-on-surface-variant font-mono text-xs">{p.topic}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 text-[10px] font-label uppercase tracking-widest border rounded-sm ${diffColor}`}>
                                                {p.difficulty}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 text-[10px] font-label uppercase tracking-widest border rounded-sm ${statusColor}`}>
                                                {p.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right space-x-2">
                                            <button onClick={() => openEdit(p)} className="p-2 text-outline hover:text-primary transition-colors rounded-sm hover:bg-primary/10">
                                                <span className="material-symbols-outlined text-sm">edit</span>
                                            </button>
                                            <button onClick={() => handleDelete(p._id)} className="p-2 text-outline hover:text-error transition-colors rounded-sm hover:bg-error/10">
                                                <span className="material-symbols-outlined text-sm">delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filteredProblems.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-12 text-center">
                                        <div className="flex flex-col items-center">
                                            <span className="material-symbols-outlined text-outline text-6xl mb-4">search_off</span>
                                            <p className="text-on-surface-variant font-body">No problems found in database.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-[#060e20]/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
                    <div className="glass-card rounded-sm w-full max-w-lg shadow-[0_0_50px_rgba(133,173,255,0.15)] overflow-hidden border border-outline-variant/30 translate-y-0 opacity-100 transition-all">
                        <div className="p-6 border-b border-outline-variant/20 bg-surface-container-high/80">
                            <h2 className="text-xl font-headline font-bold text-on-surface uppercase tracking-tight">{editingId ? 'Edit Problem' : 'Add New Problem'}</h2>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-6 bg-surface-container-low/40">
                            <div>
                                <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Title</label>
                                <input required type="text" className="w-full px-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="e.g. 1. Two Sum" />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Topic</label>
                                    <input required type="text" className="w-full px-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40" value={formData.topic} onChange={e => setFormData({...formData, topic: e.target.value})} placeholder="e.g. Arrays, DP" />
                                </div>
                                <div>
                                    <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Difficulty</label>
                                    <select className="w-full px-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body appearance-none" value={formData.difficulty} onChange={e => setFormData({...formData, difficulty: e.target.value})}>
                                        <option value="Easy">Routine (Easy)</option>
                                        <option value="Medium">Standard (Medium)</option>
                                        <option value="Hard">Complex (Hard)</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Platform</label>
                                    <input type="text" className="w-full px-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40" value={formData.platform} onChange={e => setFormData({...formData, platform: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Status</label>
                                    <select className="w-full px-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body appearance-none" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                                        <option>Revision Needed</option>
                                        <option>Solved</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Notes</label>
                                <textarea rows="3" className="w-full px-4 py-3 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="Write down your intuition here..."></textarea>
                            </div>
                            <div className="flex justify-end gap-4 pt-6 border-t border-outline-variant/20 mt-8">
                                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-3 rounded-sm font-label text-xs tracking-widest uppercase text-outline hover:text-on-surface hover:bg-surface-container-highest transition-all">Cancel</button>
                                <button type="submit" className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dim text-on-primary-container rounded-sm font-label text-xs tracking-widest uppercase font-bold shadow-[0_0_15px_rgba(133,173,255,0.2)] hover:shadow-[0_0_25px_rgba(133,173,255,0.4)] transition-all">Save Problem</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Problems;
