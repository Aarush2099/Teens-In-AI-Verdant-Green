"use client"

import dynamic from "next/dynamic"

// Leaflet touches `window` on import, so the map views must only render in the browser.
const loading = () => <div className="flex h-[calc(100vh-57px)] items-center justify-center text-gray-500">Loading map…</div>

export const MapView = dynamic(() => import("@/map/MapComponent"), { ssr: false, loading })
export const DashboardView = dynamic(() => import("@/dashboard/DashboardComponenet"), { ssr: false, loading })
