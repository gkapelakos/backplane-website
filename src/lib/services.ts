export const services = [
    {
        slug: "soc-monitoring", name: "Security monitoring",
        lead: "Our security operations centre watches for suspicious activity around the clock and investigates alerts before escalating them to your team.",
        question: "Which alerts need a call at 3 a.m.?",
        example: "A sign-in from a new country could be a travelling colleague. If the same account also changes a mailbox rule and starts forwarding invoices, the analyst has a different decision to make.",
        work: ["Connect identity, device and cloud logs. Record which systems are missing.", "Agree on severity levels, who can approve action and how to reach them after hours.", "Review escalations with your team and adjust rules that repeatedly flag routine work."],
        output: "An escalation plan and incident records that show the evidence, affected accounts and recommended next action.",
        related: "incident-response"
    },
    {
        slug: "managed-services", name: "Managed IT",
        lead: "We run the help desk, maintain devices and schedule updates for teams that need day-to-day IT coverage.",
        question: "Who owns a support request?",
        example: "A new starter has a laptop but cannot open the team drive. The help desk checks the account and device, asks the folder owner for approval and confirms access with the employee.",
        work: ["Agree on support hours, covered devices and how employees raise a ticket.", "Record each device, its owner and the software it needs.", "Schedule maintenance around shifts and follow up on failed updates."],
        output: "A support directory, equipment register and recurring review of unresolved tickets and overdue maintenance.",
        related: "management"
    },
    {
        slug: "cloud", name: "Cloud infrastructure",
        lead: "We plan migrations and operate cloud workloads, from the first dependency check to the handover after launch.",
        question: "What has to move together?",
        example: "Moving an application before its database can slow every page request. A trial migration gives the team a way to measure the delay before customers experience it.",
        work: ["Map the application, its data stores, private connections and service accounts.", "Run a representative workload in the target environment and compare response times and cost.", "Rehearse the switch, including the point at which the team would roll back."],
        output: "An architecture diagram, cost assumptions and a migration plan with named decision makers and rollback steps.",
        related: "data"
    },
    {
        slug: "incident-response", name: "Incident response",
        lead: "When a system is compromised, we help establish what happened, limit the impact and bring essential services back online.",
        question: "What should you share first?",
        example: "Tell us when you noticed the problem, which business functions have stopped and how to reach a decision maker. Use a trusted phone if you suspect someone else can read your email.",
        work: ["Identify the affected accounts and systems and preserve relevant records.", "Agree on containment actions with the people responsible for business operations.", "Check restored services with their owners and document the remaining risks."],
        output: "A timeline of the incident, decisions taken during recovery and a list of follow-up actions with owners.",
        related: "soc-monitoring"
    },
    {
        slug: "penetration-testing", name: "Penetration testing",
        lead: "We assess applications and networks within an agreed scope and give engineering teams a prioritized list of security fixes.",
        question: "What belongs in the scope?",
        example: "For a customer portal, the most important question may be whether a customer can see another company’s records. That question guides the review and the evidence needed to sign off a fix.",
        work: ["Define the business risks, authorized systems and explicit exclusions in writing.", "Agree on a review window, escalation contacts and conditions for stopping.", "Review findings with engineering and arrange a follow-up check for critical fixes."],
        output: "A management summary and a technical report linking each finding to business impact, remediation and review status.",
        related: "security"
    },
    {
        slug: "infrastructure", name: "IT infrastructure",
        lead: "We design and maintain the servers, storage and virtual environments behind your business applications.",
        question: "Which component limits capacity?",
        example: "A payroll job that overruns every month may be waiting on shared storage. Measuring the workload during payroll gives a clearer answer than an average across the whole month.",
        work: ["Inventory physical hosts, virtual machines, storage and support dates.", "Compare peak demand with the capacity available during maintenance.", "Stage upgrades and verify applications with the teams that use them."],
        output: "A system inventory, capacity assessment and replacement schedule tied to business-critical periods.",
        related: "network"
    },
    {
        slug: "network", name: "Networking",
        lead: "We connect offices, cloud systems and remote staff, and investigate slow or unreliable connections.",
        question: "Where does the connection fail?",
        example: "If calls break up in one meeting room but work at the next desk, replacing the internet circuit may change nothing. We trace the route from the room to the call provider.",
        work: ["Document sites, wireless coverage, internet providers and private connections.", "Measure delay and packet loss where staff report problems.", "Separate guest and business traffic and verify backup links under load."],
        output: "A network diagram, configuration record and a list of faults with evidence from before and after the changes.",
        related: "infrastructure"
    },
    {
        slug: "security", name: "Security engineering",
        lead: "We review who has access to your systems and configure protections for employee devices, accounts and networks.",
        question: "Who still needs access?",
        example: "An employee moves from finance to operations. Their new permissions work, but the old finance role still allows invoice approval. A role review catches the overlap.",
        work: ["Compare current permissions with job responsibilities and data ownership.", "Prioritize administrator accounts, shared devices and remote access.", "Pilot changes with one group and document exceptions before wider rollout."],
        output: "A record of approved access, the settings applied and any exceptions that need another review.",
        related: "penetration-testing"
    },
    {
        slug: "data", name: "Data protection",
        lead: "We organize storage, schedule backups and test whether teams can recover the records they depend on.",
        question: "Can the business use the restored data?",
        example: "Restoring a database is only part of recovering an order system. Staff also need to open recent orders, match payments and check for transactions that arrived during the outage.",
        work: ["Agree on the maximum tolerable downtime and data loss for each application.", "Set retention periods and separate backup access from everyday administration.", "Rehearse a restore and time it through the first successful business transaction."],
        output: "A backup schedule, restoration instructions and measured recovery times compared with your targets.",
        related: "cloud"
    },
    {
        slug: "management", name: "IT management",
        lead: "We help business leaders plan technology spending, coordinate suppliers and decide which systems to replace first.",
        question: "Which renewal deserves attention now?",
        example: "A low-cost contract can carry a high switching cost. If the supplier holds years of records, data export and validation need to start well before the cancellation deadline.",
        work: ["Map contracts, renewal dates, notice periods and internal owners.", "Compare the cost of keeping a system with migration costs and operational risk.", "Sequence projects around staffing, funding and supplier deadlines."],
        output: "A renewal calendar, budget forecast and project plan that records the decisions behind each investment.",
        related: "managed-services"
    }
];
