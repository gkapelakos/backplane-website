import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Technology partners", description: "A single service can depend on several vendors. Here is how to divide the work when your team, Backplane and a supplier share responsibility." };

export default function Page() {
    return <>
        <Intro section="Company" title="Technology partners" lead="A single service can depend on several vendors. Here is how to divide the work when your team, Backplane and a supplier share responsibility."/>
        <Paper>
            <Chapter title="Cloud and identity">
                <p>For Microsoft and AWS environments, record who owns billing, administrative access and provider support. Agree on who can open an urgent case outside normal hours.</p>
            </Chapter>
            <Chapter title="Devices and networks">
                <p>For CrowdStrike, SentinelOne, Palo Alto Networks or Fortinet deployments, identify who manages policies and who approves exceptions. Check renewal dates against the maintenance calendar.</p>
            </Chapter>
            <Chapter title="Monitoring and reporting">
                <p>For Splunk and Tenable, define which systems send records, how long to keep them and who reviews unresolved findings.</p>
            </Chapter>
            <Chapter title="Partner inquiries">
                <p>Send a short description of the integration, the customer problem it addresses and the support your team would provide.</p>
                <Route href="/contact">Contact Backplane</Route>
            </Chapter>
        </Paper>
    </>;
}
