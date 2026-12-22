---
title: "Air-conditioner performance prediction model"
breaker: "AC performance model"
tag: "Haier co-op, 2025"
context: "R&D co-op, Haier Electric (Thailand), 2 May – 15 Oct 2025"
summary: "Random Forest surrogate model that predicts the cooling capacity and power input of an air conditioner from lab test data. Prediction error within 1.6% on 5 new tests at standard conditions."
order: 1
figures: [errors]
---

## Background

During development of a new air conditioner, R&D engineers adjust the capillary tube and the R32 refrigerant charge, then wait for a lab test to see the effect. Each iteration takes considerable time.

## Responsibilities

- Developed a Random Forest model that predicts cooling capacity and power input from lab test data (two-person project).
- Selected input variables using correlation heatmaps and the model's feature importance.
- Built the Windows desktop application for the model. My teammate built the web application in Streamlit.

## Technical details

- Dataset: 405 records, split into 324 for training and 81 for testing.
- Inputs are values measured during the lab test, such as unit current.
- Tools: Python, scikit-learn.

## Results

Prediction error on 5 new tests at standard conditions:

| Test | Capacity error | Power error |
|---|---|---|
| 1 | +0.19% | −0.92% |
| 2 | −1.54% | +0.15% |
| 3 | +0.10% | −0.01% |
| 4 | +0.73% | +0.53% |
| 5 | −0.09% | +0.03% |

Only percentage errors are shown. Test data is the property of Haier.

## Other work during the co-op

- Supported new product introduction from PP0 to PP2.
- Maintained bills of materials (BOM).
- Calculated resin-to-masterbatch ratios for injection-moulded parts.
- Prepared container load layouts in Cargo Optimizer.
