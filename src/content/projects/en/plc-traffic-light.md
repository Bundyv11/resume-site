---
title: "Four-way traffic light control on a PLC"
breaker: "PLC"
tag: "Coursework, 2026"
context: "Coursework, Mechatronics and Industrial Automation, Chiang Mai University, 2026"
summary: "Four-way traffic light with pedestrian signals and Auto and Manual modes, programmed in Unity Pro for a Schneider Modicon M340 and tested in the simulator. Group project; responsible for the HMI screen and part of the control logic."
order: 4
figures: [sfc]
---

## Background

Group course project to control a four-way intersection with pedestrian signals and Auto and Manual modes. Programmed in Unity Pro for a Schneider Modicon M340 and tested in the simulator only.

## Responsibilities

- Designed the HMI screen showing the intersection with moving vehicles and pedestrians.
- Wrote part of the control logic.

## Implementation

- Main sequence written in SFC. Each direction runs green for 12 s, pre-yellow for 3 s (green on, pedestrian lamp flashing), yellow for 3 s and all-red for 3 s.
- During rush hours (06:00–08:59 and 16:00–18:59) the green time is 20 s, based on the program's internal clock.
- Only one SFC step is active at a time, so only one direction can be green.
- Manual mode switches to a selected direction, always through all-red first.
- Ladder logic for the push buttons and pedestrian lamps. Structured Text for the clock, timing and countdown displays.

## Results

Cycle time is 84 s in normal hours and 116 s in rush hours.

## Other labs on the same PLC

Start/stop with a seal-in contact, forward/reverse motor control with an interlock, a star-delta starter, a counter and a fan speed selector.
