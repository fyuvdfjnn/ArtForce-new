"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"
import { cn } from "@/lib/utils"

interface SplitViewProps {
  left: React.ReactNode
  right: React.ReactNode
  className?: string
  defaultLeftWidth?: number // percentage, default 50
}

export function SplitView({ left, right, className, defaultLeftWidth = 50 }: SplitViewProps) {
  const [leftWidth, setLeftWidth] = React.useState(defaultLeftWidth)
  const [isDragging, setIsDragging] = React.useState(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  const handleMouseDown = React.useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return

      const containerRect = containerRef.current.getBoundingClientRect()
      const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100

      // Clamp between 20% and 80%
      const clampedWidth = Math.min(80, Math.max(20, newWidth))
      setLeftWidth(clampedWidth)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  return (
    <div
      ref={containerRef}
      className={cn("flex h-screen w-full bg-background text-foreground", className)}
    >
      {/* Left Panel */}
      <div
        className="bg-sidebar flex flex-col h-full overflow-hidden"
        style={{ width: `${leftWidth}%` }}
      >
        {left}
      </div>

      {/* Resizable Handle */}
      <div
        onMouseDown={handleMouseDown}
        className={cn(
          "relative w-2 flex items-center justify-center bg-border cursor-col-resize hover:bg-primary/20 transition-colors select-none",
          isDragging && "bg-primary/30"
        )}
      >
        <div className="z-10 flex h-6 w-4 items-center justify-center rounded-sm border bg-background shadow-sm">
          <GripVertical className="h-3 w-3 text-muted-foreground" />
        </div>
      </div>

      {/* Right Panel */}
      <div
        className="flex-1 flex flex-col h-full overflow-hidden"
      >
        {right}
      </div>
    </div>
  )
}
