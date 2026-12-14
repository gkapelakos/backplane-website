import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "System designs", description: "Three reference designs for conversations with your engineering team. Each diagram follows a request or record across system boundaries." };

export default function Page() {
    return <>
        <Intro section="Architecture portfolio" title="System designs" lead="Three reference designs for conversations with your engineering team. Each diagram follows a request or record across system boundaries." variant={5}/>
        <Paper>
            <Chapter title="Internal knowledge search">
                <div className="flow">Staff identity → Permission filter → Document index → Cited answer</div>
                <p>Keep the source document ID with every passage. When a policy changes, the index owner can locate and replace old passages and reviewers can check which version informed a reply.</p>
                <Route href="/ai">AI deployment guide</Route>
            </Chapter>
            <Chapter title="Multi-site monitoring">
                <div className="flow">Branch devices → Local buffer → Central log store → Analyst</div>
                <p>A branch can lose its uplink during a wider outage. Size its local buffer for the expected interruption and preserve the original event time when records arrive late.</p>
                <Route href="/services/soc-monitoring">Security monitoring</Route>
            </Chapter>
            <Chapter title="Recovery environment">
                <div className="flow">Production → Separate backup storage → Isolated restore → Business check</div>
                <p>Keep restored applications away from live payment and messaging services during drills. Use test orders and a designated reviewer to verify the result.</p>
                <Route href="/services/data">Data protection</Route>
            </Chapter>
        </Paper>
    </>;
}
