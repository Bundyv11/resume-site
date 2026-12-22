---
title: "Predicting air-conditioner performance"
breaker: "AC performance model"
tag: "Haier co-op, 2025"
context: "R&D co-op, Haier Electric (Thailand), 2 May – 15 Oct 2025"
summary: "A surrogate model that predicts an air conditioner's cooling capacity and power from lab test values: within 1.6% on 5 new tests at standard conditions."
order: 2
figure: errors
---

## Problem

When R&D develops an air conditioner, engineers adjust the capillary tube and the R32 charge, then wait for a lab test to see what changed. Each round takes time.

## What I did

This was a two-person project. We trained a Random Forest model that predicts cooling capacity and power from lab test values: 405 records, 324 for training and 81 for testing. I built the Windows program; my teammate built the web app in Streamlit.

## How I thought about it

The hardest part was picking inputs that move with capacity and power without being a result of them. I screened variables with correlation heatmaps, then narrowed the set with the model's feature importance. I call it a surrogate model, not a digital twin: it is not connected live to a real unit.

## Result

On 5 new tests at standard conditions, the model came within 1.6% of the lab results.

| Test | Capacity error | Power error |
|---|---|---|
| 1 | +0.19% | −0.92% |
| 2 | −1.54% | +0.15% |
| 3 | +0.10% | −0.01% |
| 4 | +0.73% | +0.53% |
| 5 | −0.09% | +0.03% |

Only the error is shown. The lab results belong to Haier.

## What I'd do differently

The model still needs values that are only known after a test, such as the unit's current, so it can't design ahead yet. The next step is a two-stage model: first predict those values from what engineers control, the capillary and the R32 charge, then predict capacity and power. I would also check accuracy on whole lab tests the model has never seen.

## Other work at Haier

- Supported new product introduction from PP0 to PP2.
- Worked on bills of materials (BOM).
- Calculated resin-to-masterbatch ratios for injection-moulded parts.
- Drew container load layouts in Cargo Optimizer.
