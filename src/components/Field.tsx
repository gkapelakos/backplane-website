"use client";

import { useEffect, useRef } from "react";

// Sample a twisted tube in 3D. Additive light makes folds brighter where
// several layers of the surface overlap in projection.
export function Field({ variant = 0 }: { variant?: number }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = ref.current!;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const { sin, cos, PI } = Math;
        const scale = canvas.width / 1000;
        ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
        ctx.clearRect(-500, -450, 1000, 900);
        ctx.globalCompositeOperation = "lighter";
        const phase = variant * 1.77;
        const lobes = 3 + variant % 3;
        for (let i = 0; i < 960; i++) {
            const u = i * PI / 480;
            const bend = sin(lobes * u + phase);
            const radius = 286 + 37 * bend;
            const twist = 1.5 * u + phase;
            const light = (1 + sin(2 * u - 1 + phase)) / 2;
            ctx.fillStyle = `rgba(${24 + 65 * light},${68 + 115 * light},255,0.6)`;
            for (let j = 0; j < 136; j++) {
                const v = j * PI / 68;
                const r = radius + 143 * cos(v) * cos(twist) - 74 * sin(v) * sin(twist);
                const height = 143 * cos(v) * sin(twist) + 74 * sin(v) * cos(twist) + 112 * cos(lobes * u + phase);
                const x = r * cos(u);
                const y = r * sin(u) * .71 - height * .7;
                const size = i % 12 === 0 ? 2.7 : 1.45;
                ctx.fillRect(.87*x + .49*y, .87*y - .49*x, size, size);
            }
        }
    }, [variant]);
    return <canvas aria-hidden="true" ref={ref} width="1600" height="1440" className="field"/>;
}
