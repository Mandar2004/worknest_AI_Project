import React, { useState } from 'react';
import { Camera, X, Box, Loader2 } from 'lucide-react';

const ARViewer = ({ product, onClose }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    // Simulate AR initialization delay
    React.useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    if (!product) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-4xl h-[80vh] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700">
                {/* Header */}
                <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
                    <div className="text-white">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Box size={20} className="text-secondary-400" />
                            {product.name}
                        </h3>
                        <p className="text-sm text-slate-300">AR Preview</p>
                    </div>
                    <button 
                        onClick={onClose}
                        className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* AR Viewport */}
                <div className="w-full h-full relative flex items-center justify-center bg-gradient-to-tr from-slate-900 to-slate-800">
                    {!isLoaded ? (
                        <div className="flex flex-col items-center justify-center text-white space-y-4">
                            <Loader2 size={40} className="animate-spin text-secondary-500" />
                            <p className="font-medium">Initializing Camera Setup...</p>
                        </div>
                    ) : (
                        <>
                            {/* Simulated Camera Feed Background (Blurred placeholder for demo) */}
                            <img 
                                src="https://images.unsplash.com/photo-1541888081601-52cfb6134b9e?q=80&w=1200" 
                                alt="Camera view preview" 
                                className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm mix-blend-luminosity"
                            />
                            
                            {/* 3D Object Overlay Simulation */}
                            <div className="relative z-10 p-12 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <img 
                                    src={product.image} 
                                    alt="3D object preview" 
                                    className="w-64 h-64 object-contain filter drop-shadow-2xl"
                                />
                                <div className="absolute inset-x-0 bottom-4 flex justify-center">
                                    <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs font-bold border border-white/10">
                                        Drag to rotate • Pinch to scale
                                    </div>
                                </div>
                            </div>

                            {/* Camera HUD Elements */}
                            <div className="absolute inset-0 pointer-events-none border-[1px] border-white/10 m-8 rounded-lg">
                                {/* Corners */}
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-secondary-500"></div>
                                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-secondary-500"></div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-secondary-500"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-secondary-500"></div>
                                
                                {/* Center reticle */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="w-4 h-4 border-2 border-white/30 rounded-full flex items-center justify-center">
                                        <div className="w-1 h-1 bg-secondary-500 rounded-full"></div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ARViewer;
