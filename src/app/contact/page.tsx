import { ArrowUpRight } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="wrap py-24">
            <h1 className="text-6xl tracking-tight mb-8">Contact us</h1>
            <p className="text-lg text-gray-300 mb-10 max-w-lg">
                For project inquiries or IT support, email our team in Athens or call us directly.
            </p>
            <div className="actions">
                <a className="primary-link" href="mailto:contact@backplane.com">contact@backplane.com <ArrowUpRight size={18}/></a>
                <a href="tel:+302106969420">+30 210 6969 420</a>
            </div>
        </div>
    );
}
