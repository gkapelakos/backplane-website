"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

import { services } from "@/lib/services";

const navItems = [
    {
        title: "Services",
        items: [
            { title: "Overview", href: "/services" },
            ...services.map(({ name, slug }) => ({ title: name, href: `/services/${slug}` })),
            { title: "Client Onboarding", href: "/client-onboarding" },
        ]
    },
    {
        title: "Resources",
        items: [
            { title: "Engineering notes", href: "/blog" },
            { title: "Case studies", href: "/case-studies" },
            { title: "Architecture portfolio", href: "/portfolio" },
            { title: "Resource library", href: "/resources" },
            { title: "Planning tools", href: "/tools" },
            { title: "Documentation", href: "/docs" },
            { title: "Knowledge Base", href: "/knowledge-base" },
            { title: "FAQ", href: "/faq" },
        ]
    },
    {
        title: "Company",
        items: [
            { title: "About Us", href: "/about" },
            { title: "Careers", href: "/careers" },
            { title: "Partners", href: "/partners" },
            { title: "Legal & Privacy", href: "/privacy-policy" },
            { title: "Terms of Service", href: "/tos" },
        ]
    },
];

export function Navbar() {
    const [mobile, setMobile] = React.useState(false);
    const [active, setActive] = React.useState("");
    const nav = React.useRef<HTMLElement>(null);

    function close() {
        setActive("");
        setMobile(false);
    }

    React.useEffect(() => {
        function outside(event: PointerEvent) {
            if (!nav.current?.contains(event.target as Node)) close();
        }
        document.addEventListener("pointerdown", outside);
        return () => document.removeEventListener("pointerdown", outside);
    }, []);

    return (
        <nav ref={nav} className="mast" onKeyDown={e => {
            if (e.key === "Escape") {
                nav.current?.querySelector<HTMLButtonElement>(active ? ".sections button[aria-expanded=true]" : ".toggle")?.focus();
                if (active) setActive("");
                else close();
            }
        }} onBlur={e => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
        }}>
            <div className="wrap">
                <Link href="/" onClick={close} className="brand">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="#548cff" aria-hidden="true">
                        <path d="M0 9 16 1l16 8-16 8zM0 16l5-2.5L16 19l11-5.5 5 2.5-16 8zM0 23l5-2.5L16 26l11-5.5 5 2.5-16 8z"/>
                    </svg>
                    backplane.
                </Link>
                <button className="toggle" aria-label="Menu" aria-expanded={mobile} onClick={() => mobile ? close() : setMobile(true)}>
                    {mobile ? <X /> : <Menu />}
                </button>
                <div className="sections" data-open={mobile}>
                    {navItems.map(({ title, items }) => (
                        <div key={title} className="relative">
                            <button onClick={() => setActive(active === title ? "" : title)} aria-expanded={active === title}>
                                {title} <ChevronDown size={15} />
                            </button>
                            {active === title && <div className="submenu">
                                {items.map(item => <Link key={item.href} href={item.href} onClick={close}>{item.title}</Link>)}
                            </div>}
                        </div>
                    ))}
                    <Link href="/ai" onClick={close}>AI guide</Link>
                    <Link href="/pricing" onClick={close}>Pricing</Link>
                </div>
                <Link href="/contact" className="contact-link" onClick={close}>Contact us <ArrowRight size={16} /></Link>
            </div>
        </nav>
    );
}
