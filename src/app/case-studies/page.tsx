import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Case studies", description: "Illustrative scenarios for evaluating design choices. These examples use fictional teams and describe what to test before signing off." };

export default function Page() {
    return <>
        <Intro section="Library" title="Case studies" lead="Illustrative scenarios for evaluating design choices. These examples use fictional teams and describe what to test before signing off."/>
        <Paper>
            <Chapter title="A document assistant for HR" id="assistant">
                <p>A company wants a single assistant for policy questions and confidential HR files. Its shared index can return a private filename even when the employee cannot open the document.</p>
                <p>The team limits its first release to published policies. Before adding private sources, it checks access at retrieval time and tests citations with accounts from different departments.</p>
                <p>Release condition · A change in department removes access to the former department’s material in new answers and saved results.</p>
                <Route href="/ai">Review the deployment guide</Route>
            </Chapter>
            <Chapter title="A payment service before peak season">
                <p>A retailer wants to add more checkout servers. During a rehearsal, the payment provider reaches its transaction limit while the servers still have spare capacity.</p>
                <p>The team agrees on a provider limit and reviews how the application handles delayed confirmations. It rehearses matching each order to a payment before reopening checkout.</p>
                <p>Release condition · Staff can identify pending orders without asking customers to pay twice.</p>
            </Chapter>
            <Chapter title="A clinic restoring appointments">
                <p>A clinic can restore its scheduling database but cannot print the next day’s appointments during an internet outage. The print service depends on a separate identity provider.</p>
                <p>The team adds that dependency to the recovery plan and rehearses with synthetic appointments. Reception staff verify the schedule from a normal workstation.</p>
                <p>Release condition · Staff can check in a test patient within the agreed recovery window.</p>
                <Route href="/portfolio">Compare architecture patterns</Route>
            </Chapter>
        </Paper>
    </>;
}
