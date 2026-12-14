import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Client onboarding", description: "A handover plan for your IT lead, service owners and the people who approve changes." };

export default function Page() {
    return <>
        <Intro section="Working together" title="Client onboarding" lead="A handover plan for your IT lead, service owners and the people who approve changes."/>
        <Paper>
            <Chapter title="01  ·  Map dependencies">
                <p>Bring a list of essential applications, suppliers and business deadlines. Pick a contact for each system and an alternate who can act when the owner is away.</p>
            </Chapter>
            <Chapter title="02  ·  Agree on scope">
                <p>Record what is covered, what stays with your team and how quickly each issue needs attention. Walk through a service outage together to find gaps in responsibility.</p>
            </Chapter>
            <Chapter title="03  ·  Connect systems">
                <p>Use named accounts and grant access for the agreed work. Set expiry dates for temporary access. Test with one system before extending coverage.</p>
            </Chapter>
            <Chapter title="04  ·  Rehearse handover">
                <p>Send a test ticket and follow it to the person responsible. Verify the escalation route, confirm the maintenance window and set a date to review the first month.</p>
                <Route href="/docs">Support and change requests</Route>
                <Route href="/contact">Arrange a kickoff</Route>
            </Chapter>
        </Paper>
    </>;
}
