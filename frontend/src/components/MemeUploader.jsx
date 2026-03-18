import React, { useState, useRef } from 'react';
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MemeUploader = ({ onUpload, isLoading }) => {
    const [dragActive, setDragActive] = useState(false);
    const [preview, setPreview] = useState(null);
    const inputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
        };
        reader.readAsDataURL(file);
        onUpload(file);
    };

    const reset = () => {
        setPreview(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <AnimatePresence mode="wait">
                {!preview ? (
                    <motion.div
                        key="dropzone"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => inputRef.current.click()}
                        className={`relative group cursor-pointer p-12 border-2 border-dashed rounded-3xl transition-all duration-300 flex flex-col items-center justify-center gap-4 bg-white/5 backdrop-blur-md ${dragActive ? "border-primary bg-primary/10 shadow-[0_0_50px_rgba(59,130,246,0.3)]" : "border-white/20 hover:border-white/40 hover:bg-white/10"
                            }`}
                    >
                        <input
                            ref={inputRef}
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={handleChange}
                        />
                        <div className="p-4 bg-primary/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                            <Upload className="w-8 h-8 text-primary" />
                        </div>
                        <div className="text-center">
                            <p className="text-xl font-semibold mb-1">Drop the sauce here</p>
                            <p className="text-gray-400 text-sm">Image upload (primary)</p>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="preview"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/20 shadow-2xl"
                    >
                        <img src={preview} alt="Preview" className="w-full h-auto max-h-[500px] object-contain" />
                        <button
                            onClick={reset}
                            className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-md rounded-full hover:bg-black/80 transition-colors"
                        >
                            <X className="w-5 h-5 text-white" />
                        </button>
                        {isLoading && (
                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                                <p className="text-xl font-bold animate-pulse">Analyzing the vibes...</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MemeUploader;
