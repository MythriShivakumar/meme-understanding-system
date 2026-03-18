import React from 'react';
import { motion } from 'framer-motion';
import { Info, HelpCircle, Sparkles, MessageCircle, Clock } from 'lucide-react';

const MemeResults = ({ data }) => {
    if (!data) return null;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 w-full max-w-5xl mx-auto"
        >
            {/* Summary Card */}
            <motion.div variants={item} className="col-span-1 md:col-span-2 bg-gradient-to-br from-primary/20 via-white/5 to-secondary/20 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="text-primary w-6 h-6" />
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">The Lowdown</h2>
                </div>
                <p className="text-xl text-gray-200 leading-relaxed mb-6 italic">"{data.meme_summary}"</p>
                <div className="flex flex-wrap gap-4 text-sm">
                    <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                        <Info className="w-4 h-4 text-primary" />
                        <span className="text-gray-400">Template:</span>
                        <span className="font-semibold text-white">{data.template_detected}</span>
                    </div>
                    <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-secondary" />
                        <span className="text-gray-400">Origin:</span>
                        <span className="font-semibold text-white">{data.origin}</span>
                    </div>
                </div>
            </motion.div>

            {/* Explanation Section */}
            <motion.div variants={item} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                    <MessageCircle className="text-accent w-6 h-6" />
                    <h3 className="text-xl font-bold">Gen-Z Translation</h3>
                </div>
                <div className="prose prose-invert max-w-none">
                    <p className="text-gray-300 leading-relaxed text-lg">
                        {data.funny_explanation}
                    </p>
                </div>
            </motion.div>

            {/* Slang Breakdown */}
            <motion.div variants={item} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                    <HelpCircle className="text-primary w-6 h-6" />
                    <h3 className="text-xl font-bold">Slang Glossary</h3>
                </div>
                <div className="space-y-4">
                    {data.slang_breakdown.map((slang, idx) => {
                        const [term, meaning] = slang.split(':');
                        return (
                            <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group">
                                <span className="font-bold text-primary mr-2 group-hover:scale-110 inline-block transition-transform">{term}</span>
                                <span className="text-gray-400 text-sm">{meaning}</span>
                            </div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Interpretations */}
            <motion.div variants={item} className="col-span-1 md:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] shadow-xl mb-12">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    6/7 Interpretations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {data.interpretations.map((interp, idx) => (
                        <div key={idx} className="p-6 bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/5 hover:bg-white/10 transition-all duration-300">
                            <span className="text-primary font-bold block mb-2 cursor-default">#{idx + 1}</span>
                            <p className="text-gray-300 text-sm leading-relaxed">{interp}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );
};

export default MemeResults;
