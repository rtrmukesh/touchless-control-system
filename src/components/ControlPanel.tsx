'use client';

import React from 'react';

export default function ControlPanel() {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-white">
      <h2 className="text-sm font-semibold mb-2">Controls</h2>
      <div className="flex gap-4 text-xs">
         <div>Sensitivity: <input type="range" className="accent-blue-500" /></div>
         <label className="flex items-center gap-2">
             <input type="checkbox" defaultChecked /> Enable Gestures
         </label>
      </div>
    </div>
  )
}
