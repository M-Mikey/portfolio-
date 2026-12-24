export const profile = {
  name: 'Mohit Sharma',
  title: 'Full-Stack Developer',
  tagline: 'React.js & ASP.NET Core · 4+ years',
  location: 'New Delhi, India',
  email: 'mohit.9a.sharma@gmail.com',
  phone: '+91-9818240870',
  linkedin: 'https://www.linkedin.com/in/mohit-sharma-a50383239',
  github: 'https://github.com/M-Mikey',
  resume: '/Mohit_Sharma_Resume.pdf',
  summary:
    'Full-stack engineer with 4+ years building production web platforms in React.js and ASP.NET Core on SQL Server and Oracle. Modernized 15 legacy ASPX modules for NIIT, cutting page load time 50% and API response time 60%, and was the sole developer of the project-management platform for Honda Motorcycle & Scooter India’s Manesar plant. Brings three years of real-time industrial systems work (PLC, SCADA and MES integration) that few web developers have. Currently building React.js features and Combit reports for the Catalis Tax platform.',
};

export const stats = [
  { value: '4+', label: 'Years building production software' },
  { value: '15', label: 'Legacy ASPX modules modernized' },
  { value: '50%', label: 'Faster page loads for NIIT' },
  { value: '60%', label: 'Faster API responses' },
];

export const skills = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript (ES6+)', 'SQL'] },
  { group: 'Frontend', items: ['React.js', 'Redux', 'HTML5', 'CSS3'] },
  {
    group: 'Backend',
    items: ['ASP.NET Core Web API', 'EF Core', 'LINQ', 'JWT / OAuth 2.0', 'REST API versioning', 'SignalR', 'Serilog'],
  },
  { group: 'Data', items: ['SQL Server', 'Oracle (stored procedures, query optimization)'] },
  {
    group: 'Cloud & DevOps',
    items: ['Azure DevOps Pipelines', 'Azure App Service', 'Azure Service Bus', 'Git', 'CI/CD'],
  },
  { group: 'Reporting', items: ['Combit Report Server'] },
  {
    group: 'Industrial',
    items: ['Modbus TCP/RTU', 'RS232/RS485', 'PLC integration', 'SCADA', 'MES', 'Windows Forms'],
  },
  {
    group: 'Practices',
    items: ['Agile/Scrum', 'Jira', 'Code review', 'SOLID', 'Clean architecture', 'AI-assisted development (Claude)'],
  },
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'programming.com',
    context: 'Project: Catalis Tax',
    period: 'Sep 2026 – Present',
    points: [
      'Build React.js features for the Catalis Tax platform, shipping Jira-tracked work through code review in an Agile team.',
      'Design and maintain tax reports on Combit Report Server, from report templates and data binding to server-side generation and delivery.',
    ],
  },
  {
    role: '.NET Developer',
    company: 'Net Connect Global',
    context: 'Client: Honda Motorcycle & Scooter India (HMSI), Manesar Plant · Sole full-stack developer on Project Hub',
    period: 'Mar 2026 – Jun 2026',
    points: [
      'Built and shipped Project Hub (React.js, ASP.NET Core, Oracle), the plant’s project-management platform, covering project lifecycle, task hierarchies and approval workflows for 5+ roles, replacing spreadsheet-based tracking.',
      'Owned the backend architecture end to end: layered Controller → Service → Repository design across 5+ Oracle entities with referential integrity and stored procedures.',
      'Eliminated duplicate records with layered defenses: debounced client-side checks, server-side validation, and an Oracle UNIQUE constraint as the final guarantee.',
      'Implemented OTP email verification through Oracle stored procedures, with an environment-aware bypass so QA could test in UAT without production risk.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Tech Bliss Digital',
    context: 'Client: NIIT Limited · 6-month fixed-term contract',
    period: 'Sep 2025 – Feb 2026',
    points: [
      'Led modernization of 15 legacy ASPX modules to ASP.NET Core and React.js, cutting page load time 50% (3s → 1.5s) and API response time 60% (500ms → 200ms).',
      'Shipped weekly zero-downtime releases through Azure DevOps Pipelines, using an API gateway to route traffic during rollout.',
      'Built versioned REST endpoints secured with JWT/OAuth 2.0, and a reusable Redux component library the team adopted as its standard.',
      'Drove SOLID and clean-architecture adoption through structured code review, reducing repeat PR feedback.',
    ],
  },
  {
    role: 'Software Consultant',
    company: 'YNV Technologies',
    period: 'Apr 2024 – Apr 2025',
    points: [
      'Designed ASP.NET Core Web APIs for real-time ERP/MES systems across multiple manufacturing facilities; introduced API versioning and structured logging as company-wide standards.',
      'Built React.js dashboards for live production monitoring over WebSockets, bringing PLC data (Modbus TCP/RTU, RS232/RS485) into plant SCADA telemetry.',
    ],
  },
  {
    role: 'Junior Software Developer',
    company: 'YNV Technologies',
    period: 'May 2022 – Mar 2024',
    points: [
      'Built a footfall analytics system that turns real-time multi-zone sensor data into a React.js dashboard with live counts, hourly trends and zone heatmaps.',
      'Developed IMAS assembly-line automation, integrating PLC sensors and actuators over serial protocols for automated quality checks and QR-code part traceability.',
      'Delivered a weighbridge application that integrates industrial load cells with a .NET backend to capture gross, tare and net weights for heavy vehicles automatically.',
    ],
  },
];

