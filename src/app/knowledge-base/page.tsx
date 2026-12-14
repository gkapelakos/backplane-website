import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Troubleshooting", description: "Start with the symptom you can observe. Keep a note of when it began and which colleagues see the same problem." };

export default function Page() {
    return <>
        <Intro section="Client documentation" title="Troubleshooting" lead="Start with the symptom you can observe. Keep a note of when it began and which colleagues see the same problem."/>
        <Paper>
            <Chapter title="A shared file will not open">
                <p>Check the account shown in the application and confirm the file location with its owner. If you recently changed teams, ask the owner to review group membership. Avoid creating a public sharing link to get around a permission issue.</p>
            </Chapter>
            <Chapter title="Video calls break up">
                <p>Compare a call from another room or a wired connection. Record the room, time and whether other participants also lost audio. If the issue follows one headset between rooms, include the headset model.</p>
            </Chapter>
            <Chapter title="An assistant cites an old policy">
                <p>Open the citation and compare its version date with the approved document. Stop using the answer for decisions until the policy owner confirms the correct version. Report both document references to the index owner.</p>
            </Chapter>
            <Chapter title="A backup reports a missed run">
                <p>Check the last confirmed success and the next scheduled run. Compare the gap with the maximum data loss your team agreed to. If the gap exceeds that limit, contact the service owner now.</p>
                <Route href="/docs">How to report a fault</Route>
            </Chapter>
        </Paper>
    </>;
}
