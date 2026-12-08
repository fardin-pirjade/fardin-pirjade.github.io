---
title: Berlin U-Bahn live tracker
where: Vayugna Labs internship
summary: A wall map that lights up trains in real time across 9 lines and 175 stations.
tech: ESP32-S3, 214 RGB LEDs
cats: [iot, pcb]
order: 5
photoHint: board layout render
cover: /images/projects/berlin-u-bahn-tracker/board-render.webp
coverAlt: Render of the Berlin U-Bahn map PCB with an LED at every station
gallery:
  - src: /images/projects/berlin-u-bahn-tracker/pcb-layout.webp
    caption: PCB layout, with the whole network routed as copper
---

A wall map of the Berlin U-Bahn that shows where trains are in real time, across **9 lines** and **175 stations**, using **214 RGB LEDs** driven by an ESP32-S3.

## What I designed

- **The PCB:** the map itself is the circuit board. Every station has its own LED, and the board carries the ESP32-S3, status LEDs for power, Wi-Fi, server and errors, and control buttons.
- **The firmware:** pulls live train positions from an **open transit API** over Wi-Fi, and adds a **clock**, **automatic brightness** and **power limiting** so all 214 LEDs run safely from **USB-C**.
