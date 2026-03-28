import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="bg-background text-on-background font-body selection:bg-primary/30 min-h-screen flex items-center justify-center p-6 overflow-hidden relative">
            {/* Background Atmospheric Elements */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-5%] left-[-5%] w-[30rem] h-[30rem] bg-tertiary/10 rounded-full blur-[100px]"></div>
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(133, 173, 255, 0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
            </div>

            {/* Main Authentication Container */}
            <div className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row items-stretch min-h-[700px] bg-surface-container-low/40 backdrop-blur-3xl rounded-xl border border-outline-variant/20 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.05),0_0_40px_rgba(133,173,255,0.08)] overflow-hidden">
                {/* Left Side: Visual/Graphic */}
                <div className="hidden md:flex w-1/2 relative bg-surface-container-lowest overflow-hidden items-center justify-center p-12">
                    {/* 3D Geometric Primitive Representation */}
                    <div className="relative z-20 group">
                        <img alt="3D Metallic Sphere" className="w-80 h-80 object-contain drop-shadow-[0_0_50px_rgba(133,173,255,0.3)]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrBofrs_d225AJm3Yi2lXBcFWwHunw4o1tbmFN_eGjDu1OO0rHBiqSNBidUT53IqOEWcETkfGAfD0Sb0KL4__HPnZfWVKujMgKl_cBQf4SKe3zPHwRZhPMGjPru5f58bnq_RPKTSI2XuxBjXcjeqgLhToUlgR5PXpZPYV6FMD6yJ9L-wK2QzLOiqX1w8Ph10tb_9DvReVsJ0jY7I7ZbrDJv7UGbx4D4fxCuxeSv6XKezl7eibbNwjN_-E-M4QpQ-iftOhjH3mOFYU" />
                        {/* Floating Decorative Cubes */}
                        <div className="absolute -top-8 -left-8 w-16 h-16 bg-surface-container-high backdrop-blur-md border border-primary/20 flex items-center justify-center transform -rotate-12">
                            <span className="material-symbols-outlined text-primary text-3xl">token</span>
                        </div>
                        <div className="absolute -bottom-10 -right-4 w-20 h-20 bg-surface-container-high backdrop-blur-md border border-tertiary/20 flex items-center justify-center transform rotate-12">
                            <span className="material-symbols-outlined text-tertiary text-4xl">view_in_ar</span>
                        </div>
                    </div>
                    {/* Side Branding Text */}
                    <div className="absolute bottom-12 left-12 text-left">
                        <h2 className="font-headline text-4xl font-bold tracking-tighter text-on-surface uppercase mb-2">ALGO_PRISM</h2>
                        <p className="font-label text-xs tracking-widest text-on-surface-variant">MASTER DATA STRUCTURES & ALGORITHMS</p>
                    </div>
                    {/* Atmospheric Glow for Graphic */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-tertiary/5"></div>
                </div>

                {/* Right Side: Auth Form */}
                <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-16 relative">
                    {/* Form Header */}
                    <div className="mb-10">
                        <h1 className="font-headline text-3xl font-bold text-on-surface mb-2 tracking-tight">Initiate Uplink</h1>
                        <p className="text-on-surface-variant font-body text-sm">Enter your neural credentials to access the grid.</p>
                    </div>

                    {error && (
                        <div className="bg-error-container/30 border border-error/50 text-error-dim text-sm p-3 rounded-md mb-6 text-center font-body">
                            {error}
                        </div>
                    )}

                    {/* Social Login Cluster */}
                    <div className="grid grid-cols-2 gap-4 mb-10">
                        <button className="flex items-center justify-center gap-3 px-4 py-3 bg-surface-container-high border border-outline-variant/20 rounded-lg hover:bg-surface-bright transition-all duration-300 group" type="button">
                            <img alt="Google" className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRagZFGQV7dm1HkPB70OVyH2cRj9DNQUdYOLU5tuP692T4mgf1WqiYiwSfdon7Q7V26w_2WrHA_eNmpYH0B37Wi42r5aNI2kxsGnMjrZAlo1S8bvIjbHw4LvDd0ZeNrsehQ-L2-plaJuzPoJJFdYcxo9uaHAgJbiXJHb111HQkxLrvkKOGc57I1UzvbAZtsdDma2tBnXaSSqmFaZqt450mJt-14o6BOFAqZdtM0YdrMLB7e1MATiefDHpQk4vPku5yMxpecfhkqDc"/>
                            <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant group-hover:text-on-surface">GOOGLE</span>
                        </button>
                        <button className="flex items-center justify-center gap-3 px-4 py-3 bg-surface-container-high border border-outline-variant/20 rounded-lg hover:bg-surface-bright transition-all duration-300 group" type="button">
                            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-on-surface">code</span>
                            <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant group-hover:text-on-surface">GITHUB</span>
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-4 mb-10">
                        <div className="h-[1px] flex-1 bg-outline-variant/20"></div>
                        <span className="font-label text-[10px] tracking-widest text-outline uppercase">OR VIA SECURE EMAIL</span>
                        <div className="h-[1px] flex-1 bg-outline-variant/20"></div>
                    </div>

                    {/* Input Fields */}
                    <form onSubmit={onSubmit} className="space-y-6">
                        <div>
                            <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Identity Vector (Email)</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-xl">alternate_email</span>
                                </div>
                                <input 
                                    className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40" 
                                    placeholder="user@example.com" 
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2 px-1">
                                <label className="block font-label text-[10px] tracking-widest text-on-surface-variant uppercase">Access Cipher (Password)</label>
                                <a className="font-label text-[10px] tracking-widest text-primary uppercase hover:text-primary-fixed transition-colors" href="#">Recover?</a>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                    <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-xl">lock_open</span>
                                </div>
                                <input 
                                    className="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border-b-2 border-transparent focus:border-primary focus:ring-0 transition-all text-on-surface font-body placeholder:text-outline/40" 
                                    placeholder="••••••••" 
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        
                        {/* Primary Action */}
                        <button className="w-full mt-4 bg-gradient-to-r from-primary to-primary-dim text-on-primary-container font-headline font-bold uppercase tracking-widest py-5 rounded-lg shadow-[0_0_20px_rgba(133,173,255,0.2)] hover:shadow-[0_0_30px_rgba(133,173,255,0.4)] active:scale-[0.98] transition-all duration-300" type="submit">
                            AUTHORIZE ACCESS
                        </button>
                    </form>

                    {/* Footer Link */}
                    <p className="mt-12 text-center font-body text-xs text-on-surface-variant">
                        New user? 
                        <Link to="/register" className="text-secondary font-bold uppercase tracking-wider hover:underline ml-1">Register</Link>
                    </p>

                    {/* Corner Geometric Accents */}
                    <div className="absolute top-4 right-4 opacity-10 pointer-events-none">
                        <span className="material-symbols-outlined text-6xl">grid_guides</span>
                    </div>
                </div>
            </div>

            {/* Version/Metadata Anchor */}
            <div className="fixed bottom-6 right-6 hidden lg:block">
                <div className="flex items-center gap-3 bg-surface-container-high/50 backdrop-blur-md px-4 py-2 border border-outline-variant/20 rounded-full">
                    <span className="flex h-2 w-2 rounded-full bg-secondary"></span>
                    <span className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase">AUTH_SYSTEM_V4.2.0</span>
                </div>
            </div>
        </div>
    );
};

export default Login;
