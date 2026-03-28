import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-background text-on-background font-body selection:bg-secondary selection:text-on-secondary overflow-x-hidden min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#091328]/80 backdrop-blur-xl border-b border-blue-500/10 flex items-center justify-between px-6 h-16 shadow-[0_0_20px_rgba(133,173,255,0.1)]">
        <div className="text-xl font-black tracking-tighter text-blue-400 uppercase font-['Space_Grotesk']">
          ALGO_PRISM
        </div>
        <div className="hidden md:flex items-center gap-8 font-['Space_Grotesk'] tracking-tight">
          <Link className="text-slate-400 hover:text-blue-300 transition-colors" to="/dashboard">Practice</Link>
          <a className="text-slate-400 hover:text-blue-300 transition-colors" href="#">Roadmap</a>
          <a className="text-slate-400 hover:text-blue-300 transition-colors" href="#">Leaderboard</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="p-2 hover:bg-blue-500/5 transition-all duration-300 ease-out active:scale-95 text-blue-400 flex items-center">
            <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
          </Link>
          <button className="p-2 hover:bg-blue-500/5 transition-all duration-300 ease-out active:scale-95 text-blue-400 flex items-center">
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
          </button>
        </div>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center justify-center px-6 overflow-hidden">
          {/* Background Atmospheric Shapes */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-tertiary/10 rounded-full blur-[150px]"></div>
          <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center z-10">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 rounded-full bg-surface-container-high border border-outline-variant/30">
                <span className="text-secondary font-label text-xs tracking-widest uppercase">System Online: v4.0.2</span>
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter text-on-surface leading-[0.9]">
                MASTER YOUR <br />
                <span className="text-primary italic">ALGORITHMS</span> <br />
                AND DATA STRUCTURES.
              </h1>
              <p className="text-on-surface-variant text-lg max-w-lg leading-relaxed">
                Precision tracking for developers. Master Data Structures and Algorithms with Spaced Repetition.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/register" className="px-8 py-4 bg-gradient-to-br from-primary to-primary-dim text-on-primary font-headline font-bold rounded-lg neo-glow hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                  GET STARTED
                  <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
                </Link>
                <Link to="/roadmap" className="px-8 py-4 bg-surface-container-highest border border-secondary/20 text-secondary font-headline font-bold rounded-lg hover:bg-secondary/5 transition-colors">
                  VIEW ROADMAP
                </Link>
              </div>
            </div>
            <div className="relative flex justify-center items-center h-[500px]">
              {/* The Algorithm Cube */}
              <div className="relative w-72 h-72 lg:w-96 lg:h-96 group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-tertiary/30 rounded-2xl rotate-45 backdrop-blur-sm border border-white/10 neo-glow group-hover:rotate-90 transition-all duration-1000 ease-in-out"></div>
                <div className="absolute inset-4 bg-gradient-to-bl from-surface-container-high to-surface-container-lowest rounded-xl rotate-45 border border-white/5 flex items-center justify-center group-hover:-rotate-45 transition-all duration-1000 ease-in-out overflow-hidden">
                  
                  {/* Micro Interaction Grid */}
                  <div className="w-48 h-48 grid grid-cols-2 grid-rows-2 gap-4 place-items-center relative rotate-[-45deg] group-hover:rotate-0 transition-all duration-1000 ease-in-out">
                      {/* Connecting Lines */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-0.5 bg-gradient-to-r from-primary/0 via-secondary to-primary/0 opacity-30 group-hover:opacity-100 group-hover:shadow-[0_0_20px_rgba(191,243,101,0.8)] transition-all duration-500"></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[120%] w-0.5 bg-gradient-to-b from-primary/0 via-tertiary to-primary/0 opacity-30 group-hover:opacity-100 group-hover:shadow-[0_0_20px_rgba(172,138,255,0.8)] transition-all duration-500"></div>

                      {/* Nodes */}
                      <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center shadow-[0_0_15px_rgba(133,173,255,0.2)] group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary transition-all duration-500 z-10">
                          <span className="material-symbols-outlined text-primary text-2xl">data_object</span>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-secondary/10 border border-secondary/40 flex items-center justify-center shadow-[0_0_15px_rgba(191,243,101,0.2)] group-hover:scale-110 group-hover:bg-secondary/20 group-hover:border-secondary transition-all duration-500 delay-75 z-10">
                          <span className="material-symbols-outlined text-secondary text-2xl">account_tree</span>
                      </div>
                      <div className="w-16 h-16 rounded-full bg-tertiary/10 border border-tertiary/40 flex items-center justify-center shadow-[0_0_15px_rgba(172,138,255,0.2)] group-hover:scale-110 group-hover:bg-tertiary/20 group-hover:border-tertiary transition-all duration-500 delay-100 z-10">
                          <span className="material-symbols-outlined text-tertiary text-2xl">hub</span>
                      </div>
                      <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/40 flex items-center justify-center shadow-[0_0_15px_rgba(133,173,255,0.2)] group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary transition-all duration-500 delay-150 z-10">
                          <span className="material-symbols-outlined text-primary text-2xl">schema</span>
                      </div>
                  </div>
                </div>
                {/* Floating Accents */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-secondary/20 rounded-lg rotate-12 backdrop-blur-md flex items-center justify-center border border-secondary/30">
                  <span className="material-symbols-outlined text-secondary text-3xl" data-icon="code">code</span>
                </div>
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-tertiary/20 rounded-full -rotate-12 backdrop-blur-md flex items-center justify-center border border-tertiary/30">
                  <span className="material-symbols-outlined text-tertiary text-3xl" data-icon="memory">memory</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="py-32 px-6 bg-surface-container-low">
          <div className="container mx-auto">
            <div className="mb-20 text-center max-w-2xl mx-auto">
              <h2 className="font-headline text-4xl font-bold tracking-tight mb-4 uppercase">Features</h2>
              <div className="h-1 w-20 bg-secondary mx-auto"></div>
            </div>
            <div className="grid md:grid-cols-12 gap-6">
              {/* Spaced Repetition Card */}
              <div className="md:col-span-8 group relative overflow-hidden glass-card rounded-2xl p-8 flex flex-col justify-between min-h-[400px]">
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-secondary/10 flex items-center justify-center rounded-lg mb-6 border border-secondary/20">
                    <span className="material-symbols-outlined text-secondary text-3xl" data-icon="update">update</span>
                  </div>
                  <h3 className="font-headline text-3xl font-bold mb-4">Spaced Repetition</h3>
                  <p className="text-on-surface-variant max-w-md text-lg">
                    Never forget a pattern again. Our neural engine schedules reviews based on your mastery curves, ensuring maximum retention for interviews.
                  </p>
                </div>
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 group-hover:opacity-40 transition-opacity">
                  <img alt="Neural Mapping" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5LJSoJC_uVCUDxjUzgkX4UgZ4nuajKl5OQx99Ies5Xi5-xId_6W8ZmAW83kXcvSShAcmvylMFjDCN3a5421iNvjnQxhK7eMrBkvJMiUp_2jJijKuYgcZPQtPQbuhRcINkoGsffui9u0icBfWeJtg0cAtoNoLSzD1MNBonfUbLZpMszedUWBcyondgFBsuC5exkFs3qDu1GvP9PP2uhnTT16lxUIZkqpPW2-jjqgNFG4wDu5pt_8qQ0ny4HvnE8nGLDmJW8s3mHTo" />
                </div>
                <div className="relative z-10 pt-8 flex gap-2">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-label rounded-sm">DYNAMIC QUEUE</span>
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-label rounded-sm">RETENTION ANALYTICS</span>
                </div>
              </div>

              {/* Problem Sets Card */}
              <div className="md:col-span-4 glass-card rounded-2xl p-8 flex flex-col brutalist-border">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center rounded-lg mb-6 border border-primary/20">
                  <span className="material-symbols-outlined text-primary text-3xl" data-icon="terminal">terminal</span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-4">Curated Problem Sets</h3>
                <p className="text-on-surface-variant mb-8">
                  Hand-picked challenges categorized by patterns: Graphs, DP, Trees, and more.
                </p>
                <div className="mt-auto space-y-4">
                  <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-lg">
                    <span className="text-sm font-label text-on-surface">ARRAYS & STRINGS</span>
                    <span className="text-xs text-primary">85% DONE</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-lg">
                    <span className="text-sm font-label text-on-surface">DYNAMIC PROGRAMMING</span>
                    <span className="text-xs text-primary">12% DONE</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface-container-highest rounded-lg">
                    <span className="text-sm font-label text-on-surface">GRAPH THEORY</span>
                    <span className="text-xs text-secondary">NEW CONTENT</span>
                  </div>
                </div>
              </div>

              {/* Progress Tracking Card */}
              <div className="md:col-span-4 glass-card rounded-2xl p-8 flex flex-col justify-between min-h-[350px]">
                <div>
                  <div className="w-14 h-14 bg-tertiary/10 flex items-center justify-center rounded-lg mb-6 border border-tertiary/20">
                    <span className="material-symbols-outlined text-tertiary text-3xl" data-icon="query_stats">query_stats</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold mb-4">Biometric Tracking</h3>
                  <p className="text-on-surface-variant">
                    Track solve times, complexity analysis, and consistency streaks with precision telemetry.
                  </p>
                </div>
                <div className="pt-6">
                  <div className="flex items-end gap-1 h-20">
                    <div className="w-full bg-tertiary/20 h-1/4 rounded-t-sm"></div>
                    <div className="w-full bg-tertiary/40 h-2/4 rounded-t-sm"></div>
                    <div className="w-full bg-tertiary/60 h-3/4 rounded-t-sm"></div>
                    <div className="w-full bg-tertiary h-full rounded-t-sm shadow-[0_0_15px_rgba(172,138,255,0.4)]"></div>
                    <div className="w-full bg-tertiary/40 h-2/4 rounded-t-sm"></div>
                    <div className="w-full bg-tertiary/80 h-4/5 rounded-t-sm"></div>
                  </div>
                </div>
              </div>

              {/* Global Leaderboard Card */}
              <div className="md:col-span-8 glass-card rounded-2xl p-8 flex items-center gap-12 relative overflow-hidden">
                <div className="flex-1 z-10">
                  <h3 className="font-headline text-3xl font-bold mb-4">Elite Leaderboard</h3>
                  <p className="text-on-surface-variant text-lg mb-6">
                    Compete with top-tier engineers. Rise through the ranks from Silver to Diamond Tier.
                  </p>
                  <button className="text-primary font-headline font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
                    VIEW STANDINGS <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
                <div className="hidden lg:block w-64 h-64 bg-surface-container-highest rounded-full border border-outline-variant/20 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-primary/5 rounded-full blur-2xl"></div>
                  <span className="material-symbols-outlined text-7xl text-primary" data-icon="trophy" data-weight="fill">trophy</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 transform -skew-y-3"></div>
          <div className="container mx-auto max-w-4xl glass-card rounded-[2rem] p-12 md:p-20 text-center relative z-10 border border-primary/20">
            <h2 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-8 uppercase">
              Ready to <span className="text-secondary">Refactor</span> Your Future?
            </h2>
            <p className="text-on-surface-variant text-xl mb-12 max-w-xl mx-auto">
              Join over 50,000 developers mastering the art of algorithmic problem solving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="px-12 py-5 bg-secondary text-on-secondary font-headline font-bold rounded-lg neo-glow hover:scale-105 transition-all text-lg uppercase tracking-widest">
                Get Started
              </Link>
              <button className="px-12 py-5 bg-transparent border-2 border-primary text-primary font-headline font-bold rounded-lg hover:bg-primary/5 transition-all text-lg uppercase tracking-widest">
                Documentation
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 bg-surface-container-lowest border-t border-outline-variant/10">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-2xl font-black tracking-tighter text-blue-400 uppercase font-headline">
              ALGO_PRISM
            </div>
            <div className="flex gap-8 text-on-surface-variant font-label text-xs tracking-widest uppercase">
              <a className="hover:text-primary transition-colors" href="#">Privacy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms</a>
              <a className="hover:text-primary transition-colors" href="#">Security</a>
              <a className="hover:text-primary transition-colors" href="#">Contact</a>
            </div>
            <div className="text-on-surface-variant/50 font-label text-[10px] tracking-widest uppercase">
              © 2024 ALGO_PRISM NEURAL SYSTEMS. ALL RIGHTS RESERVED.
            </div>
          </div>
        </footer>
      </main>

      {/* Contextual FAB - Only shown on main landing/dashboard contexts */}
      <Link to="/login" className="fixed bottom-8 right-8 w-16 h-16 bg-secondary text-on-secondary rounded-full shadow-[0_0_30px_rgba(191,243,101,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
        <span className="material-symbols-outlined text-3xl" data-icon="add">add</span>
      </Link>
    </div>
  );
};

export default Home;
