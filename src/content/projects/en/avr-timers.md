---
title: "Timers on an ATmega328P"
breaker: "Microcontroller"
tag: "Coursework"
context: "Coursework, Chiang Mai University, 2024–2026"
summary: "Register-level timers on an Arduino Uno: a 1 ms tick, a 1 s clock, and pins that blink at set frequencies."
order: 5
figure: pins
---

## Problem

Course labs on an Arduino Uno, an ATmega328P at 16 MHz: blink LEDs at set rates, drive a 4-digit display and take commands over a serial port, by writing the timer and port registers directly instead of calling Arduino library functions.

## What I did

- Timer0 in CTC mode gives a 1 ms tick: 16 MHz ÷ 64 ÷ 250 = 1 kHz.
- Timer1 gives exactly 1 s: 16 MHz ÷ 1,024 ÷ 15,625.
- On that tick, pin D10 blinks at 1 Hz while D13 steps from 5 Hz down to 1 Hz, one step per second. A 4-digit display, driven bit by bit through two 74HC595 shift registers, shows the current frequency.
- Other labs: button debouncing, a countdown timer written as a state machine, and a command shell over UART at 9,600 baud.

## How I thought about it

Everything runs in one main loop that checks the timer flags, with one counter per task and no interrupts.

## Result

Two square waves from one 1 ms tick, with the display refreshed in between: 1 Hz on D10, and 5 Hz stepping down to 1 Hz on D13.

## What I'd do differently

Use interrupts for the tick, and the timer's own output pin for square waves, so display updates can't add jitter.
