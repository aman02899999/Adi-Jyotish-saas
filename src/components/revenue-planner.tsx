"use client";

import { useState } from "react";

const goal = 50_000;
const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function RevenuePlanner() {
  const [plus, setPlus] = useState(90);
  const [pro, setPro] = useState(30);
  const [plusPrice, setPlusPrice] = useState(299);
  const [proPrice, setProPrice] = useState(799);
  const projected = plus * plusPrice + pro * proPrice;
  const gap = projected - goal;

  return (
    <section className="insight-card-large experiment-report" aria-labelledby="revenue-planner-heading">
      <header><div><h2 id="revenue-planner-heading">{rupees.format(goal)} monthly membership target</h2></div></header>
      <p>Estimate gross monthly membership billings before refunds, fees and taxes. Use your live checkout prices if they differ from these starter plans.</p>
      <div className="experiment-report__variants">
        <label>Plus members
          <input type="number" min={0} max={1000000} step={1} value={plus} onChange={(event) => setPlus(wholeNumber(event.currentTarget.valueAsNumber))} />
        </label>
        <label>Pro members
          <input type="number" min={0} max={1000000} step={1} value={pro} onChange={(event) => setPro(wholeNumber(event.currentTarget.valueAsNumber))} />
        </label>
        <label>Plus monthly price in rupees
          <input type="number" min={0} max={1000000} step={1} value={plusPrice} onChange={(event) => setPlusPrice(wholeNumber(event.currentTarget.valueAsNumber))} />
        </label>
        <label>Pro monthly price in rupees
          <input type="number" min={0} max={1000000} step={1} value={proPrice} onChange={(event) => setProPrice(wholeNumber(event.currentTarget.valueAsNumber))} />
        </label>
      </div>
      <p aria-live="polite">
        Projected membership billings {rupees.format(projected)}. {gap === 0 ? "Target reached." : `${rupees.format(Math.abs(gap))} ${gap < 0 ? "below" : "above"} target.`}
      </p>
    </section>
  );
}

function wholeNumber(value: number) {
  return Number.isFinite(value) ? Math.min(1_000_000, Math.max(0, Math.trunc(value))) : 0;
}
