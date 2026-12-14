import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
    ["soc-monitoring", "Security monitoring", "We monitor alerts around the clock, investigate suspicious activity and flag incidents for your team."],
    ["managed-services", "Managed IT", "We handle updates, backups and day-to-day support for your staff and systems."],
    ["cloud", "Cloud infrastructure", "We plan migrations, move workloads and manage your cloud environment."],
    ["incident-response", "Incident response", "We help contain breaches, restore affected systems and document what happened."],
    ["penetration-testing", "Penetration testing", "We test your applications and networks, then prioritize fixes by risk."],
    ["infrastructure", "IT infrastructure", "We design and maintain servers, storage and virtual environments."],
    ["network", "Networking", "We connect offices and remote teams and troubleshoot network issues."],
    ["security", "Security services", "We review access controls, configure firewalls and protect employee devices."],
    ["data", "Data management", "We organize storage, schedule backups and test recovery procedures."],
    ["management", "IT management", "We help plan IT budgets, manage vendors and schedule hardware replacements."],
];

export function ServiceList({ limit }: { limit?: number }) {
    return <ol>
        {services.slice(0, limit).map(([slug, name, description], index) => (
            <li key={slug}>
                <Link className="service-row" href={`/services/${slug}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{name}</strong>
                    <p>{description}</p>
                    <ArrowUpRight />
                </Link>
            </li>
        ))}
    </ol>;
}
