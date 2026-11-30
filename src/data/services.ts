import { AppWindow, Bot, Cog, Headset, Server, Smartphone, Zap, type LucideIcon } from 'lucide-react'

export type MockKey = 'site' | 'mobile' | 'pwa' | 'api' | 'monitor' | 'flow' | 'process'

export interface Service {
  slug: string
  title: string
  nav: string
  icon: LucideIcon
  mock: MockKey
  summary: string
  headline: string
  intro: string[]
  problems: { t: string; d: string }[]
  approach: { t: string; d: string }[]
  capabilities: { t: string; d: string }[]
  tech: { group: string; items: string[] }[]
  benefits: string[]
  ctaTitle: string
  seo: { title: string; description: string }
}

export const SERVICES: Service[] = [
  {
    slug: 'web-development',
    title: 'Web application development',
    nav: 'Web Development',
    icon: AppWindow,
    mock: 'site',
    summary: 'Fast, secure web apps, portals and company sites built around how your teams and customers work.',
    headline: 'Web applications your teams and customers actually enjoy using',
    intro: [
      'From customer portals and booking platforms to internal dashboards and corporate websites, we design and build web software that is quick to load, simple to use and easy to extend.',
      'We start from the work your users need to get done, then build the smallest solid version that does it well. You see working software early and steer it as it grows.',
    ],
    problems: [
      { t: 'Spreadsheets and email chains', d: 'Orders, approvals and reports live in too many places. We bring them into one web workspace with clear roles.' },
      { t: 'A website that does not convert', d: 'Slow pages and confusing journeys lose enquiries. We rebuild around speed, clarity and search visibility.' },
      { t: 'Software that no longer fits', d: 'Off-the-shelf tools force workarounds. We build the parts that are unique to your business and connect the rest.' },
    ],
    approach: [
      { t: 'Map the journeys', d: 'We list who uses the product, what they need to finish, and where it hurts today.' },
      { t: 'Prototype the screens', d: 'You review and approve clickable screens before engineering begins.' },
      { t: 'Build in small releases', d: 'Working features ship in short cycles, tested as they land.' },
      { t: 'Launch and look after it', d: 'A careful release, then monitoring, fixes and improvements.' },
    ],
    capabilities: [
      { t: 'Portals and dashboards', d: 'Role-based views for customers, staff and partners.' },
      { t: 'E-commerce and booking', d: 'Catalogues, carts, scheduling and online payments.' },
      { t: 'Corporate websites', d: 'Content-managed sites with strong technical SEO.' },
      { t: 'Third-party integrations', d: 'Payments, email, maps, CRMs and accounting tools.' },
      { t: 'Performance and accessibility', d: 'Fast on mid-range phones and usable with a keyboard or screen reader.' },
      { t: 'Admin back offices', d: 'Simple screens for your team to manage data without a developer.' },
    ],
    tech: [
      { group: 'Interface', items: ['React', 'TypeScript', 'Tailwind CSS', 'WordPress'] },
      { group: 'Server', items: ['Node.js', 'PHP and Laravel', 'REST APIs'] },
      { group: 'Data', items: ['MySQL', 'PostgreSQL'] },
    ],
    benefits: ['One team from design to hosting', 'Software you own and can extend', 'Pages built to rank and to load fast', 'Clear handover and documentation'],
    ctaTitle: 'Tell us what your web app needs to do',
    seo: { title: 'Web Application Development', description: 'Custom web applications, portals and business websites built with React, TypeScript and modern back ends by Fyneer Technologies.' },
  },
  {
    slug: 'mobile-development',
    title: 'Mobile application development',
    nav: 'Mobile Development',
    icon: Smartphone,
    mock: 'mobile',
    summary: 'Android and iOS apps with clean interfaces, offline support and dependable release cycles.',
    headline: 'Mobile apps that people keep on their home screen',
    intro: [
      'We design and build Android and iOS apps for customers, delivery teams and field staff. Each app is shaped around a short list of tasks done well, not a long list of features.',
      'We also audit and repair existing apps that have become slow, unstable or hard to update.',
    ],
    problems: [
      { t: 'Customers who prefer an app', d: 'Ordering and booking on a phone should take a few taps, with live status and notifications.' },
      { t: 'Staff working away from a desk', d: 'Drivers and site teams need tools that work on poor networks and sync later.' },
      { t: 'An app that is hard to maintain', d: 'Crashes, slow screens and store rejections point to code that needs a careful rescue.' },
    ],
    approach: [
      { t: 'Choose the right build', d: 'We compare native and cross-platform options against your budget and device needs.' },
      { t: 'Design for thumbs', d: 'Layouts, gestures and states are designed for one-handed use and small screens.' },
      { t: 'Test on real devices', d: 'We check a range of Android and iOS versions, not only the latest.' },
      { t: 'Publish and maintain', d: 'We prepare store listings, handle review feedback and ship updates.' },
    ],
    capabilities: [
      { t: 'Cross-platform apps', d: 'One codebase for Android and iOS where it fits.' },
      { t: 'Offline-first behaviour', d: 'Local storage and background sync for patchy connections.' },
      { t: 'Push notifications', d: 'Order updates, reminders and alerts that reach the right person.' },
      { t: 'Maps and location', d: 'Live tracking, routes and delivery assignments.' },
      { t: 'Secure sign-in', d: 'Phone or email login with role-based access.' },
      { t: 'App rescue and upgrades', d: 'Audit, stabilise and modernise an existing app.' },
    ],
    tech: [
      { group: 'Apps', items: ['Flutter', 'React Native', 'Kotlin', 'Swift'] },
      { group: 'Services', items: ['Firebase', 'REST APIs', 'Push messaging'] },
      { group: 'Delivery', items: ['Play Console', 'App Store Connect', 'CI builds'] },
    ],
    benefits: ['Faster ordering and booking for customers', 'Staff who can work without signal', 'Fewer crashes after release', 'A release routine you do not have to manage'],
    ctaTitle: 'Plan your mobile app with us',
    seo: { title: 'Mobile App Development', description: 'Android and iOS app development, app audits and rescue by Fyneer Technologies, using Flutter, React Native and native tooling.' },
  },
  {
    slug: 'pwa-development',
    title: 'Progressive web applications',
    nav: 'PWA Development',
    icon: Zap,
    mock: 'pwa',
    summary: 'Installable web apps that load fast, work offline and skip the app store.',
    headline: 'App-like experiences delivered straight from the web',
    intro: [
      'A progressive web app runs in the browser, installs to the home screen and keeps working when the connection drops. It is often the quickest way to get a reliable tool into people’s hands.',
      'We build PWAs for field work, internal tools and customer services where a full store app is more than the job needs.',
    ],
    problems: [
      { t: 'App store friction', d: 'Reviews, updates and downloads slow adoption. A PWA opens from a link and updates itself.' },
      { t: 'Unreliable connectivity', d: 'Forms and checklists should never be lost because the signal dropped.' },
      { t: 'Two codebases to maintain', d: 'A single web codebase can serve phones, tablets and desktops.' },
    ],
    approach: [
      { t: 'Decide what works offline', d: 'We define which data is cached, what can be edited offline and how conflicts resolve.' },
      { t: 'Build the app shell', d: 'A fast first load with a service worker that handles caching.' },
      { t: 'Add install and alerts', d: 'Home-screen install prompts and, where supported, web push.' },
      { t: 'Measure and tune', d: 'We track load time and offline behaviour on real devices.' },
    ],
    capabilities: [
      { t: 'Offline data and sync', d: 'Queue changes locally and send them when online.' },
      { t: 'Installable experience', d: 'Home-screen icon, full-screen layout and splash screen.' },
      { t: 'Fast loading', d: 'Caching strategies and lean bundles for slow networks.' },
      { t: 'Device features', d: 'Camera, file upload and location where the browser allows.' },
      { t: 'Silent updates', d: 'New versions roll out without store approval.' },
      { t: 'Cross-device layouts', d: 'One interface that adapts from phone to desktop.' },
    ],
    tech: [
      { group: 'Client', items: ['React', 'TypeScript', 'Service workers', 'IndexedDB'] },
      { group: 'Server', items: ['Node.js', 'REST APIs'] },
      { group: 'Quality', items: ['Lighthouse audits', 'Device testing'] },
    ],
    benefits: ['Lower cost than two native apps', 'Works with weak or no signal', 'Instant updates for every user', 'Quick to share by link or QR code'],
    ctaTitle: 'See if a PWA is the right fit',
    seo: { title: 'Progressive Web App Development', description: 'Installable, offline-capable progressive web apps built by Fyneer Technologies for field teams, internal tools and customer services.' },
  },
  {
    slug: 'backend-development',
    title: 'Backend and API engineering',
    nav: 'Backend & API',
    icon: Server,
    mock: 'api',
    summary: 'APIs, databases and integrations that keep your products and systems in sync.',
    headline: 'The dependable engine behind your apps and workflows',
    intro: [
      'Behind every good app is a back end that is secure, documented and easy to change. We design APIs and data models that web apps, mobile apps and partner systems can rely on.',
      'We also connect systems that were never designed to talk to each other, so data is entered once and appears where it is needed.',
    ],
    problems: [
      { t: 'Systems that do not talk', d: 'Orders in one tool, stock in another and invoices in a third. We build the integrations between them.' },
      { t: 'Slow or fragile APIs', d: 'Poorly modelled data leads to timeouts and bugs. We rework the structure and queries.' },
      { t: 'Unclear ownership of data', d: 'We define clean models and access rules so everyone works from one source of truth.' },
    ],
    approach: [
      { t: 'Model the data', d: 'We agree entities, relationships and permissions before writing endpoints.' },
      { t: 'Define the contract', d: 'The API is described and reviewed so front-end and partner teams can build in parallel.' },
      { t: 'Build with tests', d: 'Critical paths are covered by automated tests that run on every change.' },
      { t: 'Deploy and observe', d: 'Repeatable releases with logging and alerts to catch problems early.' },
    ],
    capabilities: [
      { t: 'REST API design', d: 'Consistent, versioned and documented endpoints.' },
      { t: 'Authentication and roles', d: 'Token-based sign-in and fine-grained permissions.' },
      { t: 'Database design', d: 'Schemas, migrations, indexing and query tuning.' },
      { t: 'System integrations', d: 'Payment gateways, ERP, CRM, email and SMS providers.' },
      { t: 'Background jobs', d: 'Queues and schedulers for reports, emails and syncs.' },
      { t: 'Security hardening', d: 'Input validation, rate limiting and dependency checks.' },
    ],
    tech: [
      { group: 'Runtime', items: ['Node.js', 'PHP', 'Laravel'] },
      { group: 'Data', items: ['MySQL', 'PostgreSQL', 'Redis'] },
      { group: 'Delivery', items: ['Linux servers', 'Docker', 'Git-based releases'] },
    ],
    benefits: ['One reliable source of truth', 'Faster apps with fewer errors', 'Easier to add features later', 'Security considered from the first endpoint'],
    ctaTitle: 'Talk through your API or integration needs',
    seo: { title: 'Backend and API Development', description: 'API design, database engineering and system integrations from Fyneer Technologies, built with Node.js, PHP and Laravel.' },
  },
  {
    slug: 'it-support',
    title: 'IT support and monitoring',
    nav: 'IT Support',
    icon: Headset,
    mock: 'monitor',
    summary: 'Proactive monitoring and hands-on support that catches issues before they interrupt your business.',
    headline: 'Keep your systems healthy so your team can keep working',
    intro: [
      'Websites, servers and business apps need someone watching them. We monitor what matters, respond when something breaks and keep routine maintenance on schedule.',
      'Support is available for systems we built and for existing setups we take over after a short review.',
    ],
    problems: [
      { t: 'Finding out from customers', d: 'Downtime should reach you as an alert, not as a complaint.' },
      { t: 'No one owns maintenance', d: 'Updates, certificates and backups get missed until something fails.' },
      { t: 'Recovery is untested', d: 'A backup you have never restored is a hope, not a plan.' },
    ],
    approach: [
      { t: 'Review the setup', d: 'We list servers, domains, apps and who depends on them.' },
      { t: 'Set up monitoring', d: 'Uptime, performance and error alerts routed to the right people.' },
      { t: 'Schedule maintenance', d: 'Patches, renewals and backups run on a calendar.' },
      { t: 'Respond and report', d: 'Issues are logged, fixed and summarised in plain language.' },
    ],
    capabilities: [
      { t: 'Uptime and health checks', d: 'Alerts when a site, API or service stops responding.' },
      { t: 'Server administration', d: 'Linux server setup, updates and security configuration.' },
      { t: 'Backups and recovery', d: 'Automated backups and restore tests.' },
      { t: 'Domain, DNS and email', d: 'Records, certificates and mail deliverability.' },
      { t: 'Issue handling', d: 'A support channel for bugs and requests.' },
      { t: 'Security reviews', d: 'Access audits and patching of known vulnerabilities.' },
    ],
    tech: [
      { group: 'Infrastructure', items: ['Linux', 'Cloud hosting', 'cPanel and WHM'] },
      { group: 'Monitoring', items: ['Uptime checks', 'Log review', 'Alerting'] },
      { group: 'Protection', items: ['SSL certificates', 'Backups', 'Firewalls'] },
    ],
    benefits: ['Problems found before users notice', 'Predictable maintenance', 'A restore plan you have tested', 'One contact for technical issues'],
    ctaTitle: 'Ask about support for your systems',
    seo: { title: 'IT Support and Monitoring', description: 'Proactive IT support, server administration, monitoring and backups for business websites and applications from Fyneer Technologies.' },
  },
  {
    slug: 'uipath-automation',
    title: 'UiPath automation',
    nav: 'UiPath Automation',
    icon: Bot,
    mock: 'flow',
    summary: 'Software robots that take over repetitive, rules-based work, with support after go-live.',
    headline: 'Software robots for the repetitive work your team should not be doing',
    intro: [
      'UiPath robots can read documents, copy data between systems and run routine checks around the clock. We design, build and support them so they keep working as your systems change.',
      'We pick processes with clear rules and high volume first, so the benefit is visible quickly.',
    ],
    problems: [
      { t: 'Manual data entry', d: 'Staff retype the same details into several systems. Robots do it consistently.' },
      { t: 'Invoice and document backlogs', d: 'Reading, checking and posting documents can be automated with exceptions sent to a person.' },
      { t: 'Robots that quietly fail', d: 'Without monitoring, a changed screen can stop a bot unnoticed. We watch and maintain them.' },
    ],
    approach: [
      { t: 'Assess candidates', d: 'We score processes by volume, rules and stability to find the best first one.' },
      { t: 'Design the workflow', d: 'Steps, exceptions and approvals are documented and signed off.' },
      { t: 'Build and test', d: 'The robot is built in UiPath Studio and tested against real samples.' },
      { t: 'Run and support', d: 'Orchestrator schedules and logs runs, and we handle changes and failures.' },
    ],
    capabilities: [
      { t: 'Attended and unattended bots', d: 'Assist a person at their desk or run end to end on a server.' },
      { t: 'Document processing', d: 'Extract fields from invoices, forms and emails.' },
      { t: 'Exception handling', d: 'Unusual cases are routed to a person with context.' },
      { t: 'Orchestrator management', d: 'Queues, schedules, credentials and run history.' },
      { t: 'Reporting', d: 'Run counts, failures and time saved.' },
      { t: 'Maintenance', d: 'Fixes when target applications change.' },
    ],
    tech: [
      { group: 'Platform', items: ['UiPath Studio', 'UiPath Orchestrator', 'UiPath Assistant'] },
      { group: 'Targets', items: ['ERP and accounting', 'Web portals', 'Email and Excel'] },
      { group: 'Support', items: ['Run monitoring', 'Change management'] },
    ],
    benefits: ['Fewer manual errors', 'Staff time moved to higher-value work', 'Consistent processing every run', 'Robots that are monitored and maintained'],
    ctaTitle: 'Find your best first process to automate',
    seo: { title: 'UiPath Automation Services', description: 'UiPath robotic process automation design, development and support by Fyneer Technologies for repetitive, rules-based business work.' },
  },
  {
    slug: 'business-automation',
    title: 'Business process automation',
    nav: 'Business Automation',
    icon: Cog,
    mock: 'process',
    summary: 'We map the process first, then automate the steps that cost you the most time.',
    headline: 'Streamline how work moves through your business',
    intro: [
      'Not every bottleneck needs a robot. Sometimes the answer is a better form, an approval workflow, a scheduled report or a simple integration. We look at the whole process and choose the lightest fix that works.',
      'The result is fewer hand-offs, fewer errors and a clear view of where work is waiting.',
    ],
    problems: [
      { t: 'Work stuck in hand-offs', d: 'Requests wait in inboxes for approval. A workflow routes and reminds automatically.' },
      { t: 'Reports built by hand', d: 'Collecting numbers each week eats hours. Scheduled reports pull data from source systems.' },
      { t: 'Processes nobody has written down', d: 'We document how work really happens before changing it.' },
    ],
    approach: [
      { t: 'Map the current process', d: 'We follow a request from start to finish and note delays and rework.' },
      { t: 'Remove before automating', d: 'Unneeded steps are cut first so we do not automate waste.' },
      { t: 'Automate the right steps', d: 'Forms, rules, notifications and integrations, or a robot where needed.' },
      { t: 'Measure the change', d: 'We compare time and error rates before and after.' },
    ],
    capabilities: [
      { t: 'Approval workflows', d: 'Routing, escalation and an audit trail.' },
      { t: 'Digital forms', d: 'Structured intake replacing emails and paper.' },
      { t: 'Scheduled reporting', d: 'Dashboards and emailed summaries from live data.' },
      { t: 'Notifications', d: 'Email, SMS and in-app alerts at the right moment.' },
      { t: 'System connectors', d: 'Move data between tools without retyping.' },
      { t: 'Process documentation', d: 'Clear diagrams your team can maintain.' },
    ],
    tech: [
      { group: 'Workflow', items: ['Custom web workflows', 'UiPath where suited'] },
      { group: 'Integration', items: ['REST APIs', 'Email and SMS', 'Spreadsheets'] },
      { group: 'Insight', items: ['Dashboards', 'Scheduled reports'] },
    ],
    benefits: ['Fewer delays between steps', 'Less rework and fewer mistakes', 'A written, shared view of the process', 'Automation that matches your size'],
    ctaTitle: 'Walk us through a process that slows you down',
    seo: { title: 'Business Process Automation', description: 'Map, simplify and automate business workflows, approvals and reporting with Fyneer Technologies.' },
  },
]

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)
