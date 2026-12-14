import { Intro, Route, Paper } from "@/components/Editorial";

export default function NotFound() {
    return <>
        <Intro section="404" title="Page not found" lead="Check the address or choose a destination below."/>
        <Paper><Route href="/">Home</Route><Route href="/services">Services</Route><Route href="/resources">Resources</Route></Paper>
    </>;
}
