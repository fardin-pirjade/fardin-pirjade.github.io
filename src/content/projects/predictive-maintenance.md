---
title: Smart predictive maintenance
where: Research project, 3-member team
summary: Wireless sensors watch a motor's vibration, temperature and current and warn before it breaks down. Presented as a paper at ICSTEMSD 2026.
tech: ESP32-C3, ESP-NOW, ESP32, STM32, cloud
cats: [iot]
order: 4
badge: Conference paper
photoHint: sensor node and gateway
cover: /images/projects/predictive-maintenance/final-system.webp
coverAlt: Edge gateway showing motor vibration, temperature and current next to a laptop running the live dashboard
gallery:
  - src: /images/projects/predictive-maintenance/prototype.webp
    caption: First prototype on stripboard, with a Tiva C LaunchPad and an ESP32
links:
  - label: Conference certificate (PDF)
    url: /certificates/icstemsd-2026-paper.pdf
  - label: Source on GitHub
    url: https://github.com/fardin-pirjade/Smart-Predictive-Maintenance-System
---

A low-cost industrial IoT system that monitors a motor's **vibration, temperature and current** and flags faults before they cause a breakdown. It was tested on a DC motor rig and **presented as a research paper at ICSTEMSD 2026**, the 4th International Conference on Science, Technology, Engineering and Mathematics for Sustainable Development (Atharva College of Engineering, March 2026).

## My role

In a team of three, I built the **sensing hardware**, the **firmware** and the **cloud setup**.

## How it works

- **ESP32-C3 sensor nodes** in 3D-printed housings mount on DC gear motors and measure vibration (MPU6050), temperature (TMP117) and current (INA219).
- The nodes send their readings over **ESP-NOW** to an **ESP32 + STM32 edge gateway**.
- The gateway shows live vibration (mm/s RMS), temperature and current on a **TFT display**, shows warnings such as *"Motor load increasing"* and sounds a buzzer.
- The data is sent to the **cloud**, where the team's web dashboard shows the health score, anomaly alerts and trend forecasts.

## Prototype

The first version used a **TI Tiva C LaunchPad** and an **ESP32** on stripboard, with an accelerometer, a temperature probe and a current sensor. Status LEDs and a buzzer gave local alerts, and the ESP32 served a live dashboard showing Normal, Warning or Failed.
