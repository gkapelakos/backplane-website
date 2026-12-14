import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { Intro, Paper, Chapter, Route } from "./Editorial";

export function ServiceList({ limit }: { limit?: number }) {
    return <ol>
        {services.slice(0, limit).map(({ slug, name, lead }, index) => (
            <li key={slug}>
                <Link className="service-row" href={`/services/${slug}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{name}</strong>
                    <p>{lead}</p>
                    <ArrowUpRight />
                </Link>
            </li>
        ))}
    </ol>;
}

export function ServicePage({ slug }: { slug: string }) {
    const index = services.findIndex(s => s.slug === slug);
    const service = services[index];
    const related = services.find(s => s.slug === service.related)!;
    return <>
        <Intro section="Services" title={service.name} lead={service.lead} variant={index + 1}>
            {slug === "incident-response" ?
                <a className="primary-link" href="tel:+302106969420">Call +30 210 6969 420</a> :
                <Link className="primary-link" href="/contact">Discuss a project <ArrowUpRight size={18}/></Link>}
        </Intro>
        <Paper>
            <Chapter title={service.question}><p>{service.example}</p></Chapter>
            <Chapter title="How we work"><ol>{service.work.map(item => <li key={item}>{item}</li>)}</ol></Chapter>
            <Chapter title="What you receive"><p>{service.output}</p>
                <Route href="/client-onboarding">Prepare for onboarding</Route>
            </Chapter>
            <Chapter title="Related services">
                <Route href={`/services/${related.slug}`}>{related.name}</Route>
                <Route href="/services">All services</Route>
            </Chapter>
        </Paper>
    </>;
}
