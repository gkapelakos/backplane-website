import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "About Backplane", description: "Backplane is a cybersecurity and IT services company based in Athens, Greece. We work with the people who run networks, cloud applications and employee devices." };

export default function Page() {
    return <>
        <Intro section="Company" title="About Backplane" lead="Backplane is a cybersecurity and IT services company based in Athens, Greece. We work with the people who run networks, cloud applications and employee devices." variant={3}/>
        <Paper>
            <Chapter title="What we take on">
                <p>A security alert, a failed backup and a slow application can all land on the same IT desk. We help teams decide what needs immediate attention and who will own the longer repair.</p>
                <Route href="/services">Explore our work</Route>
            </Chapter>
            <Chapter title="How we share responsibility">
                <p>For a project, we agree on the result, the working window and the handover. For an ongoing service, we agree on who responds, which changes need approval and when to review the arrangement.</p>
                <Route href="/client-onboarding">Read the onboarding plan</Route>
            </Chapter>
            <Chapter title="Working with us">
                <Route href="/partners">Technology and suppliers</Route>
                <Route href="/careers">Roles at Backplane</Route>
                <Route href="/contact">Speak with the team</Route>
            </Chapter>
        </Paper>
    </>;
}
