---
title: Smart predictive maintenance
where: College team project
summary: Wireless sensor nodes watch motor vibration, temperature and current and flag faults before a breakdown. Presented as a paper at the International Conference on STEM, Dec 2025.
tech: ESP32-C3, ESP-NOW, ESP32, STM32
cats: [iot]
order: 4
photoHint: sensor node and gateway
cover: /images/projects/predictive-maintenance/final-system.webp
coverAlt: Edge gateway showing motor vibration, temperature and current next to a laptop running the live dashboard
gallery:
  - src: /images/projects/predictive-maintenance/prototype.webp
    caption: First prototype on stripboard, with a Tiva C LaunchPad and an ESP32
links:
  - label: Source on GitHub
    url: https://github.com/fardin-pirjade/Smart-Predictive-Maintenance-System
---

A low-cost industrial IoT system that monitors a motor's **vibration, temperature and current** and flags faults before they cause a breakdown. It was tested on a DC motor rig and **presented as a paper at the International Conference on STEM (Dec 2025)**.

## Final system

- **ESP32-C3 sensor nodes** in 3D-printed housings mount on DC gear motors and read vibration (MPU6050), temperature (TMP117) and current (INA219).
- The nodes send their readings over **ESP-NOW** to an **ESP32 + STM32 edge gateway**.
- The gateway shows live vibration (mm/s RMS), temperature and current on a **TFT display**, raises warnings such as *"Motor load increasing"* and sounds a buzzer.
- Data goes on to the cloud and the team's web dashboard for health scoring, anomaly alerts and trend forecasts.

## Prototype

The first version used a **TI Tiva C LaunchPad** and an **ESP32** on stripboard, with an accelerometer, temperature probe and current sensor. Status LEDs and a buzzer gave local alerts, and the ESP32 served a live dashboard showing Normal, Warning or Failed.
