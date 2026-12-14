import { Intro, Paper, Route, Chapter } from "@/components/Editorial";

export const metadata = { title: "Pricing", description: "Compare monthly security coverage, support and incident response options." };

const plans = [
    ["Starter", "€999", "Up to 20 endpoints", "Basic 24/7 monitoring", "Monthly scans", "Email support", "Quarterly reports"],
    ["Professional", "€2,499", "Up to 100 endpoints", "Advanced 24/7 monitoring", "Weekly scans", "Priority phone and email support", "Monthly reports", "Basic incident response retainer", "Annual web penetration test"],
    ["Enterprise", "Custom", "Unlimited endpoints", "Premium 24/7 monitoring", "Continuous vulnerability management", "Dedicated 24/7 support", "Weekly executive reports", "Full incident response retainer", "Twice-yearly penetration tests", "ISO and GDPR assistance", "Virtual CISO"]
];

export default function Page() {
    return <>
        <Intro section="Pricing" title="Monthly security plans" lead="Start with the number of devices you protect. Then decide how often you need assessments and who should respond during an incident."/>
        <Paper>
            <div className="plans">
                {plans.map(([name, price, ...features]) => <section key={name}>
                    <h2>{name}</h2>
                    <strong>{price}</strong>{price !== "Custom" && " / month"}
                    <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                    <Route href={`mailto:contact@backplane.com?subject=${name}%20plan`}>Ask about {name}</Route>
                </section>)}
            </div>
            <Chapter title="One-time projects">
                <p>For a standalone assessment or migration, tell us how many applications are involved, where they run and when you need the work completed.</p>
                <Route href="/contact">Request a quote</Route>
            </Chapter>
        </Paper>
    </>;
}
