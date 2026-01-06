"use client"

import { useEffect } from 'react'

export function LayoutReseter() {
    useEffect(() => {
        // Optional: Clear old layout keys if we want to force reset on fresh load during dev
        // localStorage.removeItem('react-resizable-panels:artforce-layout-v1')
    }, [])
    return null
}