export const projects = [
  {
    title: 'ProjectFlow',
    featured: true,
    stack: ['React 19', 'React Router', 'Bootstrap', 'In-browser mock API'],
    description:
      'Project management and approval app you can try without signing up. Pick a role, then create a project, approve it, accept it and complete its tasks. The demo has no server: a mock API in the browser applies the workflow rules and keeps each visitor’s data private.',
    image: { src: '/projectflow.webp', alt: 'ProjectFlow projects page: six project cards, each showing its stage from approval to done', width: 1600, height: 946 },
    live: 'https://projectflow-demo.vercel.app',
    note: 'Code walkthrough on request',
  },
  {
    title: 'SmartFactoryPipeline',
    featured: true,
    stack: ['.NET 8', 'ASP.NET Core', 'Azure Service Bus', 'EF Core', 'Oracle 19c'],
    description:
      'Industrial telemetry ingestion API: an ASP.NET Core service accepts machine readings and publishes them to an Azure Service Bus queue. The EF Core and Oracle data model is in place; the queue consumer that writes readings to the database is the next step.',
    github: 'https://github.com/M-Mikey/SmartFactoryPipeline',
  },
  {
    title: 'PharmacyApp',
    stack: ['ASP.NET Core 8', 'REST API', 'JavaScript', 'Layered architecture'],
    description:
      'Pharmacy stock and sales app: an ASP.NET Core 8 REST API with controllers, services, repositories and error-handling middleware, plus a vanilla JS single-page frontend. Medicine CRUD with search, and sales that update stock automatically.',
    github: 'https://github.com/M-Mikey/PharmacyApp',
  },
  {
    title: 'SmartAppointmentAPI',
    stack: ['.NET 8', 'ASP.NET Core Identity', 'JWT', 'EF Core', 'SQL Server'],
    description:
      'Appointment-booking API foundation with secure sign-up and login: ASP.NET Core Identity, signed JWTs, role-restricted registration, account lockout and Swagger with bearer auth.',
    note: 'Private repository, walkthrough on request',
  },
  {
    title: 'LegacyLift',
    stack: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query'],
    description:
      'Frontend for a tool that migrates legacy ASP.NET Web Forms (.aspx) pages to React: screens to upload pages, track migration jobs and review the generated code. Needs its API running locally.',
    github: 'https://github.com/M-Mikey/LegacyLift',
  },
  {
    title: 'Enterprise Dashboard',
    stack: ['React 18', 'Recharts', 'Framer Motion', 'Vite'],
    description:
      'Monitoring dashboard UI with auto-updating metrics, charts, and a notification center with filtering and search. The demo runs on simulated data.',
    live: 'https://notification-dashboard-react.vercel.app',
    github: 'https://github.com/M-Mikey/enterprise-dashboard-react',
  },
];

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Global Institute of Technology and Management, Rohtak (Maharshi Dayanand University)',
  year: '2021',
};

