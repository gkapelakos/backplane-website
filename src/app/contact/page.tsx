import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Contact us", description: "Tell us what you need to change, what is getting in the way and when you need it working." };

export default function Page() {
    return <>
        <Intro section="Athens, Greece" title="Contact us" lead="Tell us what you need to change, what is getting in the way and when you need it working." variant={7}/>
        <Paper>
            <Chapter title="Projects and pricing">
                <a className="route" href="mailto:contact@backplane.com">contact@backplane.com ↗</a>
                <p>Include the number of users or systems involved, your target date and a good time to call. Leave out passwords, personal records and private logs.</p>
            </Chapter>
            <Chapter title="Urgent incidents">
                <a className="route" href="tel:+302106969420">+30 210 6969 420 ↗</a>
                <p>Existing clients should use the escalation channel in their support agreement. If you suspect your email account is compromised, use a trusted phone.</p>
                <Route href="/services/incident-response">What to share on the first call</Route>
            </Chapter>
            <Chapter title="Existing projects">
                <p>Use your assigned support channel and include the ticket reference. For a planned change, include the time zone and the name of the person who can approve it.</p>
                <Route href="/docs">Prepare a support request</Route>
            </Chapter>
        </Paper>
    </>;
}
