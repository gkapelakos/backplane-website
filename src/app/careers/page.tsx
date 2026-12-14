import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Careers", description: "Explore the work behind our services. Email us to check current openings and location requirements before sending an application." };

export default function Page() {
    return <>
        <Intro section="Company" title="Careers" lead="Explore the work behind our services. Email us to check current openings and location requirements before sending an application." variant={2}/>
        <Paper>
            <Chapter title="Security operations analyst">
                <p>Remote · Shift work</p>
                <p>Review alerts, compare records from different systems and write a handover the next analyst can act on. Describe a time you changed your assessment as new evidence arrived.</p>
            </Chapter>
            <Chapter title="Senior penetration tester">
                <p>Athens or remote · Full time</p>
                <p>Plan authorized assessments and explain technical findings to application owners. Share a sanitized writing sample that shows how you prioritize remediation.</p>
            </Chapter>
            <Chapter title="Cloud security architect">
                <p>Athens · Full time</p>
                <p>Design access boundaries and review deployment plans. Walk us through a decision where cost, reliability and permissions pulled in different directions.</p>
            </Chapter>
            <Chapter title="Frontend developer">
                <p>Remote · Contract</p>
                <p>Build accessible React and Next.js interfaces. Send a project link and explain one interaction you improved after watching someone use it.</p>
            </Chapter>
            <Chapter title="Get in touch">
                <a className="route" href="mailto:contact@backplane.com?subject=Careers">Ask about a role ↗</a>
                <p>Include the role in the subject and a brief introduction. Please leave client names and confidential work out of samples.</p>
            </Chapter>
        </Paper>
    </>;
}
