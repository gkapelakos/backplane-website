import { ServicePage } from "@/components/ServiceList";
import { services } from "@/lib/services";

const service = services.find(item => item.slug === "incident-response")!;
export const metadata = { title: service.name, description: service.lead };

export default function Page() {
    return <ServicePage slug={service.slug}/>;
}
