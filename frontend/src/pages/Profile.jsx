import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
            <header className="mb-12">
                <div className="flex items-center gap-2 mb-4">
                    <span className="w-8 h-[2px] bg-secondary"></span>
                    <span className="font-label text-secondary tracking-[0.3em] uppercase text-xs">User Profile</span>
                </div>
                <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter text-on-surface uppercase">Settings & Profile</h1>
            </header>

            <div className="grid md:grid-cols-12 gap-8">
                <div className="md:col-span-4 bg-surface-container-high rounded-sm p-8 border-t border-secondary/30 text-center">
                    <div className="w-24 h-24 mx-auto rounded-full bg-surface-container-highest border-2 border-primary flex items-center justify-center overflow-hidden mb-6">
                        <span className="material-symbols-outlined text-4xl text-secondary">person</span>
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-on-surface mb-1">{user?.name}</h3>
                    <p className="text-on-surface-variant text-sm font-label tracking-widest uppercase">{user?.email}</p>
                    
                    <button 
                        onClick={logout}
                        className="mt-8 w-full py-3 bg-surface-container-lowest border border-error/50 text-error font-label text-xs tracking-widest uppercase rounded-sm hover:bg-error/10 hover:border-error transition-all"
                    >
                        Sign Out
                    </button>
                </div>

                <div className="md:col-span-8 space-y-6">
                    <section className="bg-surface-container-high rounded-sm p-8">
                        <h4 className="font-headline text-xl font-bold mb-4">Account Settings</h4>
                        
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
                                <div>
                                    <p className="font-bold text-on-surface">Email Notifications</p>
                                    <p className="text-sm text-on-surface-variant max-w-sm">Receive alerts when long-term memory buffer requires optimization.</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                                  <div className="w-11 h-6 bg-surface-container-lowest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                </label>
                            </div>
                            
                            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
                                <div>
                                    <p className="font-bold text-on-surface">Theme Setting</p>
                                    <p className="text-sm text-on-surface-variant">Switch between Neo-Dark and Light (Currently locked to Dark Mode).</p>
                                </div>
                                <button className="px-4 py-2 border border-outline-variant rounded-sm text-xs font-label uppercase tracking-widest text-outline-variant cursor-not-allowed">Locked</button>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-bold text-on-surface">Change Password</p>
                                    <p className="text-sm text-on-surface-variant">Update your account access credentials.</p>
                                </div>
                                <button className="px-4 py-2 bg-surface-container-lowest border border-primary/50 text-primary font-label text-xs tracking-widest uppercase rounded-sm hover:bg-primary/10 transition-all">Update</button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Profile;
