import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Common questions", description: "Answers about scope, support and how Backplane prices its work." };

export default function Page() {
    return <>
        <Intro section="Client guide" title="Common questions" lead="Answers about scope, support and how Backplane prices its work."/>
        <Paper>
            <Chapter title="Does monitoring run overnight?">
                <p>Yes. All three monthly plans include 24-hour monitoring. Help desk hours, escalation routes and incident response coverage depend on the agreement.</p>
            </Chapter>
            <Chapter title="Can we call during an incident without a retainer?">
                <p>Yes. Call to check availability and agree on the scope. Retained clients have priority. Never include credentials in a request.</p>
                <Route href="/contact">Contact the team</Route>
            </Chapter>
            <Chapter title="How long does a web application assessment take?">
                <p>Allow roughly one to two weeks for a typical review. The number of user roles, integrations and applications affects the schedule. Agree on a separate date for checking fixes.</p>
            </Chapter>
            <Chapter title="Can we start with a single project?">
                <p>Yes. A migration or security assessment can have a defined end date. Monthly plans cover recurring services.</p>
                <Route href="/pricing">Compare monthly plans</Route>
            </Chapter>
            <Chapter title="Who decides how personal data is handled?">
                <p>Before sharing data, identify the controller and processors, record the purpose and agree on retention and deletion. Your privacy lead should review the arrangement.</p>
                <Route href="/privacy-policy">Website privacy policy</Route>
            </Chapter>
        </Paper>
    </>;
}
