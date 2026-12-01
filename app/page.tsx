"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const TIP_OPTIONS = [0, 10, 15, 18, 20, 25];

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function Home() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState(18);
  const [people, setPeople] = useState(2);

  const billAmount = Math.max(0, parseFloat(bill) || 0);
  const tip = billAmount * (tipPercent / 100);
  const total = billAmount + tip;
  const perPerson = total / people;

  const reset = () => {
    setBill("");
    setTipPercent(18);
    setPeople(2);
  };

  return (
    <main>
      <div className="header">
        <div>
          <h1>Bill Splitter</h1>
          <p className="subtitle">Enter the bill, pick a tip, and split it evenly.</p>
        </div>
        <ThemeToggle />
      </div>

      <section className="card">
        <div className="field">
          <label htmlFor="bill">Bill amount ($)</label>
          <input
            id="bill"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Tip</label>
          <div className="tips">
            {TIP_OPTIONS.map((p) => (
              <button
                key={p}
                className={p === tipPercent ? "active" : ""}
                onClick={() => setTipPercent(p)}
              >
                {p}%
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>People</label>
          <div className="stepper">
            <button onClick={() => setPeople((n) => Math.max(1, n - 1))} aria-label="Fewer people">−</button>
            <span>{people}</span>
            <button onClick={() => setPeople((n) => Math.min(50, n + 1))} aria-label="More people">+</button>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="row"><span>Subtotal</span><span>{money(billAmount)}</span></div>
        <div className="row"><span>Tip ({tipPercent}%)</span><span>{money(tip)}</span></div>
        <div className="row"><span>Total</span><span>{money(total)}</span></div>
        <div className="row total"><span>Each person pays</span><span>{money(perPerson)}</span></div>
      </section>

      <button className="reset" onClick={reset}>Reset</button>
    </main>
  );
}
