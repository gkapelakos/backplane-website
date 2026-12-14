"use client";
import { useState } from "react";

const inputs = [
    "Monthly requests", "Input tokens per request", "Output tokens per request",
    "Input price (€ per million tokens)", "Output price (€ per million tokens)"
];

export function Calculator() {
    const [values, setValues] = useState(["10000", "2000", "500", "2", "8"]);
    const numbers = values.map(Number);
    const [requests, input, output, inputRate, outputRate] = numbers;
    const cost = requests * (input * inputRate + output * outputRate) / 1e6;
    const valid = Number.isFinite(cost) && numbers.every((n, i) =>
        values[i] !== "" && n >= 0 && (i >= 3 || Number.isSafeInteger(n)));
    return <div className="calculator">
        {inputs.map((label, index) => <label key={label}>
            {label}
            <input type="number" min="0" step={index < 3 ? 1 : "any"} value={values[index]}
                onChange={event => setValues(values.map((v, i) => i === index ? event.target.value : v))}/>
        </label>)}
        <output>{valid ? cost.toLocaleString("en-IE", { style: "currency", currency: "EUR" }) + " / month" : "Enter non-negative values and whole counts."}</output>
    </div>;
}

const checks = [
    "A named owner can pause the pilot.",
    "The data owner approved the source documents.",
    "The team reviewed provider retention terms.",
    "Permission changes were tested with sample accounts.",
    "Reviewers have a set of questions with known answers.",
    "We agreed on a spending limit and review date."
];

export function Checklist() {
    const [done, setDone] = useState<string[]>([]);
    return <div className="checks">
        {checks.map(item => <label key={item}>
            <input type="checkbox" checked={done.includes(item)}
                onChange={e => setDone(e.target.checked ? [...done, item] : done.filter(v => v !== item))}/>
            {item}
        </label>)}
        <output>{done.length} of {checks.length} reviewed</output>
        <button onClick={() => setDone([])}>Reset</button>
    </div>;
}
