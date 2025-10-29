# BotLab Physical Robot Code

This folder contains Arduino code to control a real physical robot! Upload this code to your Arduino board to bring your robot to life.

## What You Need

### Hardware Components
- **Arduino Board** (Uno, Nano, or Mega)
- **L298N Motor Driver Module**
- **2x DC Motors** (for wheels)
- **Robot Chassis** (2-wheel or 4-wheel)
- **Battery Pack** (7.4V or 9V recommended)
- **Jumper Wires**
- **USB Cable** (to upload code)

### Wiring Diagram

Connect your components as follows:

**L298N Motor Driver to Arduino:**
- ENA → Pin 10 (PWM)
- IN1 → Pin 9
- IN2 → Pin 8
- IN3 → Pin 7
- IN4 → Pin 6
- ENB → Pin 5 (PWM)

**L298N to Motors:**
- OUT1 & OUT2 → Right Motor
- OUT3 & OUT4 → Left Motor

**Power:**
- Connect battery to L298N power input
- Connect Arduino GND to L298N GND

## How to Upload

1. **Install Arduino IDE**
   - Download from [arduino.cc](https://www.arduino.cc/en/software)

2. **Open the Code**
   - Open `botlab_robot.ino` in Arduino IDE

3. **Select Your Board**
   - Tools → Board → Select your Arduino model

4. **Select Port**
   - Tools → Port → Select your Arduino's COM port

5. **Upload**
   - Click the Upload button (→)
   - Wait for "Done uploading" message

## How to Control Your Robot

### Serial Monitor Control
1. Open Serial Monitor (Tools → Serial Monitor)
2. Set baud rate to 9600
3. Send commands:
   - `F` - Move Forward
   - `B` - Move Backward
   - `L` - Turn Left
   - `R` - Turn Right
   - `S` - Stop

### Bluetooth Control (Optional)
To add Bluetooth control:
1. Connect HC-05 Bluetooth module to Arduino
2. Use a Bluetooth terminal app on your phone
3. Send the same commands (F, B, L, R, S)

## Customization

### Adjust Speed
Change the `robotSpeed` variable (0-255):
\`\`\`cpp
int robotSpeed = 200; // Lower = slower, Higher = faster
\`\`\`

### Change Pin Numbers
If your wiring is different, update the pin definitions:
\`\`\`cpp
const int motorA_IN1 = 9;  // Change to your pin
const int motorA_IN2 = 8;  // Change to your pin
// ... etc
\`\`\`

### Add Sensors
You can add ultrasonic sensors, IR sensors, or line followers by:
1. Connecting sensor to Arduino pins
2. Reading sensor values in the loop
3. Making decisions based on sensor data

## Troubleshooting

**Robot doesn't move:**
- Check all wire connections
- Verify battery is charged
- Test motors directly with battery
- Check motor driver LED indicators

**Robot moves in wrong direction:**
- Swap the motor wires (IN1 with IN2, or IN3 with IN4)
- Or modify the code to reverse motor directions

**One motor doesn't work:**
- Check that motor's connections
- Test with a different motor
- Verify motor driver channel is working

## Next Steps

Once your robot is working, you can:
- Add obstacle avoidance with ultrasonic sensors
- Create line-following behavior with IR sensors
- Add LED lights for visual feedback
- Build autonomous navigation routines
- Connect to WiFi with ESP32 for remote control

## Support

For help and questions:
- Check Arduino forums
- Visit BotLab documentation
- Search for L298N motor driver tutorials

Happy building! 🤖
