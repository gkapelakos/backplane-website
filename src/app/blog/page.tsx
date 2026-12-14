import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "Engineering notes", description: "Short reads on the numbers and assumptions behind infrastructure decisions." };

export default function Page() {
    return <>
        <Intro section="Library" title="Engineering notes" lead="Short reads on the numbers and assumptions behind infrastructure decisions."/>
        <Paper>
            <Chapter title="What a single AI answer costs" id="cost">
                <p>A question might be twenty words long. The request behind it can include a policy manual, past messages and instructions. The model provider may charge for every one of those input tokens, plus the output.</p>
                <p>Suppose an assistant handles 10,000 requests a month. At 2,000 input tokens and 500 output tokens each, that is 20 million input tokens and 5 million output tokens. At illustrative prices of €2 and €8 per million respectively, the model bill is €80.</p>
                <p>Now count how many replies a reviewer accepts. If only half are usable, each accepted reply costs twice as much as the raw request average. Compare that figure with the time saved after review.</p>
                <Route href="/tools">Try different volumes and rates</Route>
            </Chapter>
            <Chapter title="Where a recovery clock should stop" id="recovery">
                <p>A database restore finishes at 09:20. The order desk can sign in at 09:32. The first order reaches the warehouse at 10:05. Which time belongs in the recovery report?</p>
                <p>For the warehouse, the third time matters. Record all three milestones. The gap between the last two may point to a queue, a missing integration or an approval that only one person can give.</p>
                <p>Before the next drill, ask the receiving team to define a successful transaction. Include them in the exercise so the recovery time measures the work people actually need to do.</p>
                <Route href="/services/data">Plan a recovery drill</Route>
            </Chapter>
            <Chapter title="What gets left behind after a migration">
                <p>Moving a workload can leave an old monitoring contract, a forgotten storage copy and a connection that still carries a weekly report. A quiet Monday offers little evidence about Friday’s jobs.</p>
                <p>Check a full business cycle before retiring the old environment. Give every remaining dependency an owner and a review date. Keep the final invoice alongside the migration record so the next budget uses real costs.</p>
                <Route href="/services/cloud">Plan a cloud migration</Route>
            </Chapter>
        </Paper>
    </>;
}
