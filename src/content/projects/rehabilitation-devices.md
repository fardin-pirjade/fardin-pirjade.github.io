---
title: Rehabilitation devices
where: Medtech team, Technical Lead
summary: An exoskeleton, an NMES/TENS stimulator and a motion-tracking band that work together through one app, reviewed by 20+ physiotherapists.
tech: ESP32, CAN, EMG, IMU, BLE
cats: [medtech, robotics]
order: 3
photoHint: prototype on the bench
cover: /images/projects/rehabilitation-devices/rehab-1.webp
coverAlt: Testing a wearable rehabilitation device with its control electronics on the arm
gallery:
  - src: /images/projects/rehabilitation-devices/rehab-2.webp
    caption: Wearable brace with a motor-driven joint
---

As Technical Lead, I lead the hardware, firmware and product development for three rehabilitation devices. All three work together through **one app developed by our team**.

## The devices

- **Rehab exoskeleton:** a motor-driven arm exoskeleton that helps patients through their therapy movements, with real-time motor control over **CAN**, **EMG-based intent detection** and built-in safety limits.
- **Dual-channel NMES/TENS stimulator:** an electrical stimulator for muscles and nerves, with electrical isolation and safety interlocks, designed with reference to the **IEC 60601** medical device safety standards.
- **EMG integration:** muscle-signal (EMG) sensing, so the system can tell when a patient is trying to move.
- **Motion-tracking band:** a Bluetooth (BLE) wearable with an IMU and haptic feedback that tracks range of motion, reps and posture.

## Result

All three are working prototypes, reviewed by **20+ physiotherapists** across **7+ clinics and hospitals**.
