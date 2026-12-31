import React, { useState as state } from "react";
import { Output } from "./main";
type Bill = { item: string; paid: string; cents: number };
export function Trip() {
  const [names, N] = state(""),
    [bills, B] = state<Bill[]>([]),
    [payer, P] = state(""),
    [item, I] = state(""),
    [price, V] = state("");
  const people = [
    ...new Set(
      names
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ];
  const total = bills.reduce((s, b) => s + b.cents, 0);
  const money = (n: number) => "₹" + (Math.abs(n) / 100).toFixed(2);
  const balances = people.map((name, i) => {
    const paid = bills
      .filter((b) => b.paid === name)
      .reduce((s, b) => s + b.cents, 0);
    const net =
      paid -
      Math.floor(total / people.length) -
      (i < total % people.length ? 1 : 0);
    return (
      name +
      (net > 0 ? " receives " : net < 0 ? " owes " : " settled ") +
      money(net)
    );
  });
  return (
    <>
      <label>
        Travellers, separated by commas
        <input
          disabled={!!bills.length}
          value={names}
          placeholder="Asha, Dev, Ravi"
          onChange={(e) => {
            N(e.target.value);
            P("");
          }}
        />
      </label>
      <p>Split all costs equally in INR. Extra paise go to the first shares.</p>
      <form
        className="tools"
        onSubmit={(e) => {
          e.preventDefault();
          if (!item.trim() || !people.length || +price <= 0) return;
          B([
            ...bills,
            { item, paid: payer || people[0], cents: Math.round(+price * 100) },
          ]);
          V("");
          I("");
        }}
      >
        <input
          required
          placeholder="Expense"
          value={item}
          onChange={(e) => I(e.target.value)}
        />
        <input
          required
          type="number"
          step="0.01"
          min="0.01"
          max="999999999"
          placeholder="Amount"
          value={price}
          onChange={(e) => V(e.target.value)}
        />
        <select
          aria-label="Paid by"
          value={payer || people[0] || ""}
          onChange={(e) => P(e.target.value)}
        >
          {people.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
        <button disabled={people.length < 2}>Add expense</button>
      </form>
      <h3>Total {money(total)}</h3>
      {balances.map((b) => (
        <div key={b}>{b}</div>
      ))}
      <hr />
      {bills.map((b, i) => (
        <div key={i}>
          {b.item} · {b.paid} · {money(b.cents)}{" "}
          <button onClick={() => B(bills.filter((_, j) => i !== j))}>
            Remove
          </button>
        </div>
      ))}
      <Output
        make={async () => [
          new Blob(
            [
              [
                ...bills.map(
                  (b) => b.item + " | " + b.paid + " | " + money(b.cents),
                ),
                "Total " + money(total),
                ...balances,
              ].join("\n"),
            ],
            { type: "text/plain" },
          ),
          "Trip.txt",
        ]}
      />
    </>
  );
}
