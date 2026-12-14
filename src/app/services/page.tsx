import Link from "next/link";
import { ServiceList } from "@/components/ServiceList";

export default function ServicesPage() {
    return (
        <div className="directory">
            <div className="wrap">
                <div className="directory-title">
                    <h1>Services</h1>
                    <Link href="/client-onboarding">Client onboarding</Link>
                </div>
                <ServiceList/>
            </div>
        </div>
    );
}
