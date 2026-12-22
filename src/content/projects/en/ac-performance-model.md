---
title: "Air-conditioner performance prediction model"
breaker: "AC performance model"
tag: "Haier co-op, 2025"
context: "R&D co-op, Haier Electric (Thailand), 2 May – 15 Oct 2025"
summary: "Random Forest surrogate model that predicts the cooling capacity and power input of an air conditioner from lab test data. Prediction error within 1.6% on 5 new tests at standard conditions."
order: 1
figures: [errors]
story: ac
---

## Background {@loop}

During development of a new air conditioner, R&D engineers adjust the capillary tube and the R32 refrigerant charge, then wait for a lab test to see the effect. {@loop}

Each iteration takes considerable time. {@loop}

## Responsibilities {@forest}

- Developed a Random Forest model that predicts cooling capacity and power input from lab test data (two-person project). {@forest}
- Selected input variables using correlation heatmaps and the model's feature importance. {@inputs}
- Built the Windows desktop application for the model. {@app}
- My teammate built the web application in Streamlit. {@app}

## Technical details {@data}

- Dataset: 405 records, split into 324 for training and 81 for testing. {@data}
- Inputs are values measured during the lab test, such as unit current. {@inputs}
- Tools: Python, scikit-learn. {@forest}

## Results {@result}

Prediction error on 5 new tests at standard conditions: {@result}

| Test | Capacity error | Power error |
|---|---|---|
| 1 {@t1} | +0.19% | −0.92% |
| 2 {@t2} | −1.54% | +0.15% |
| 3 {@t3} | +0.10% | −0.01% |
| 4 {@t4} | +0.73% | +0.53% |
| 5 {@t5} | −0.09% | +0.03% |

Only percentage errors are shown. Test data is the property of Haier. {@result}

## Other work during the co-op {@all}

- Supported new product introduction from PP0 to PP2.
- Maintained bills of materials (BOM).
- Calculated resin-to-masterbatch ratios for injection-moulded parts.
- Prepared container load layouts in Cargo Optimizer.
