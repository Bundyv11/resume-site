---
title: "Four-way traffic light control on a PLC"
breaker: "PLC"
tag: "Coursework, 2026"
context: "Coursework, Mechatronics and Industrial Automation, Chiang Mai University, 2026"
summary: "Four-way traffic light with pedestrian signals and Auto and Manual modes, programmed in Unity Pro for a Schneider Modicon M340 and tested in the simulator. Group project; responsible for the HMI screen and part of the control logic."
order: 4
figures: [sfc]
story: plc
---

## Background {@hmi}

Group course project to control a four-way intersection with pedestrian signals and Auto and Manual modes. {@hmi ped}

Programmed in Unity Pro for a Schneider Modicon M340. {@sfc}

Tested in the simulator only, not on hardware. {@all}

## Responsibilities {@all}

- Designed the HMI screen showing the intersection with moving vehicles and pedestrians. {@hmi}
- Wrote part of the control logic. {@sfc}

## Implementation {@sfc}

- Main sequence written in SFC. {@sfc}
- Each direction runs green for 12 s. {@green}
- Pre-yellow for 3 s: green stays on and the pedestrian lamp flashes. {@preyellow}
- Yellow for 3 s. {@yellow}
- All-red for 3 s. {@allred}
- Only one SFC step is active at a time, so only one direction can be green. {@sfc green}
- During rush hours (06:00–08:59 and 16:00–18:59) the green time is 20 s, based on the program's internal clock. {@rush}
- Manual mode switches to a selected direction, always through all-red first. {@manual}
- Ladder logic for the push buttons and pedestrian lamps. {@ped}
- Structured Text for the clock, timing and countdown displays. {@cycle}

## Results {@cycle}

Cycle time is 84 s in normal hours\
and 116 s in rush hours. {@cycle rush}

## Other labs on the same PLC {@all}

- Start/stop with a seal-in contact
- Forward/reverse motor control with an interlock
- Star-delta starter
- Counter
- Fan speed selector