export const caseStudies = [
  {
    id: 'project-hub',
    title: 'Project Hub for Honda’s Manesar plant',
    client: 'Honda Motorcycle & Scooter India · Net Connect Global',
    role: 'Sole full-stack developer',
    stack: ['React.js', 'ASP.NET Core', 'Oracle', 'Stored procedures'],
    headline: 'Replaced spreadsheet-based project tracking with a platform for 5+ roles.',
    problem:
      'Projects at the plant were tracked in spreadsheets, with no single view of the project lifecycle, task ownership or approvals across the roles involved.',
    approach: [
      'Built the full platform alone: project lifecycle, task hierarchies and approval workflows for 5+ roles.',
      'Designed a layered Controller → Service → Repository backend across 5+ Oracle entities with referential integrity and stored procedures.',
      'Stopped duplicate records with three layers: debounced client-side checks, server-side validation and an Oracle UNIQUE constraint as the final guarantee.',
      'Added OTP email verification through Oracle stored procedures, with an environment-aware bypass so QA could test in UAT safely.',
    ],
    flow: ['React.js UI', 'ASP.NET Core Controllers', 'Service layer', 'Repository layer', 'Oracle (stored procedures)'],
    results: [
      { value: '5+', label: 'Roles with approval workflows' },
      { value: '5+', label: 'Oracle entities designed' },
      { value: '1', label: 'Developer, end to end' },
    ],
    live: 'https://projectflow-demo.vercel.app',
    liveLabel: 'Try the demo version (fictional data)',
  },
  {
    id: 'niit-modernization',
    title: 'Modernizing 15 legacy ASPX modules for NIIT',
    client: 'NIIT Limited · Tech Bliss Digital',
    role: 'Led the modernization',
    stack: ['ASP.NET Core', 'React.js', 'Redux', 'JWT / OAuth 2.0', 'Azure DevOps'],
    headline: 'Cut page load time 50% and API response time 60%.',
    problem:
      'Fifteen legacy ASP.NET Web Forms (ASPX) modules were slow, hard to change and could not be released safely without downtime.',
    approach: [
      'Rebuilt the modules on ASP.NET Core and React.js, with versioned REST endpoints secured by JWT/OAuth 2.0.',
      'Created a reusable Redux component library that the team adopted as its standard.',
      'Shipped weekly zero-downtime releases through Azure DevOps Pipelines, using an API gateway to route traffic during rollout.',
      'Drove SOLID and clean-architecture adoption through structured code review, reducing repeat PR feedback.',
    ],
    flow: ['React.js + Redux', 'API gateway', 'Versioned REST APIs (JWT)', 'ASP.NET Core services', 'Azure DevOps CI/CD'],
    results: [
      { value: '3s → 1.5s', label: 'Page load time' },
      { value: '500 → 200ms', label: 'API response time' },
      { value: '15', label: 'Modules modernized' },
    ],
  },
  {
    id: 'smart-factory',
    title: 'SmartFactoryPipeline: queue-based machine telemetry',
    client: 'Personal project · open source',
    role: 'Designer and developer',
    stack: ['.NET 8', 'ASP.NET Core', 'Azure Service Bus', 'EF Core', 'Oracle 19c'],
    headline: 'Takes machine readings in through an API and hands them to a message queue.',
    problem:
      'Machine readings from PLCs need to be captured reliably and stored for analysis without tying the plant to a single, fragile point-to-point integration.',
    approach: [
      'An ASP.NET Core API accepts machine readings.',
      'Each reading is published to an Azure Service Bus queue, decoupling producers from consumers.',
      'Modeled the readings in EF Core with an Oracle 19c migration. The consumer that reads the queue and saves to Oracle is not built yet.',
      'Builds on three years of real-time industrial work with Modbus, SCADA and MES systems.',
    ],
    flow: ['Machine readings', 'ASP.NET Core API', 'Azure Service Bus queue', 'Consumer (planned)', 'Oracle 19c (planned)'],
    results: [
      { value: '.NET 8', label: 'Modern runtime' },
      { value: 'Queue-based', label: 'Decoupled ingestion' },
      { value: 'Open source', label: 'Code on GitHub' },
    ],
    github: 'https://github.com/M-Mikey/SmartFactoryPipeline',
  },
];
