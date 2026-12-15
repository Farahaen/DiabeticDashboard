window.HEALTHLENS_DATA = {
  "descriptive": {
    "labels": [
      "Within 30 days",
      "After 30 days",
      "No readmission"
    ],
    "values": [
      11357,
      35545,
      54864
    ],
    "total": 101766
  },
  "diagnostic": {
    "ageLabels": [
      "0–10",
      "10–20",
      "20–30",
      "30–40",
      "40–50",
      "50–60",
      "60–70",
      "70–80",
      "80–90",
      "90–100"
    ],
    "age": {
      "within30": [
        3,
        40,
        236,
        424,
        1027,
        1668,
        2502,
        3069,
        2078,
        310
      ],
      "after30": [
        26,
        224,
        510,
        1187,
        3278,
        5917,
        7897,
        9475,
        6223,
        808
      ],
      "no": [
        132,
        427,
        911,
        2164,
        5380,
        9671,
        12084,
        13524,
        8896,
        1675
      ]
    },
    "genderLabels": [
      "Female",
      "Male"
    ],
    "gender": {
      "within30": [
        6152,
        5205
      ],
      "after30": [
        19518,
        16027
      ],
      "no": [
        29038,
        25823
      ]
    },
    "stayLabels": [
      "Less than 5 days",
      "5–10 days",
      "More than 10 days"
    ],
    "stay": {
      "within30": [
        6412,
        4273,
        672
      ],
      "after30": [
        21539,
        11990,
        2016
      ],
      "no": [
        35161,
        16836,
        2867
      ]
    },
    "visitsLabels": [
      "0 visits",
      "1–4 visits",
      "5+ visits"
    ],
    "visits": {
      "within30": [
        5706,
        4917,
        734
      ],
      "after30": [
        20328,
        14268,
        949
      ],
      "no": [
        41596,
        12935,
        333
      ]
    }
  },
  "predictive": {
    "testRecords": 20153,
    "actualLabels": [
      "Readmitted within 30 days",
      "Readmitted after 30 days",
      "Not readmitted"
    ],
    "predictedLabels": [
      "Readmitted within 30 days",
      "Readmitted after 30 days",
      "Not readmitted"
    ],
    "predicted": [
      3209,
      6864,
      10080
    ],
    "confusionLabels": [
      "Readmitted within 30 days",
      "Readmitted after 30 days",
      "Not readmitted"
    ],
    "confusion": [
      [
        663,
        827,
        661
      ],
      [
        1225,
        3179,
        2584
      ],
      [
        1321,
        2858,
        6835
      ]
    ],
    "metrics": {
      "Accuracy": 52.97970525480077,
      "Macro Precision": 44.92742806372442,
      "Macro Recall": 46.124175687936635,
      "Macro F1-score": 45.147824310368115
    },
    "classMetrics": [
      {
        "label": "Readmitted within 30 days",
        "precision": 20.660641944531005,
        "recall": 30.822873082287312,
        "f1": 24.73880597014925,
        "support": 2151
      },
      {
        "label": "Readmitted after 30 days",
        "precision": 46.31410256410257,
        "recall": 45.49227246708644,
        "f1": 45.8995090961594,
        "support": 6988
      },
      {
        "label": "Not readmitted",
        "precision": 67.80753968253968,
        "recall": 62.05738151443617,
        "f1": 64.80515786479569,
        "support": 11014
      }
    ],
    "probabilityLabels": [
      "0–10%",
      "10–20%",
      "20–30%",
      "30–40%",
      "40–50%",
      "50–60%",
      "60–70%",
      "70–80%",
      "80–90%",
      "90–100%"
    ],
    "probability": [
      0,
      0,
      0,
      5717,
      10165,
      2971,
      887,
      116,
      158,
      139
    ],
    "models": [
      {
        "name": "Random Forest (reported comparison run)",
        "accuracy": 53.5981053,
        "precision": 45.57265349,
        "recall": 46.39945611,
        "f1": 45.77379163
      },
      {
        "name": "Original Logistic Regression (comparison run)",
        "accuracy": 50.21558268,
        "precision": 44.35213372,
        "recall": 46.01194349,
        "f1": 44.03491535
      },
      {
        "name": "Tuned Logistic Regression C=1",
        "accuracy": 50.21558268,
        "precision": 44.35213372,
        "recall": 46.01194349,
        "f1": 44.03491535
      },
      {
        "name": "Tuned Logistic Regression C=10",
        "accuracy": 50.23380094,
        "precision": 44.33486438,
        "recall": 45.95321982,
        "f1": 44.02540928
      },
      {
        "name": "Tuned Logistic Regression C=0.1",
        "accuracy": 50.17307342,
        "precision": 44.29579049,
        "recall": 45.96771816,
        "f1": 43.98180969
      },
      {
        "name": "Tuned Logistic Regression C=0.01",
        "accuracy": 50.12449141,
        "precision": 44.16171869,
        "recall": 45.81466247,
        "f1": 43.80568324
      }
    ],
    "sourceNote": "Metrics in this detailed evaluation are calculated directly from improved_prediction_results.csv. The separate model-comparison table was supplied independently and reports a Random Forest accuracy of 53.60%; reconcile the run/export before treating those figures as one experiment."
  },
  "prescriptive": {
    "labels": [
      "Lower",
      "Moderate",
      "High"
    ],
    "values": [
      2677,
      11097,
      6379
    ],
    "percentages": [
      13.28,
      55.06,
      31.65
    ],
    "total": 20153,
    "actions": [
      {
        "level": "High",
        "count": 6379,
        "action": "Prioritise clinician review, medication reconciliation, diabetes education and early post-discharge follow-up."
      },
      {
        "level": "Moderate",
        "count": 11097,
        "action": "Arrange routine follow-up, reinforce medication adherence and provide diabetes self-management education."
      },
      {
        "level": "Lower",
        "count": 2677,
        "action": "Provide standard discharge instructions, routine follow-up and general diabetes self-management advice."
      }
    ]
  }
};
