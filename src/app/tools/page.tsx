import { Intro, Paper, Chapter, Route } from "@/components/Editorial";
import { Calculator, Checklist } from "@/components/Planner";

export const metadata = { title: "AI pilot planner", description: "Estimate model usage and check whether your team is ready for a pilot. Calculations run in this browser and reset when you reload." };

export default function Page() {
    return <>
        <Intro section="Planning tools" title="AI pilot planner" lead="Estimate model usage and check whether your team is ready for a pilot. Calculations run in this browser and reset when you reload."/>
        <Paper>
            <Chapter title="Monthly model cost">
                <p>Enter your expected usage and the rates from your provider. The starting values are examples.</p>
                <Calculator/>
                <p>This estimate excludes storage, document indexing, retries, human review and taxes. Include repeated calls in your request count.</p>
                <Route href="/blog#cost">How to interpret the estimate</Route>
            </Chapter>
            <Chapter title="Launch checklist">
                <Checklist/>
                <Route href="/ai">Read the deployment guide</Route>
            </Chapter>
        </Paper>
    </>;
}
