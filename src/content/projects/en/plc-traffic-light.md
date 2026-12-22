---
title: "A four-way traffic light on a PLC"
breaker: "PLC"
tag: "Coursework, 2026"
context: "Coursework, Mechatronics and Industrial Automation, Chiang Mai University, 2026"
summary: "A traffic light with pedestrian signals and Auto and Manual modes, programmed for a Modicon M340 in Unity Pro and run in the simulator."
order: 5
figure: ladder
---

## Problem

Control a four-way intersection with pedestrian signals and Auto and Manual modes, on a Schneider Modicon M340 programmed in Unity Pro. It ran in the simulator, not on hardware.

## What I did

- The sequence is an SFC chart. Each direction gets a green step of 12 s, a 3 s pre-yellow step with green still on while the pedestrian lamp flashes, then 3 s of yellow and 3 s of all-red before the next direction.
- At rush hours, 06:00–08:59 and 16:00–18:59, the green step is 20 s. The program keeps its own clock.
- Manual mode jumps to a chosen direction, always through all-red first.
- Ladder handles the buttons and pedestrian lamps; Structured Text handles the clock, the timing and the countdown displays. An operator screen shows the junction with moving cars and walkers.

Course labs on the same PLC: start/stop with a seal-in contact, motor forward/reverse with an interlock, a star-delta starter, a counter and a fan speed selector.

## How I thought about it

Only one SFC step can be active at a time, so only one direction can ever be green. Every change, including a manual jump, goes through all-red.

## Result

A full cycle takes 84 s off-peak and 116 s at rush hour.

## What I'd do differently

Map it to real inputs and outputs and test it on hardware, and add a flashing-yellow mode for faults.
