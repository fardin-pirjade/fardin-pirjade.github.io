---
title: Portable air quality monitor
where: Vayugna Labs internship
summary: Tracks 9 air quality parameters on a single ESP32-S3 board for about ₹5,000 in parts, compared with ₹18,000 to ₹33,000 for commercial monitors.
tech: ESP32-S3, SEN63C, SGP41
cats: [iot, pcb]
featured: true
order: 1
photoHint: assembled monitor and PCB
cover: /images/projects/air-quality-monitor/enclosure-render.webp
coverAlt: 3D render of the Air Calibre monitor board above its enclosure
gallery:
  - src: /images/projects/air-quality-monitor/board-3d.webp
    caption: Component side with the ESP32-S3 module, USB-C and sensor connector
  - src: /images/projects/air-quality-monitor/board-top.webp
    caption: Top side with the buttons, buzzer and status LEDs
  - src: /images/projects/air-quality-monitor/pcb-layout.webp
    caption: PCB layout
---

## The problem

Commercial monitors that measure many air parameters cost **₹18,000 to ₹33,000**. The goal was a portable, open-source monitor that measures the same range for a fraction of that.

## What I designed

**Air Calibre** is a single-PCB monitor built around an **ESP32-S3** that tracks **9 parameters**:

- **PM1.0 to PM10** particulates, **NDIR CO₂**, **VOC**, **NOx**, temperature and humidity.
- Sensors: Sensirion **SEN63C** and **SGP41**.
- A **low-noise 3.3 V supply** for the sensors.
- A **protected 18650 battery** with **dual USB-C** and **pogo-pin dock** charging.
- Buttons, a buzzer and status LEDs, sized to fit a compact enclosure.

The parts cost about **₹5,000** in total.
