---
title: "ATmega328P timer programming"
breaker: "Microcontroller"
tag: "Coursework"
context: "Coursework, Chiang Mai University, 2024–2026"
summary: "Register-level timer and I/O programming in C on an Arduino Uno (ATmega328P, 16 MHz)."
order: 5
figures: [pins]
story: avr
---

## Background {@chip clock}

Coursework labs on an Arduino Uno (ATmega328P, 16 MHz). {@chip clock}

Timers and I/O ports were configured directly through registers, without Arduino library functions. {@t0 t1}

## Implementation {@all}

- Timer0 in CTC mode as a 1 ms time base (16 MHz ÷ 64 ÷ 250 = 1 kHz). {@clock t0}
- Timer1 for an exact 1 s period (16 MHz ÷ 1024 ÷ 15,625). {@clock t1}
- Pin D10 blinks at 1 Hz. {@d10}
- Pin D13 steps from 5 Hz down to 1 Hz, one step per second. {@d13}
- 4-digit display driven through two 74HC595 shift registers, showing the current frequency. {@disp}
- All tasks run in one main loop that polls the timer flags, with a separate counter for each task. {@loop}

## Other labs {@chip}

- Button debouncing.
- A countdown timer implemented as a state machine.
- A UART command interface at 9600 baud.
