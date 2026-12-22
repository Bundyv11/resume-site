---
title: "Charge indicator lamp supply"
breaker: "Charge lamp supply"
tag: "CMU F1 Club, 2025"
context: "Circuit design, CMU F1 Club go-kart, 2025"
summary: "Hand-built linear power supply for the charge indicator lamp, powered from the go-kart's 80 V battery bus."
order: 2
figures: [circuit]
story: circuit
---

## Background {@pack bus}

The go-kart battery pack is 80 V nominal and 88 V when fully charged. {@pack bus}

After each race, the judges check how quickly the vehicle discharges, using a green indicator lamp connected across the high-voltage bus. {@lamp bus}

The lamp needs a low, stable supply taken from the bus. {@all}

## Responsibilities {@all}

- Designed the lamp supply circuit.
- Assembled the circuit by hand at the venue.
- The rest of the battery system was designed by the team. {@pack}

## Circuit {@all}

- R1 (15 kΩ) feeds a 5.6 V zener diode, which sets the reference voltage. {@r1 zd}
- NPN transistor Q1, connected as an emitter follower, gives a 4.9 V output. {@q1 out}
- C1 filters the reference. {@c1}
- C2 smooths the output. {@c2}
- R2 limits the lamp current. {@r2 lamp}
- A linear design was used instead of a buck converter, which needs an inductor and is difficult to build by hand on site. {@r1 zd q1}
- The lamp is designed for up to 15 mA. {@r2 lamp}
- At that current Q1 dissipates up to 1.25 W, so it is mounted on a heatsink. {@q1}

| Value | Calculation |
|---|---|
| Current through R1: 5.49 mA {@r1} | (88 − 5.6) V ÷ 15 kΩ |
| Power in R1: 0.45 W (2 W part used) {@r1} | 82.4 V × 5.49 mA |
| Power in the zener: 0.03 W (1 W part used) {@zd} | 5.6 V × 5.49 mA |
| Output: 4.9 V {@q1 out} | 5.6 V − 0.7 V |
| Power in Q1, worst case: 1.25 W {@q1} | 83.1 V × 15 mA |

## Results {@lamp out}

The circuit operated as designed throughout the competition. {@all}

Lamp brightness stays constant as the bus voltage falls, and the lamp turns off only when the pack is fully discharged. {@lamp out}
