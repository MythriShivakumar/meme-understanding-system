import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, History, Github } from 'lucide-react';
import MemeUploader from './components/MemeUploader';
import MemeResults from './components/MemeResults';

const API_URL = 'http://localhost:8000';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (file) => {
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API_URL}/analyze-meme`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err) {
      console.error('Upload failed:', err);
      setError('Failed to analyze meme. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 blur-[120px] rounded-full animate-pulse [animation-delay:1s]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            MEME.AI
          </h1>
        </div>
        <div className="flex gap-6 items-center">
          <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-2">
            <History className="w-4 h-4" /> History
          </button>
          <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 px-8 pt-20 pb-20 max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            Stop guessing, <br />
            <span className="text-primary italic">start understanding.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium">
            AI-powered meme analysis using OCR, RAG, and GPT-4o. <br />
            No cap, we reveal the deep lore behind every template.
          </p>
        </motion.div>

        <MemeUploader onUpload={handleUpload} isLoading={loading} />

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mt-8 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 font-medium"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <MemeResults data={result} />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 text-center text-gray-500 text-sm">
        <p>© 2026 Meme Understanding System. Built with ✨ Gen-Z Energy ✨</p>
      </footer>
    </div>
  );
}

export default App;
