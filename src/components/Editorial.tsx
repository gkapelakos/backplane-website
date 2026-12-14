import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Field } from "./Field";

export function Intro({ section, title, lead, variant, children }: {
    section: string; title: string; lead: string; variant?: number; children?: React.ReactNode;
}) {
    return <header className="wrap page-head">
        <div>
            <div className="label">{section}</div>
            <h1>{title}</h1>
            <p>{lead}</p>
            {children}
        </div>
        {variant !== undefined && <Field variant={variant}/>}
    </header>;
}

export function Chapter({ title, children, id }: {
    title: string; children: React.ReactNode; id?: string;
}) {
    return <section className="chapter" id={id}>
        <h2>{title}</h2>
        <div className="copy">{children}</div>
    </section>;
}

export function Route({ href, children }: { href: string; children: React.ReactNode }) {
    return <Link className="route" href={href}>{children}<ArrowUpRight size={20}/></Link>;
}

export function Paper({ children }: { children: React.ReactNode }) {
    return <div className="paper"><div className="wrap">{children}</div></div>;
}
