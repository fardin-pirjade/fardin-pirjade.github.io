---
title: RoboCore S3 robot controller
where: Personal project
summary: A 4-layer ESP32-S3 controller that puts everything a mobile robot needs on one board, with protected multi-rail power, motor, servo and sensor I/O.
tech: ESP32-S3, 4-layer PCB, KiCad, INA219, MPU6050
cats: [pcb, robotics]
order: 8
photoHint: PCB render
cover: /images/projects/robot-control-pcb/board-3d.webp
coverAlt: 3D render of the RoboCore S3 board in KiCad
gallery:
  - src: /images/projects/robot-control-pcb/pcb-layout.webp
    caption: PCB layout
links:
  - label: Source on GitHub
    url: https://github.com/fardin-pirjade/RoboCore-S3
---

Most robot builds are a stack of separate modules, loose wiring and several power supplies, and power problems such as brown-outs, reversed batteries and stalled servos cause most failures. **RoboCore S3** puts everything on one protected board.

## What's on the board

- **ESP32-S3** (16 MB flash, 8 MB PSRAM) with Wi-Fi and BLE.
- **Protected power input:** 12 V LiPo through an XT30, a 10 A fuse, an IRF4905 reverse-polarity MOSFET and an SMBJ18A TVS diode.
- **Four rails** on a **split power plane:** 12 V for motors, 6.5 V for servos, 5 V for logic and 3.3 V for sensors. The 6.5 V, 5 V and 3.3 V rails each have their own buck converter, so servo spikes never reset the controller.
- **Four servo ports**, each with its own **polyfuse**, plus a motor driver header.
- **Sensing:** MPU6050 IMU, two INA219 current monitors, two encoder ports and battery voltage.
- **Expansion and I/O:** four I2C ports, two UARTs, an analog port, OLED, two WS2812B LEDs, a buzzer and buttons.

## Design choices

- **4-layer stack-up:** wide copper power zones on an inner layer and a solid ground plane cut voltage drop and motor noise.
- **Through-hole parts and plug-in modules**, so the board is easy to assemble, repair and use for teaching robotics.
