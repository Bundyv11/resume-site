---
title: "ATmega328P timer programming"
breaker: "Microcontroller"
tag: "Coursework"
context: "Coursework, Chiang Mai University, 2024–2026"
summary: "Register-level timer and I/O programming in C on an Arduino Uno (ATmega328P, 16 MHz)."
order: 5
figures: [pins]
---

## Background

Coursework labs on an Arduino Uno (ATmega328P, 16 MHz). Timers and I/O ports were configured directly through registers, without Arduino library functions.

## Implementation

- Timer0 in CTC mode as a 1 ms time base (16 MHz ÷ 64 ÷ 250 = 1 kHz).
- Timer1 for an exact 1 s period (16 MHz ÷ 1024 ÷ 15,625).
- Pin D10 blinks at 1 Hz. Pin D13 steps from 5 Hz down to 1 Hz, one step per second.
- 4-digit display driven through two 74HC595 shift registers, showing the current frequency.
- All tasks run in one main loop that polls the timer flags, with a separate counter for each task.
- Other labs: button debouncing, a countdown timer implemented as a state machine and a UART command interface at 9600 baud.
