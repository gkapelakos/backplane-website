import { Intro, Paper, Chapter, Route } from "@/components/Editorial";
import { ServiceList } from "@/components/ServiceList";

export const metadata = { title: "Services", description: "Explore Backplane’s cybersecurity, infrastructure and managed IT services." };

export default function Page() {
    return <>
        <Intro section="Expertise" title="Services" lead="Bring us a specific project or hand over the daily work of running and protecting your systems." variant={6}/>
        <Paper>
            <ServiceList/>
            <Chapter title="Getting started">
                <Route href="/pricing">Compare monthly plans</Route>
                <Route href="/client-onboarding">Plan the handover</Route>
            </Chapter>
        </Paper>
    </>;
}
