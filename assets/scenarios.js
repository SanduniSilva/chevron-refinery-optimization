// Group 6 dataset, Release 2.0 · scenario results in USD, metric tonnes, barrels and ppm.
const refineryResults = {
  "crudeNames": [
    "Bakken",
    "Domestic Sweet",
    "HOOPS Blend",
    "Thunder Horse",
    "Liza",
    "Cold Lake Blend"
  ],
  "fuelNames": [
    "Gasoline",
    "Jet fuel",
    "Diesel",
    "Fuel oil"
  ],
  "supply": [
    11134.3111,
    8664.6804,
    9839.6982,
    9712.2795,
    10142.55,
    11139.4703
  ],
  "sales": [
    18032.2131,
    10427.1754,
    16184.7896,
    8885.7668
  ],
  "distillationLimit": 356440,
  "heavyLimit": 13000,
  "cases": {
    "benchmark": {
      "margin": 1975913.84,
      "sulfur": 7.32767,
      "cap": 10,
      "distillation": 299500.0,
      "heavy": 10023.2187,
      "crudes": [
        11134.3111,
        8664.6804,
        0.0,
        9712.2795,
        10142.55,
        0.0
      ],
      "fuels": [
        13452.7361,
        8201.6133,
        11230.9699,
        4295.6651
      ]
    },
    "optimized": {
      "margin": 3025276.83,
      "sulfur": 10.0,
      "cap": 10,
      "distillation": 327705.4936,
      "heavy": 13000.0,
      "crudes": [
        3099.2265,
        8664.6804,
        9839.6982,
        9712.2795,
        10142.55,
        2787.3916
      ],
      "fuels": [
        14609.7247,
        8521.0945,
        12847.602,
        5571.4286
      ]
    },
    "tight": {
      "margin": 2361982.55,
      "sulfur": 8.0,
      "cap": 8,
      "distillation": 334283.3387,
      "heavy": 11542.9939,
      "crudes": [
        11134.3111,
        8664.6804,
        4740.4094,
        9712.2795,
        10142.55,
        0.0
      ],
      "fuels": [
        14960.1862,
        9082.9502,
        12639.2508,
        4946.9974
      ]
    }
  }
};
