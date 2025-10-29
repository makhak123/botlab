/*
 * BotLab Robot Code - Arduino
 * 
 * This code is designed for a basic 2-wheel robot with:
 * - L298N Motor Driver
 * - 2 DC Motors
 * - Arduino Uno/Nano/Mega
 * 
 * Upload this code to your Arduino to control your robot!
 */

// Motor A connections (Right Motor)
const int motorA_IN1 = 9;
const int motorA_IN2 = 8;
const int motorA_EN = 10;

// Motor B connections (Left Motor)
const int motorB_IN3 = 7;
const int motorB_IN4 = 6;
const int motorB_EN = 5;

// Robot speed (0-255)
int robotSpeed = 200;

void setup() {
  // Initialize serial communication
  Serial.begin(9600);
  
  // Set all motor control pins as outputs
  pinMode(motorA_IN1, OUTPUT);
  pinMode(motorA_IN2, OUTPUT);
  pinMode(motorA_EN, OUTPUT);
  pinMode(motorB_IN3, OUTPUT);
  pinMode(motorB_IN4, OUTPUT);
  pinMode(motorB_EN, OUTPUT);
  
  // Turn off motors initially
  stopMotors();
  
  Serial.println("BotLab Robot Ready!");
  Serial.println("Commands: F=Forward, B=Backward, L=Left, R=Right, S=Stop");
}

void loop() {
  // Check if data is available from Serial
  if (Serial.available() > 0) {
    char command = Serial.read();
    
    switch(command) {
      case 'F':
      case 'f':
        moveForward();
        Serial.println("Moving Forward");
        break;
        
      case 'B':
      case 'b':
        moveBackward();
        Serial.println("Moving Backward");
        break;
        
      case 'L':
      case 'l':
        turnLeft();
        Serial.println("Turning Left");
        break;
        
      case 'R':
      case 'r':
        turnRight();
        Serial.println("Turning Right");
        break;
        
      case 'S':
      case 's':
        stopMotors();
        Serial.println("Stopped");
        break;
        
      default:
        Serial.println("Unknown command");
        break;
    }
  }
}

// Move robot forward
void moveForward() {
  // Right motor forward
  digitalWrite(motorA_IN1, HIGH);
  digitalWrite(motorA_IN2, LOW);
  analogWrite(motorA_EN, robotSpeed);
  
  // Left motor forward
  digitalWrite(motorB_IN3, HIGH);
  digitalWrite(motorB_IN4, LOW);
  analogWrite(motorB_EN, robotSpeed);
}

// Move robot backward
void moveBackward() {
  // Right motor backward
  digitalWrite(motorA_IN1, LOW);
  digitalWrite(motorA_IN2, HIGH);
  analogWrite(motorA_EN, robotSpeed);
  
  // Left motor backward
  digitalWrite(motorB_IN3, LOW);
  digitalWrite(motorB_IN4, HIGH);
  analogWrite(motorB_EN, robotSpeed);
}

// Turn robot left
void turnLeft() {
  // Right motor forward
  digitalWrite(motorA_IN1, HIGH);
  digitalWrite(motorA_IN2, LOW);
  analogWrite(motorA_EN, robotSpeed);
  
  // Left motor backward
  digitalWrite(motorB_IN3, LOW);
  digitalWrite(motorB_IN4, HIGH);
  analogWrite(motorB_EN, robotSpeed);
}

// Turn robot right
void turnRight() {
  // Right motor backward
  digitalWrite(motorA_IN1, LOW);
  digitalWrite(motorA_IN2, HIGH);
  analogWrite(motorA_EN, robotSpeed);
  
  // Left motor forward
  digitalWrite(motorB_IN3, HIGH);
  digitalWrite(motorB_IN4, LOW);
  analogWrite(motorB_EN, robotSpeed);
}

// Stop all motors
void stopMotors() {
  digitalWrite(motorA_IN1, LOW);
  digitalWrite(motorA_IN2, LOW);
  analogWrite(motorA_EN, 0);
  
  digitalWrite(motorB_IN3, LOW);
  digitalWrite(motorB_IN4, LOW);
  analogWrite(motorB_EN, 0);
}
