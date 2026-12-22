---
title: "80 V in, 4.9 V out"
breaker: "Charge lamp supply"
tag: "CMU F1 Club, 2025"
context: "Circuit design, CMU F1 Club go-kart, 2025"
summary: "A hand-built linear supply that runs a green charge lamp from the go-kart's 80 V battery bus."
order: 1
figure: circuit
---

## Problem

The go-kart's battery runs at 80 V, 88 V when full. After a race, the judges check how quickly the vehicle discharges, so a green lamp across the high-voltage bus shows whether charge is still there. The lamp needs a low, steady voltage, so it needs its own supply from the bus.

## What I did

I designed the lamp supply and built it by hand at the venue. R1 feeds a 5.6 V zener diode, and an NPN transistor follows that reference to give 4.9 V. C1 keeps the reference quiet, C2 smooths the output, and R2 limits the lamp current. The rest of the battery system was the team's work.

## How I thought about it

A buck converter would waste less power, but it needs an inductor and is hard to build by hand on site. The lamp is designed for up to 15 mA, so a linear stage costs at most 1.25 W in the transistor, which a heatsink handles.

| Value | Working |
|---|---|
| Current through R1: 5.49 mA | (88 − 5.6) V ÷ 15 kΩ |
| Power in R1: 0.45 W, so a 2 W part | 82.4 V × 5.49 mA |
| Power in the zener: 0.03 W, so a 1 W part | 5.6 V × 5.49 mA |
| Output: 4.9 V | 5.6 V − 0.7 V |
| Power in Q1, worst case: 1.25 W | 83.1 V × 15 mA |

## Result

It worked as designed throughout the competition. The lamp keeps the same brightness while the bus voltage falls and goes out only when the charge is gone, so the judges can see clearly when the discharge is finished.

## What I'd do differently

Record the part numbers and measure the real lamp current. I no longer remember which transistor I used, and 15 mA is the design limit, not a measurement.
