"use client";

import React, { useState, useMemo } from 'react';
import {
    MapPin, User, Share2, ChevronRight, QrCode, Sparkles,
    Trophy, Clock, Instagram, Twitter, Send, Check,
    MessageCircle, Map, List, X, Camera, Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUESTS, Quest, BREADCRUMBS } from '@/lib/data';
import dynamic from 'next/dynamic';

const LeafletMap = dynamic(() => import('@/components/shared/LeafletMap'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-quest-dark flex items-center justify-center text-quest-sand/50">Loading Festival Map...</div>
});

const userProfile = {
    name: "Vibe Curator",
    level: 7,
    xp: 850,
    nextLevelXp: 1000,
    completedQuests: 23,
    badges: ["🎨", "🕶️", "🎵", "🌴"],
    socials: {
        instagram: "@heldy",
        twitter: "@heldy_io",
        tiktok: "@sidequester"
    }
};

export default function SideQuestsDashboard() {
    const [activeTab, setActiveTab] = useState<'quests' | 'map'>('quests');
    const [showProfile, setShowProfile] = useState(false);
    const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
    const [showSubmitModal, setShowSubmitModal] = useState(false);
    const [breadcrumbText, setBreadcrumbText] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const questList = useMemo(() => Object.values(QUESTS), []);

    const handleSubmitQuest = () => {
        setSubmitted(true);
        setTimeout(() => {
            setShowSubmitModal(false);
            setSubmitted(false);
            setBreadcrumbText('');
            setSelectedQuest(null);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-quest-deep text-quest-sand font-sans relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-quest-coral/15 rounded-full blur-[100px] animate-pulse-slow" />
                <div className="absolute -bottom-[30%] -left-[15%] w-[600px] h-[600px] bg-quest-teal/10 rounded-full blur-[120px] animate-pulse-slow-reverse" />
            </div>

            <div className="relative z-10 flex flex-col min-h-screen pb-24">
                {/* Header */}
                <header className="px-6 py-5 flex justify-between items-center border-b border-quest-sand/10 backdrop-blur-md sticky top-0 bg-quest-deep/60 z-30">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 gradient-bg rounded-xl flex items-center justify-center shadow-lg shadow-quest-coral/30">
                            <QrCode size={24} className="text-quest-deep" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h1 className="font-display font-black text-2xl tracking-tighter gradient-text leading-none">
                                SideQuests.io
                            </h1>
                            <p className="text-[10px] text-quest-teal font-bold uppercase tracking-widest mt-0.5">
                                MIAMI MUSIC WEEK 2026
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setShowProfile(true)}
                        className="w-12 h-12 rounded-full border-2 border-quest-teal bg-gradient-to-br from-quest-teal/20 to-quest-coral/20 flex items-center justify-center transition-all hover:scale-110 active:scale-95 relative"
                    >
                        <User size={22} className="text-quest-sand" />
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-quest-coral rounded-full border-2 border-quest-deep text-[8px] flex items-center justify-center text-quest-deep font-bold">
                            {userProfile.level}
                        </div>
                    </button>
                </header>

                {/* Stats Bar */}
                <div className="px-6 py-4 flex gap-3 overflow-x-auto scrollbar-hide no-scrollbar">
                    {[
                        { icon: <Trophy size={16} />, label: 'Parties', value: userProfile.completedQuests },
                        { icon: <Sparkles size={16} />, label: 'Vibes', value: userProfile.xp },
                        { icon: <MapPin size={16} />, label: 'Nearby', value: '15' }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex-1 min-w-[110px] glass-card rounded-2xl p-3.5 flex items-center gap-3 border-quest-teal/20"
                        >
                            <div className="w-9 h-9 bg-quest-teal/15 rounded-xl flex items-center justify-center text-quest-teal">
                                {stat.icon}
                            </div>
                            <div>
                                <div className="text-lg font-bold text-white leading-tight">{stat.value}</div>
                                <div className="text-[10px] text-quest-sand/60 font-medium uppercase tracking-wider">{stat.label === 'XP' ? 'Vibes' : stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View Toggle */}
                <div className="px-6 mb-6">
                    <div className="flex bg-quest-dark/60 backdrop-blur-sm rounded-2xl p-1.5 border border-quest-sand/10">
                        {[
                            { id: 'quests', icon: <List size={18} />, label: 'Events' },
                            { id: 'map', icon: <Map size={18} />, label: 'Festival Map' }
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as 'quests' | 'map')}
                                className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all duration-300 ${activeTab === tab.id
                                    ? 'bg-quest-coral text-white shadow-lg shadow-quest-coral/20'
                                    : 'text-quest-sand/60 hover:text-quest-sand'
                                    }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <main className="px-6 flex-1">
                    <AnimatePresence mode="wait">
                        {activeTab === 'quests' ? (
                            <motion.div
                                key="quests"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex flex-col gap-4"
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="font-display font-bold text-xl text-white">MMW '26 Events</h2>
                                    <span className="text-[11px] font-bold text-quest-teal bg-quest-teal/20 px-3 py-1 rounded-full border border-quest-teal/30">
                                        {questList.length} nearby
                                    </span>
                                </div>

                                {questList.map((quest, index) => (
                                    <motion.div
                                        key={quest.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        onClick={() => setSelectedQuest(quest)}
                                        className="glass-card rounded-3xl p-5 border-quest-teal/10 hover:border-quest-coral/40 transition-all active:scale-[0.98] cursor-pointer group"
                                    >
                                        <div className="flex gap-4">
                                            <div className="w-16 h-16 bg-gradient-to-br from-quest-coral/20 to-quest-teal/20 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                                                {quest.difficulty === 'Hard' ? '🔥' : quest.difficulty === 'Medium' ? '💎' : '🌟'}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start gap-2">
                                                    <h3 className="font-bold text-white text-base leading-tight truncate group-hover:text-quest-coral transition-colors">
                                                        {quest.title}
                                                    </h3>
                                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter ${quest.difficulty === 'Hard' ? 'bg-quest-coral text-quest-deep' :
                                                        quest.difficulty === 'Medium' ? 'bg-quest-teal text-quest-deep' :
                                                            'bg-quest-sand/30 text-quest-sand'
                                                        }`}>
                                                        {quest.difficulty}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs text-quest-sand/60 mt-1 mb-3">
                                                    <MapPin size={12} className="text-quest-teal" />
                                                    {quest.location.name}
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-xs font-bold text-quest-teal">
                                                        🎁 {quest.xp} VIBES + {quest.difficulty === 'Hard' ? 'NFT Badge' : 'Token'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Show recent breadcrumb if exists */}
                                        {BREADCRUMBS.find(b => b.questId === quest.id) && (
                                            <div className="mt-4 pt-4 border-t border-quest-sand/5">
                                                <div className="flex items-center gap-1.5 text-[10px] text-quest-teal font-bold mb-1.5 uppercase tracking-widest">
                                                    <MessageCircle size={10} />
                                                    Fresh Intel
                                                </div>
                                                <p className="text-[12px] text-quest-sand/70 italic leading-relaxed line-clamp-2">
                                                    "{BREADCRUMBS.find(b => b.questId === quest.id)?.content}"
                                                </p>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="map"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="h-[calc(100vh-380px)] min-h-[400px] glass-card rounded-3xl overflow-hidden border-quest-teal/30 z-0"
                            >
                                <LeafletMap quests={questList} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>

            {/* Nav Overlay for Bottom Bar */}
            <nav className="fixed bottom-0 left-0 right-0 bg-quest-deep/80 backdrop-blur-2xl border-t border-quest-teal/20 px-6 pt-3 pb-8 flex justify-around items-center z-50">
                {[
                    { icon: <QrCode size={22} />, label: 'Scan', color: 'gradient' },
                    { icon: <MapPin size={22} />, label: 'Explore', active: true },
                    { icon: <Trophy size={22} />, label: 'Rewards' },
                    { icon: <User size={22} />, label: 'Profile', onClick: () => setShowProfile(true) }
                ].map((item, i) => (
                    <button
                        key={i}
                        onClick={item.onClick}
                        className={`flex flex-col items-center gap-1 transition-all active:scale-95 ${item.active ? 'text-quest-teal' : 'text-quest-sand/50'
                            }`}
                    >
                        {item.color === 'gradient' ? (
                            <div className="w-14 h-14 gradient-bg rounded-full flex items-center justify-center -mt-10 border-4 border-quest-deep shadow-xl shadow-quest-coral/40">
                                <QrCode size={28} className="text-quest-deep" strokeWidth={2.5} />
                            </div>
                        ) : (
                            <div className={`p-1 ${item.active ? 'text-quest-teal scale-110' : ''}`}>
                                {item.icon}
                            </div>
                        )}
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${item.color === 'gradient' ? 'mt-1' : ''}`}>
                            {item.label}
                        </span>
                    </button>
                ))}
            </nav>

            {/* Quest Detail Modal */}
            <AnimatePresence>
                {selectedQuest && !showSubmitModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-quest-deep/95 z-[100] flex items-end justify-center p-0"
                        onClick={() => setSelectedQuest(null)}
                    >
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="w-full max-w-lg bg-gradient-to-b from-quest-dark to-quest-deep rounded-t-[40px] p-8 pt-4 max-h-[90vh] overflow-y-auto no-scrollbar"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="w-12 h-1.5 bg-quest-sand/20 rounded-full mx-auto mb-8" />

                            <div className="flex items-center gap-6 mb-8">
                                <div className="w-20 h-20 bg-gradient-to-br from-quest-coral/30 to-quest-teal/30 rounded-3xl flex items-center justify-center text-4xl shadow-xl shadow-quest-teal/10">
                                    {selectedQuest.difficulty === 'Hard' ? '🔥' : '💎'}
                                </div>
                                <div>
                                    <h2 className="font-display font-black text-2xl text-white leading-tight">
                                        {selectedQuest.title}
                                    </h2>
                                    <div className="flex items-center gap-2 text-quest-sand/60 text-sm mt-1">
                                        <MapPin size={16} className="text-quest-teal" />
                                        {selectedQuest.location.name}
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-quest-teal/10 border border-quest-teal/20 p-4 rounded-2xl">
                                    <div className="text-[10px] text-quest-teal font-black uppercase tracking-widest mb-1">Stash</div>
                                    <div className="text-white font-bold">{selectedQuest.xp} VIBES + {selectedQuest.difficulty === 'Hard' ? 'Rare Access' : 'Pass'}</div>
                                </div>
                                <div className="bg-quest-coral/10 border border-quest-coral/20 p-4 rounded-2xl">
                                    <div className="text-[10px] text-quest-coral font-black uppercase tracking-widest mb-1">Difficulty</div>
                                    <div className="text-white font-bold">{selectedQuest.difficulty}</div>
                                </div>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-quest-teal font-black text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                                    <Clock size={14} /> Mission Steps
                                </h3>
                                <div className="space-y-3">
                                    {selectedQuest.steps.map((step, i) => (
                                        <div key={i} className="flex items-center gap-4 bg-quest-deep/50 p-4 rounded-xl border border-white/5">
                                            <div className="w-6 h-6 rounded-full bg-quest-dark border border-quest-sand/20 flex items-center justify-center text-[10px] font-bold text-quest-sand">
                                                {i + 1}
                                            </div>
                                            <p className="text-quest-sand text-sm">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={() => setShowSubmitModal(true)}
                                className="w-full py-5 gradient-bg rounded-2xl text-quest-deep font-black text-lg shadow-xl shadow-quest-coral/30 active:scale-95 transition-all flex items-center justify-center gap-3"
                            >
                                <Camera size={24} strokeWidth={2.5} />
                                CHECK IN
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Submit Modal */}
            <AnimatePresence>
                {showSubmitModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-quest-deep/98 z-[200] flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="w-full max-w-sm glass-card rounded-[32px] p-8 relative overflow-hidden"
                        >
                            <button
                                onClick={() => setShowSubmitModal(false)}
                                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 text-quest-sand hover:bg-white/10"
                            >
                                <X size={20} />
                            </button>

                            {!submitted ? (
                                <div className="flex flex-col">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-quest-teal/20 to-quest-coral/20 flex items-center justify-center text-4xl mx-auto mb-6">
                                        📸
                                    </div>
                                    <h2 className="text-2xl font-black text-white text-center mb-2">Vibe Check</h2>
                                    <p className="text-quest-sand/60 text-center text-sm mb-8">Share the moment and drop a pin for the crew.</p>

                                    <div className="border-2 border-dashed border-quest-teal/30 rounded-2xl p-10 flex flex-col items-center gap-3 cursor-pointer hover:bg-quest-teal/5 transition-colors mb-6 group">
                                        <Plus size={32} className="text-quest-teal group-hover:scale-110 transition-transform" />
                                        <span className="text-quest-teal font-bold text-sm">Upload Photo</span>
                                    </div>

                                    <div className="mb-8">
                                        <label className="text-[10px] text-quest-teal font-black uppercase tracking-widest block mb-2">Spill the Tea 💬</label>
                                        <textarea
                                            value={breadcrumbText}
                                            onChange={e => setBreadcrumbText(e.target.value)}
                                            placeholder="Who's playing? How's the line?"
                                            className="w-full bg-quest-deep/50 border border-white/10 rounded-xl p-4 text-quest-sand text-sm focus:outline-none focus:border-quest-teal h-24 resize-none"
                                        />
                                    </div>

                                    <button
                                        onClick={handleSubmitQuest}
                                        className="w-full py-4 gradient-bg rounded-xl text-quest-deep font-black text-base shadow-lg shadow-quest-coral/20 active:scale-95 transition-all"
                                    >
                                        VERIFY VIBE
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center py-8 text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-24 h-24 rounded-full bg-gradient-to-br from-quest-teal to-quest-coral flex items-center justify-center text-quest-deep mb-8 animate-glow"
                                    >
                                        <Check size={48} strokeWidth={4} />
                                    </motion.div>
                                    <h2 className="text-3xl font-black text-white mb-2">Vibe Verified!</h2>
                                    <p className="text-quest-teal font-bold text-xl mb-8">+{selectedQuest?.xp} VIBES</p>

                                    <div className="flex gap-4">
                                        {[<Instagram key="i" />, <Twitter key="t" />, <Send key="s" />].map((icon, i) => (
                                            <button key={i} className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-quest-sand hover:bg-quest-coral hover:text-white transition-all">
                                                {icon}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Profile Drawer */}
            <AnimatePresence>
                {showProfile && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-quest-deep/95 z-[150] flex justify-end"
                        onClick={() => setShowProfile(false)}
                    >
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="w-full max-w-sm bg-gradient-to-b from-quest-dark to-quest-deep h-full p-8 overflow-y-auto no-scrollbar"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowProfile(false)}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-quest-sand mb-8 hover:bg-white/10 shadow-lg"
                            >
                                <X size={20} />
                            </button>

                            <div className="flex flex-col items-center mb-10">
                                <div className="relative mb-4">
                                    <div className="w-28 h-28 rounded-full border-4 border-quest-teal p-1">
                                        <div className="w-full h-full rounded-full bg-gradient-to-br from-quest-coral/20 to-quest-teal/20 flex items-center justify-center text-quest-sand">
                                            <User size={50} />
                                        </div>
                                    </div>
                                    <button className="absolute bottom-1 right-1 w-9 h-9 bg-quest-coral rounded-full border-2 border-quest-dark flex items-center justify-center text-quest-deep shadow-lg hover:scale-110 transition-transform">
                                        <Camera size={18} strokeWidth={2.5} />
                                    </button>
                                </div>
                                <h2 className="text-2xl font-black text-white">{userProfile.name}</h2>
                                <div className="mt-2 px-4 py-1.5 gradient-bg rounded-full flex items-center gap-2 text-quest-deep font-black text-xs">
                                    <Sparkles size={14} /> LEVEL {userProfile.level}
                                </div>
                            </div>

                            {/* XP Progress */}
                            <div className="glass-card rounded-2xl p-6 mb-8 border-quest-teal/20">
                                <div className="flex justify-between items-end mb-3">
                                    <div className="text-[10px] text-quest-sand/60 font-black uppercase tracking-widest">Growth Progress</div>
                                    <div className="text-quest-teal font-black text-sm">{userProfile.xp} / {userProfile.nextLevelXp} VIBES</div>
                                </div>
                                <div className="h-2.5 bg-quest-deep/50 rounded-full overflow-hidden border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(userProfile.xp / userProfile.nextLevelXp) * 100}%` }}
                                        className="h-full gradient-bg"
                                    />
                                </div>
                            </div>

                            {/* Badges */}
                            <div className="mb-10">
                                <h3 className="text-white font-black text-sm uppercase tracking-widest mb-4">Festival Passes</h3>
                                <div className="grid grid-cols-4 gap-3">
                                    {userProfile.badges.map((badge, i) => (
                                        <motion.div
                                            key={i}
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            className="aspect-square glass-card rounded-xl flex items-center justify-center text-2xl border-white/5"
                                        >
                                            {badge}
                                        </motion.div>
                                    ))}
                                    <div className="aspect-square bg-white/5 rounded-xl border border-dashed border-white/10 flex items-center justify-center">
                                        <Plus size={20} className="text-white/20" />
                                    </div>
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-10">
                                <div className="glass-card rounded-2xl p-5 border-quest-coral/20 text-center">
                                    <div className="text-3xl font-black text-quest-coral mb-1">{userProfile.completedQuests}</div>
                                    <div className="text-[9px] text-quest-sand/60 font-black uppercase tracking-tighter">Guestlists Made</div>
                                </div>
                                <div className="glass-card rounded-2xl p-5 border-quest-teal/20 text-center">
                                    <div className="text-3xl font-black text-quest-teal mb-1">{userProfile.badges.length}</div>
                                    <div className="text-[9px] text-quest-sand/60 font-black uppercase tracking-tighter">VIP Access</div>
                                </div>
                            </div>

                            {/* Socials */}
                            <div className="space-y-3">
                                {[
                                    { icon: <Instagram size={18} />, name: 'Instagram', handle: userProfile.socials.instagram, color: '#E1306C' },
                                    { icon: <Twitter size={18} />, name: 'Twitter', handle: userProfile.socials.twitter, color: '#1DA1F2' }
                                ].map((social, i) => (
                                    <div key={i} className="flex items-center gap-4 glass-card p-4 rounded-xl border-white/5 hover:border-white/20 transition-colors cursor-pointer group">
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: `${social.color}20`, color: social.color }}>
                                            {social.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-[10px] text-quest-sand/40 font-bold uppercase">{social.name}</div>
                                            <div className="text-white font-bold text-sm tracking-tight">{social.handle}</div>
                                        </div>
                                        <ChevronRight size={18} className="text-white/20 group-hover:text-white transition-colors" />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
