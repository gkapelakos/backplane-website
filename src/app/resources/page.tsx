import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Resources", description: "Guides, examples and tools for people making decisions about IT and security." };

export default function Page() {
    return <>
        <Intro section="Library" title="Resources" lead="Guides, examples and tools for people making decisions about IT and security." variant={8}/>
        <Paper>
            <Chapter title="Plan a deployment">
                <Route href="/ai">Connecting AI to company data</Route>
                <Route href="/tools">Cost calculator and launch checklist</Route>
                <Route href="/portfolio">Architecture examples</Route>
            </Chapter>
            <Chapter title="Run a service">
                <Route href="/docs">Support and change requests</Route>
                <Route href="/knowledge-base">Troubleshooting guides</Route>
                <Route href="/client-onboarding">Client onboarding</Route>
            </Chapter>
            <Chapter title="Explore the trade-offs">
                <Route href="/blog">Engineering notes</Route>
                <Route href="/case-studies">Case studies</Route>
                <Route href="/faq">Common questions</Route>
            </Chapter>
        </Paper>
    </>;
}
