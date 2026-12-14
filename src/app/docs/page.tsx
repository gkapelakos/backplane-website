import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Support requests", description: "Use your agreed support channel. These templates help the person receiving a request understand its impact and decide what to do next." };

export default function Page() {
    return <>
        <Intro section="Client documentation" title="Support requests" lead="Use your agreed support channel. These templates help the person receiving a request understand its impact and decide what to do next."/>
        <Paper>
            <Chapter title="Report a fault">
                <p>Start with the business task that stopped working. Include a time zone and use a ticket reference instead of personal information.</p>
                <blockquote>Order entry unavailable at the Piraeus office since 09:15 EET. Six staff affected. Other offices can still enter orders. Dispatch closes at 14:00. Please call the duty manager.</blockquote>
            </Chapter>
            <Chapter title="Request a change">
                <p>Name the service owner, proposed window, expected interruption and rollback decision. Include the date by which the approver needs to reply.</p>
                <blockquote>Move the reporting service on Saturday between 10:00 and 12:00 Athens time. Finance will verify totals. If the check fails by 11:30, restore the previous connection.</blockquote>
            </Chapter>
            <Chapter title="Escalate a ticket">
                <p>Keep the same ticket reference. State what has changed since the last update, who else is affected and when the next decision is due. For suspected compromise, use your incident contact immediately.</p>
                <Route href="/services/incident-response">Incident response</Route>
                <Route href="/knowledge-base">Troubleshooting guides</Route>
            </Chapter>
        </Paper>
    </>;
}
