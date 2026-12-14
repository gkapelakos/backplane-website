import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Backplane } from "@/components/Backplane";
import { ServiceList } from "@/components/ServiceList";

export default function Home() {
    return (
        <>
            <section className="wrap intro">
                <div>
                    <h1>Cybersecurity<br/>and managed IT<span>.</span></h1>
                    <p>Our team in Athens monitors your network, responds to security incidents and keeps your cloud and on-site systems running.</p>
                    <div className="actions">
                        <Link className="primary-link" href="/contact">Talk to our team <ArrowRight size={19}/></Link>
                        <Link href="/services">Explore services <ArrowUpRight size={18}/></Link>
                    </div>
                </div>
                <Backplane />
            </section>
            <section className="directory">
                <div className="wrap">
                    <div className="directory-title">
                        <h2>Our services</h2>
                        <Link href="/services">All services <ArrowRight size={18}/></Link>
                    </div>
                    <ServiceList limit={4}/>
                </div>
            </section>
        </>
    );
}
