import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const groups = [
    [["Services", "/services"], ["AI guide", "/ai"], ["Pricing", "/pricing"], ["Onboarding", "/client-onboarding"]],
    [["Resources", "/resources"], ["Engineering notes", "/blog"], ["Tools", "/tools"], ["FAQ", "/faq"]],
    [["About", "/about"], ["Careers", "/careers"], ["Partners", "/partners"], ["Contact", "/contact"]]
];

export function Footer() {
    return <footer>
        <div className="wrap">
            <div className="foot-grid">
                <div>
                    <Link className="brand" href="/">backplane.</Link>
                    <a href="mailto:contact@backplane.com">contact@backplane.com <ArrowUpRight size={16}/></a>
                    <a href="tel:+302106969420">+30 210 6969 420</a>
                </div>
                {groups.map(group => <div key={group[0][0]}>
                    {group.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
                </div>)}
            </div>
            <div className="legal-links">
                <span>© {new Date().getFullYear()} Backplane</span>
                <Link href="/privacy-policy">Privacy</Link><Link href="/tos">Terms</Link>
            </div>
        </div>
    </footer>;
}
