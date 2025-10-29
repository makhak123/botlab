"use client"

import { useEffect, useRef } from "react"

interface Command {
  type: string
  distance?: number
  degrees?: number
  color?: string
}

interface RobotCanvasProps {
  commands: Command[]
}

export function RobotCanvas({ commands }: RobotCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Robot state
    let x = canvas.width / 2
    let y = canvas.height / 2
    let angle = -90 // Start facing up
    let penDown = false
    let color = "#8b5cf6"

    // Draw grid
    ctx.strokeStyle = "#2a2a2a"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 50) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 50) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Execute commands
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    commands.forEach((cmd) => {
      switch (cmd.type) {
        case "forward":
        case "backward": {
          const distance = cmd.distance || 0
          const actualDistance = cmd.type === "backward" ? -distance : distance
          const newX = x + Math.cos((angle * Math.PI) / 180) * actualDistance
          const newY = y + Math.sin((angle * Math.PI) / 180) * actualDistance

          if (penDown) {
            ctx.strokeStyle = color
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(newX, newY)
            ctx.stroke()
          }

          x = newX
          y = newY
          break
        }
        case "turn":
          angle += cmd.degrees || 0
          break
        case "penDown":
          penDown = true
          break
        case "penUp":
          penDown = false
          break
        case "setColor":
          color = cmd.color || "#8b5cf6"
          break
      }
    })

    // Draw robot
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate((angle * Math.PI) / 180)

    // Robot body
    ctx.fillStyle = "#10b981"
    ctx.beginPath()
    ctx.arc(0, 0, 12, 0, Math.PI * 2)
    ctx.fill()

    // Robot direction indicator
    ctx.fillStyle = "#ffffff"
    ctx.beginPath()
    ctx.moveTo(12, 0)
    ctx.lineTo(6, -4)
    ctx.lineTo(6, 4)
    ctx.closePath()
    ctx.fill()

    ctx.restore()
  }, [commands])

  return <canvas ref={canvasRef} width={600} height={500} className="w-full border border-border rounded-lg" />
}
