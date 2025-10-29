# BotLab - Build Your Own Robot With Code

BotLab is an interactive web platform where you can write JavaScript to control a virtual robot. Learn programming through hands-on robotics simulation—no hardware required!

**Plus:** Get real Arduino code to control physical robots! Check the `/robot-code` folder for code you can upload to your Arduino-based robot.

## Features

- **Write Real Code**: Use JavaScript to control your robot with intuitive commands
- **Visual Feedback**: Watch your robot execute commands in real-time on an HTML5 canvas
- **Instant Execution**: Run code directly in the browser with no setup required
- **Physical Robot Code**: Arduino code included for building real robots
- **Educational**: Perfect for learning programming concepts through interactive robotics

## Getting Started

### Web Simulator

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd botlab
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Physical Robot

Want to build a real robot? Check out the `/robot-code` folder for:
- Arduino code ready to upload
- Wiring diagrams and component lists
- Step-by-step setup instructions

## How to Use

### Web Simulator
1. Navigate to the Playground page
2. Write JavaScript code using the robot API commands
3. Click "Run Code" to execute your program
4. Watch your robot move and draw on the canvas

### Physical Robot
1. Follow the instructions in `/robot-code/README.md`
2. Upload the Arduino code to your board
3. Control your robot via Serial Monitor or Bluetooth

## Robot API Commands

### Web Simulator (JavaScript)
\`\`\`javascript
// Movement
robot.forward(distance)   // Move forward by specified pixels
robot.backward(distance)  // Move backward by specified pixels
robot.turn(degrees)       // Turn right (positive) or left (negative)

// Drawing
robot.penDown()          // Start drawing
robot.penUp()            // Stop drawing
robot.setColor(color)    // Set pen color (hex or named colors)
\`\`\`

### Physical Robot (Serial Commands)
\`\`\`
F - Move Forward
B - Move Backward
L - Turn Left
R - Turn Right
S - Stop
\`\`\`

## Example Code

### Web Simulator
\`\`\`javascript
// Draw a colorful square
robot.penDown()
robot.setColor('#8b5cf6')

for (let i = 0; i < 4; i++) {
  robot.forward(100)
  robot.turn(90)
}
\`\`\`

## Deployment

This project is built with Next.js and can be deployed to Vercel, Netlify, or any platform that supports Next.js applications.

### Deploy to Vercel

\`\`\`bash
npm run build
vercel deploy
\`\`\`

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS v4** - Utility-first styling
- **HTML5 Canvas** - Robot visualization
- **shadcn/ui** - UI component library
- **Arduino** - Physical robot control

## License

MIT License - feel free to use this project for learning and teaching!

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
