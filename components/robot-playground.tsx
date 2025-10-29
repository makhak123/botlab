"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Play, RotateCcw, Code2, Cpu } from "lucide-react"
import { RobotCanvas } from "@/components/robot-canvas"
import { CodeEditor } from "@/components/code-editor"
import Link from "next/link"
import Image from "next/image"

const defaultCode = `// Control your robot with code!
// Available commands:
// robot.forward(distance)
// robot.backward(distance)
// robot.turn(degrees)
// robot.penDown() / robot.penUp()
// robot.setColor(color)

robot.penDown()
robot.setColor('#8b5cf6')

// Draw a square
for (let i = 0; i < 4; i++) {
  robot.forward(100)
  robot.turn(90)
}

// Move to new position
robot.penUp()
robot.turn(45)
robot.forward(150)

// Draw a triangle
robot.penDown()
robot.setColor('#10b981')
for (let i = 0; i < 3; i++) {
  robot.forward(80)
  robot.turn(120)
}`

export function RobotPlayground() {
  const [code, setCode] = useState(defaultCode)
  const [commands, setCommands] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  const runCode = () => {
    setError(null)
    const commandList: any[] = []

    // Create a robot API that collects commands
    const robot = {
      forward: (distance: number) => commandList.push({ type: "forward", distance }),
      backward: (distance: number) => commandList.push({ type: "backward", distance }),
      turn: (degrees: number) => commandList.push({ type: "turn", degrees }),
      penDown: () => commandList.push({ type: "penDown" }),
      penUp: () => commandList.push({ type: "penUp" }),
      setColor: (color: string) => commandList.push({ type: "setColor", color }),
    }

    try {
      // Execute the user's code
      const func = new Function("robot", code)
      func(robot)
      setCommands(commandList)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    }
  }

  const reset = () => {
    setCommands([])
    setError(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/botlab-logo.png" alt="BotLab" width={32} height={32} className="h-8 w-8" />
            <span className="text-xl font-bold">BotLab</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button onClick={reset} variant="outline" size="sm" className="gap-2 bg-transparent">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button onClick={runCode} size="sm" className="gap-2">
              <Play className="h-4 w-4" />
              Run Code
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Code Editor */}
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Code Editor - Type Your Own Code</h2>
            </div>
            <CodeEditor value={code} onChange={setCode} />
            {error && (
              <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive font-mono">{error}</p>
              </div>
            )}
          </Card>

          {/* Robot Canvas */}
          <Card className="p-6 bg-card border-border">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-semibold">Robot Simulator</h2>
            </div>
            <RobotCanvas commands={commands} />
          </Card>
        </div>

        {/* Instructions */}
        <Card className="mt-6 p-6 bg-card border-border">
          <h3 className="text-lg font-semibold mb-3">Available Commands</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <code className="px-2 py-1 bg-muted rounded font-mono text-primary">robot.forward(distance)</code>
              <p className="text-muted-foreground mt-1">Move the robot forward by the specified distance</p>
            </div>
            <div>
              <code className="px-2 py-1 bg-muted rounded font-mono text-primary">robot.backward(distance)</code>
              <p className="text-muted-foreground mt-1">Move the robot backward by the specified distance</p>
            </div>
            <div>
              <code className="px-2 py-1 bg-muted rounded font-mono text-primary">robot.turn(degrees)</code>
              <p className="text-muted-foreground mt-1">Turn the robot by the specified degrees (positive = right)</p>
            </div>
            <div>
              <code className="px-2 py-1 bg-muted rounded font-mono text-primary">robot.penDown()</code>
              <p className="text-muted-foreground mt-1">Lower the pen to start drawing</p>
            </div>
            <div>
              <code className="px-2 py-1 bg-muted rounded font-mono text-primary">robot.penUp()</code>
              <p className="text-muted-foreground mt-1">Raise the pen to stop drawing</p>
            </div>
            <div>
              <code className="px-2 py-1 bg-muted rounded font-mono text-primary">robot.setColor(color)</code>
              <p className="text-muted-foreground mt-1">Set the drawing color (e.g., '#8b5cf6' or 'red')</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
