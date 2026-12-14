import { Intro, Paper, Chapter, Route } from "@/components/Editorial";

export const metadata = { title: "AI at work", description: "A practical review for teams connecting an AI assistant to company data. Start with one task, one data owner and a clear way to stop the pilot." };

export default function Page() {
    return <>
        <Intro section="Deployment guide" title="AI at work" lead="A practical review for teams connecting an AI assistant to company data. Start with one task, one data owner and a clear way to stop the pilot." variant={4}/>
        <Paper>
            <Chapter title="Choose a first task">
                <p>A good pilot has an answer someone can check. Try drafting a reply from an approved support article. Give a reviewer the article, the draft and the customer’s question. Ask them to flag every promise the source does not support.</p>
            </Chapter>
            <Chapter title="Follow the data">
                <div className="flow">Employee → Access check → Approved sources → Model → Reviewer</div>
                <p>Check the employee’s permissions before retrieving documents. Send only the passages needed for the question. Confirm how the provider handles prompts, attachments and stored conversations.</p>
                <p>A deleted document may still appear in a search index or a saved answer. Include those copies in your removal process.</p>
            </Chapter>
            <Chapter title="Test the boundaries">
                <p>Create sample documents for two departments. Give a test account access to just one. Check the answer, citations and document titles for information from the other department. Repeat after changing the account’s permissions.</p>
                <Route href="/case-studies#assistant">See an example review</Route>
            </Chapter>
            <Chapter title="Decide whether to expand">
                <p>Compare assisted and manual work on the same set of questions. Count unsupported answers, edits and total review time. Pause the pilot if restricted content appears. Assign someone who can disconnect the data source and investigate.</p>
                <Route href="/tools">Estimate the monthly model bill</Route>
                <Route href="/blog#cost">Read about inference costs</Route>
            </Chapter>
        </Paper>
    </>;
}
