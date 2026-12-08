---
title: DhwaniCam acoustic camera
where: Personal project
summary: A 16-microphone acoustic camera that shows where sound comes from as a heat map. Designed end to end, from the PCB to the firmware and the beamforming software.
tech: ESP32-S3, 4-layer PCB, ESP-IDF, Python
cats: [pcb, iot]
order: 7
photoHint: 3D render of the array
cover: /images/projects/dhwanicam/heatmap-demo.webp
coverAlt: DhwaniCam heat map locating an air leak on a pipe and a noisy motor
video:
  src: /images/projects/dhwanicam/heatmap-demo.mp4
  caption: Heat-map demo, produced by the real signal-processing pipeline on a simulated scene
gallery:
  - src: /images/projects/dhwanicam/pcb-back.webp
    caption: 4-layer PCB, back side with all parts and routing
  - src: /images/projects/dhwanicam/pcb-front.webp
    caption: Front side, which faces the sound
  - src: /images/projects/dhwanicam/enclosure.webp
    caption: 3D-printable enclosure, exploded view
  - src: /images/projects/dhwanicam/array-geometry.webp
    caption: Why the microphones are not on a grid
links:
  - label: Source on GitHub
    url: https://github.com/fardin-pirjade/DhwaniCam
---

Finding a hissing air leak or a failing bearing in a noisy plant by ear is slow, and commercial acoustic cameras cost several lakh rupees. DhwaniCam targets about **₹6,000 in parts**.

## How it works

- **16 MEMS microphones** record at exactly the same time, driven by one shared clock.
- **Two ADAU7118 converters** turn them into 16-bit audio on one shared TDM line.
- An **ESP32-S3** captures the stream and sends it over Wi-Fi.
- A **Python host** runs delay-and-sum, MVDR and CLEAN-SC beamforming and draws the heat map.

## What I designed

- The full **schematic and 4-layer PCB** in KiCad, with all parts on the back so the bare front faces the sound.
- An **irregular microphone layout**, optimised so every "ghost" source stays at least 8.2 dB below the real one.
- **ESP-IDF firmware** for 16-channel capture and UDP streaming, a host viewer and a 3D-printable enclosure.

In simulation, it locates three sources to **within 5 mm** at 1 m.
