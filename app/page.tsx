import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Code2, Cpu, Zap, Github } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/botlab-logo.png" alt="BotLab" width={40} height={40} className="h-10 w-10" />
            <span className="text-xl font-bold">BotLab</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </Link>
            <Link href="/playground">
              <Button>Try Playground</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-6">
            <Zap className="h-4 w-4" />
            <span>Code-Powered Robotics</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">Build Your Own Robot With Code</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
            Write JavaScript to control a virtual robot. Learn programming through interactive robotics simulation. No
            hardware required—just your creativity and code.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/playground">
              <Button size="lg" className="gap-2">
                <Code2 className="h-5 w-5" />
                Start Building
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Github className="h-5 w-5" />
              View on GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why BotLab?</h2>
          <p className="text-muted-foreground text-lg">Everything you need to learn robotics through code</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="p-6 bg-card border-border">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Code2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Write Real Code</h3>
            <p className="text-muted-foreground leading-relaxed">
              Use JavaScript to control your robot. Learn real programming concepts while building something fun.
            </p>
          </Card>
          <Card className="p-6 bg-card border-border">
            <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Cpu className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Visual Feedback</h3>
            <p className="text-muted-foreground leading-relaxed">
              See your robot come to life in real-time. Watch it move, turn, and interact based on your code.
            </p>
          </Card>
          <Card className="p-6 bg-card border-border">
            <div className="h-12 w-12 rounded-lg bg-chart-4/10 flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-chart-4" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Instant Execution</h3>
            <p className="text-muted-foreground leading-relaxed">
              Run your code instantly in the browser. No setup, no installation—just pure coding fun.
            </p>
          </Card>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">How It Works</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Write Your Robot Code</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Use our built-in code editor to write JavaScript. Control your robot with simple commands like{" "}
                  <code className="px-2 py-1 bg-muted rounded text-sm font-mono">robot.forward(100)</code> or{" "}
                  <code className="px-2 py-1 bg-muted rounded text-sm font-mono">robot.turn(90)</code>.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Run Your Code</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Click the run button and watch your robot execute your commands in real-time on the canvas. See
                  exactly how your code translates to robot movement.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Build a Real Robot</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ready for hardware? Download the Arduino code from our GitHub repository and upload it to your robot.
                  The <code className="px-2 py-1 bg-muted rounded text-sm font-mono">/robot-code</code> folder includes
                  everything you need to build a physical robot that responds to your commands.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Your Robot?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Start coding your robot today. No sign-up required, no installation needed. Just pure coding creativity.
          </p>
          <Link href="/playground">
            <Button size="lg" className="gap-2">
              <Code2 className="h-5 w-5" />
              Launch Playground
            </Button>
          </Link>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/botlab-logo.png" alt="BotLab" width={32} height={32} className="h-8 w-8" />
              <span className="font-semibold">BotLab</span>
            </div>
            <p className="text-sm text-muted-foreground">Build robots with code. Learn by doing.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
