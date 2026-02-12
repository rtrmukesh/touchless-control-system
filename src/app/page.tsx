'use client';

import React, { useRef, useState } from 'react';
import Camera from '@/components/Camera';
import GestureOverlay from '@/components/GestureOverlay';
import { Power, Settings, Move, MousePointer2, ChevronUp, ChevronDown, ZoomIn, Hand, Camera as CameraIcon } from 'lucide-react';
import Layout from '@/components/Layout';

function GestureCard({ icon, name, action }: { icon: React.ReactNode, name: string, action: string }) {
    return (
        <div className="bg-black/30 p-4 rounded-xl border border-white/5 flex flex-col items-center text-center gap-2">
            <div className="text-blue-400 mb-1">{icon}</div>
            <div className="font-semibold text-sm">{name}</div>
            <div className="text-xs text-gray-500">{action}</div>
        </div>
    )
}

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [showCamera, setShowCamera] = useState(true);

  return (
    <Layout>
      <div className="relative min-h-screen p-8 pb-32 font-sans">
        
        {/* Header */}
        <header className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
                Touchless Control System
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto">
                Control this webpage using hand gestures. Enable the camera below to start.
            </p>
        </header>

        {/* Camera Container */}
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-2 md:gap-4 pointer-events-auto">
            
            {/* Camera Feed - Smaller on mobile */}
            <div className={`transition-all duration-300 ease-in-out overflow-hidden rounded-xl border border-white/10 shadow-2xl bg-black ${showCamera ? 'w-32 h-20 md:w-64 md:h-36 opacity-100' : 'w-0 h-0 opacity-0'}`}>
                {isEnabled && (
                    <Camera ref={videoRef} className="w-full h-full object-cover" />
                )}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 bg-neutral-900 border border-white/10 p-1.5 md:p-2 rounded-full shadow-lg backdrop-blur-md">
                <button 
                    onClick={() => setIsEnabled(!isEnabled)}
                    className={`p-2 md:p-3 rounded-full transition-all ${isEnabled ? 'bg-red-500 hover:bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                    title={isEnabled ? "Disable Gestures" : "Enable Gestures"}
                >
                    <Power className="w-4 h-4 md:w-5 md:h-5" />
                </button>

                <button 
                    onClick={() => setShowCamera(!showCamera)}
                    className="p-2 md:p-3 rounded-full bg-neutral-800 hover:bg-neutral-700 text-gray-300 transition-colors"
                    title="Toggle Camera View"
                >
                    <Settings className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                
                <div className="pl-3 pr-4 text-xs font-medium text-gray-400 border-l border-white/10">
                    {isEnabled ? 'System Active' : 'System Paused'}
                </div>
            </div>
        </div>

        {/* Gesture Overlay (Invisible logic layer + Canvas) */}
        {isEnabled && (
            <GestureOverlay videoRef={videoRef} enabled={isEnabled} />
        )}

        {/* Demo Content for testing */}
        <div className="max-w-4xl mx-auto space-y-12">
            
            <section className="bg-neutral-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Hand className="text-yellow-400" /> Gesture Guide
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <GestureCard icon={<MousePointer2 />} name="Cursor Control" action="Point Index Finger" />
                    <GestureCard icon={<ChevronUp />} name="Scroll Up" action="Open Palm" />
                    <GestureCard icon={<ChevronDown />} name="Scroll Down" action="Two Fingers" />
                    <GestureCard icon={<Hand className="scale-x-[-1]" />} name="Click" action="Close Fist" />
                    <GestureCard icon={<ZoomIn />} name="Zoom" action="Pinch (Thumb+Index)" />
                    <GestureCard icon={<Move />} name="Navigate" action="Swipe Hand" />
                </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 rounded-2xl p-8 h-64 flex flex-col justify-center items-center text-center">
                    <h3 className="text-xl font-bold mb-2">Scroll Testing Area</h3>
                    <p className="text-indigo-200">Use Open Palm and Two Fingers gestures to scroll this page up and down.</p>
                </div>
                
                <div className="bg-gradient-to-br from-emerald-900/40 to-teal-900/40 border border-emerald-500/20 rounded-2xl p-8 h-64 flex flex-col justify-center items-center text-center">
                    <button 
                        onClick={() => alert("Button Clicked!")}
                        className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold shadow-lg transition-transform hover:scale-105 active:scale-95"
                    >
                        Try Clicking Me
                    </button>
                    <p className="mt-4 text-emerald-200 text-sm">Close your fist to simulate a click</p>
                </div>
            </section>

            {/* Long content to force scrolling */}
            <section className="space-y-6 opacity-50">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-32 bg-neutral-800/30 rounded-lg w-full" />
                ))}
            </section>
        </div>

      </div>
    </Layout>
  );
}
