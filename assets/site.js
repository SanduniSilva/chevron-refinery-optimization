"use strict";

const explorer = document.querySelector("#explorer");
const panel = document.querySelector("#scenario-panel");
const announcement = document.querySelector("#scenario-announcement");
const picker = document.querySelector(".scenario-picker");
const results = refineryResults;

const descriptions = {
  benchmark: {
    title: "The sweet-crude benchmark",
    explanation: "The fixed purchasing rule takes all available Bakken, Domestic Sweet, Thunder Horse, and Liza. Both refinery units have capacity left.",
  },
  optimized: {
    title: "The optimized slate",
    explanation: "Four crudes run at full supply. The plan buys 28% of available Bakken and 25% of Cold Lake Blend. Heavy conversion and gasoline sulfur both bind.",
  },
  tight: {
    title: "The tighter sulfur cap",
    explanation: "At 8 ppm, Cold Lake Blend drops out. The plan buys all available Bakken and 48% of HOOPS Blend. Gasoline sulfur is the only binding refinery-wide limit.",
  },
};

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function dollars(value) {
  return "$" + number.format(value);
}

function flowRows(names, used, limits) {
  return names.map((name, i) => {
    const share = Math.round(100 * used[i] / limits[i]);
    return `<tr>
      <th scope="row">${name}</th>
      <td class="flow-bar" aria-hidden="true"><span><span style="--value: ${share}%"></span></span></td>
      <td>${number.format(used[i])}</td>
      <td>${share}%</td>
    </tr>`;
  }).join("");
}

function showScenario(key, announceChange) {
  const scenario = results.cases[key];
  const description = descriptions[key];
  const gain = scenario.margin - results.cases.benchmark.margin;
  const comparison = key === "benchmark" ? "Benchmark for comparison" : "+" + dollars(gain) + " vs. benchmark";
  const distillation = Math.round(scenario.distillation / results.distillationLimit * 100);
  const heavy = Math.round(scenario.heavy / results.heavyLimit * 100);
  panel.innerHTML = `
    <div class="scenario-intro">
      <div>
        <h4>${description.title}</h4>
        <p>${description.explanation}</p>
      </div>
      <div class="scenario-margin">
        <span>Daily contribution margin</span>
        <strong>${dollars(scenario.margin)}</strong>
        <span>${comparison}</span>
      </div>
    </div>
    <dl class="utilization">
      <div><dt>Gasoline sulfur</dt><dd>${decimal.format(scenario.sulfur)} / ${scenario.cap} ppm</dd></div>
      <div><dt>Distillation used</dt><dd>${distillation}%</dd></div>
      <div><dt>Heavy conversion used</dt><dd>${heavy}%</dd></div>
    </dl>
    <div class="flow-grid">
      <table class="flows">
        <caption>Crude purchases</caption>
        <thead><tr><th scope="col">Crude</th><td aria-hidden="true"></td><th scope="col">t/day</th><th scope="col">Of supply</th></tr></thead>
        <tbody>${flowRows(results.crudeNames, scenario.crudes, results.supply)}</tbody>
      </table>
      <table class="flows">
        <caption>Fuel production and sales</caption>
        <thead><tr><th scope="col">Fuel</th><td aria-hidden="true"></td><th scope="col">t/day</th><th scope="col">Of sales cap</th></tr></thead>
        <tbody>${flowRows(results.fuelNames, scenario.fuels, results.sales)}</tbody>
      </table>
    </div>`;

  if (announceChange) {
    announcement.textContent = `${description.title}. Daily contribution margin ${dollars(scenario.margin)}.`;
  }
}

showScenario(picker.querySelector(":checked").value, false);
picker.addEventListener("change", event => showScenario(event.target.value, true));
explorer.hidden = false;
