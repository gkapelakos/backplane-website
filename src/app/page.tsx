import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Field } from "@/components/Field";
import { ServiceList } from "@/components/ServiceList";
import { Chapter, Paper, Route } from "@/components/Editorial";

export default function Home() {
    return <>
        <section className="wrap intro">
            <div>
                <div className="label">Backplane &nbsp; / &nbsp; Athens, Greece</div>
                <h1>Cybersecurity<br/>and cloud<br/>infrastructure.</h1>
                <p>We run your cloud systems, monitor threats around the clock and help your team bring AI into everyday work safely.</p>
                <div className="actions">
                    <Link className="primary-link" href="/services">Explore services <ArrowRight size={18}/></Link>
                    <Link href="/ai">AI deployment guide <ArrowUpRight size={16}/></Link>
                </div>
            </div>
            <Field/>
        </section>
        <Paper>
            <div className="directory-title">
                <h2>Core services</h2>
                <Link href="/services">All services <ArrowRight size={18}/></Link>
            </div>
            <ServiceList limit={4}/>
            <Chapter title="Before you connect an AI assistant">
                <p>Can a new hire ask the assistant about a confidential acquisition? The answer depends on which documents the assistant can retrieve and whose permissions it uses.</p>
                <Route href="/ai">Review a deployment</Route>
                <Route href="/case-studies#assistant">Read the document access example</Route>
            </Chapter>
            <Chapter title="Engineering notes">
                <Route href="/blog#cost">What a single AI answer costs</Route>
                <Route href="/blog#recovery">Where a recovery clock should stop</Route>
            </Chapter>
        </Paper>
    </>;
}
