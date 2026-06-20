export const projects = [
  {
    slug: 'personal-ai-agent-workspace',
    title: 'Personal AI Agent Workspace',
    status: 'Production-minded Alpha',
    category: 'AI Workspace / Backend System',
    summary:
      'A private AI agent control center for managing agents, skills, provider settings, approvals, activity logs, and safe workflow previews.',
    problem:
      'AI agent tools can become risky when they execute workflows, use credentials, or attach external skills without clear safety boundaries. The goal was to design a private workspace where agents, skills, approvals, and provider settings can be managed safely before enabling real runtime execution.',
    solution:
      'Built a modular FastAPI backend and a Next.js workspace UI with strict safety rules. The system supports authentication, agents, skill import lifecycle, active skills, activity logs, approval records, provider settings, encrypted API key storage, and preview-only routing/workflow behavior.',
    tech: [
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'Next.js',
      'JavaScript',
      'Tailwind CSS',
      'JWT',
      'Google Cloud Run',
      'Vercel',
      'Neon'
    ],
    highlights: [
      'Designed backend modules using route-service-repository structure.',
      'Implemented JWT authentication, agent CRUD, active skills, and activity log surfaces.',
      'Built GitHub skill import flow with preview, quarantine, approve/reject, attach, and active-skill view.',
      'Added encrypted API key vault with masked display and no raw secret exposure.',
      'Deployed backend to Google Cloud Run and frontend to Vercel with Neon PostgreSQL.'
    ],
    architecture: [
      'Vercel Next.js frontend',
      'FastAPI backend on Google Cloud Run',
      'Neon PostgreSQL database',
      'JWT-based authentication',
      'Encrypted provider API key storage',
      'Preview-only workflow and routing surfaces'
    ],
    outcome:
      'Demonstrates production-minded backend design, safety-first feature planning, cloud deployment, testing discipline, and complex feature orchestration without enabling unsafe execution paths.',
    links: {
      demo: '',
      source: ''
    }
  },
  {
    slug: 'erp-workflow-printing-operations',
    title: 'ERP Workflow System for Printing Operations',
    status: 'Internal Tool',
    category: 'ERP / Business Workflow',
    summary:
      'A business workflow application for managing BKOrder, Sales 103, Invoice 103, BKPt, and Bank 103 processes.',
    problem:
      'Printing operations need a structured flow from order creation to invoice and banking records. Manual tracking can create duplicate work, unclear status, and reporting issues.',
    solution:
      'Built an ERP-style workflow application that stores business process data in PostgreSQL, connects order/invoice stages, and supports Excel import preview before committing data.',
    tech: [
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Pydantic',
      'Next.js',
      'Tailwind CSS',
      'Excel Import',
      'Cloud Run',
      'Vercel',
      'Neon'
    ],
    highlights: [
      'Mapped business flow from BKOrder to Sales 103, Invoice 103, BKPt, and Bank 103.',
      'Implemented database-backed workflow tracking for operational data.',
      'Built Excel import preview and commit flow to reduce input mistakes.',
      'Prepared deployment architecture using Vercel frontend, Cloud Run backend, and Neon database.'
    ],
    architecture: [
      'Next.js frontend dashboard',
      'FastAPI REST API',
      'PostgreSQL relational schema',
      'Excel import preview and commit pipeline',
      'Cloud deployment-ready architecture'
    ],
    outcome:
      'Shows ability to translate real business operations into database schema, API flow, and usable internal software.',
    links: {
      demo: '',
      source: ''
    }
  },
  {
    slug: 'bk-smart-smk-counseling-system',
    title: 'BK Smart SMK Counseling Management System',
    status: 'Education System',
    category: 'School Management / Supabase',
    summary:
      'A school counseling management system for students, counseling records, digital confession box, reports, and role-based access.',
    problem:
      'School counseling teams need a secure and organized way to manage student records, counseling history, reports, and student communication while keeping access limited by role.',
    solution:
      'Built a role-based web app using Next.js and Supabase with separate access for admin, guru BK, siswa, and kepala sekolah. The system supports student data, counseling records, reporting, and digital confession features.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Supabase Auth',
      'RLS'
    ],
    highlights: [
      'Designed role-based access for admin, guru_bk, siswa, and kepala_sekolah.',
      'Implemented student search, counseling records, reports, and digital confession box.',
      'Used Supabase Auth and Row Level Security for data access control.',
      'Optimized flow for thousands of student records.'
    ],
    architecture: [
      'Next.js frontend',
      'Supabase Auth',
      'PostgreSQL tables with RLS policies',
      'Role-based dashboard surfaces',
      'Student search and reporting modules'
    ],
    outcome:
      'Highlights full-stack product thinking, role-based security, education workflows, and scalable school data management.',
    links: {
      demo: '',
      source: ''
    }
  },
  {
    slug: 'web3-game-operations-reporting-tool',
    title: 'Web3 Game Operations Reporting Tool',
    status: 'Operations Tool',
    category: 'Web3 / Reporting',
    summary:
      'An internal tool for managing and reporting Cross the Ages game account activity for a large scholarship-based gaming operation.',
    problem:
      'Large game scholarship operations need consistent reporting for many game accounts and workers. Manual reporting is hard to maintain when account volume grows.',
    solution:
      'Built tooling around external API data and reporting needs to help track token earning activity and support weekly operational reports for a large account base.',
    tech: ['Python', 'PostgreSQL', 'Neon', 'HTML', 'External API Integration', 'Data Reporting'],
    highlights: [
      'Integrated Cross the Ages API to collect token earning data.',
      'Supported weekly reporting for 1,000+ game accounts.',
      'Helped manage operational data for 200+ scholarship workers.',
      'Worked in a remote Web3/NFT gaming environment with an international founder.'
    ],
    architecture: [
      'Python data processing',
      'External API integration',
      'PostgreSQL/Neon data storage',
      'HTML frontend surface',
      'Weekly reporting workflow'
    ],
    outcome:
      'Shows real operational experience, API integration, reporting discipline, and ability to support high-volume data workflows.',
    links: {
      demo: '',
      source: ''
    }
  },
  {
    slug: 'student-counseling-core-api',
    title: 'Student Counseling Core API',
    status: 'API Project',
    category: 'Backend API',
    summary:
      'A backend API for managing student counseling data with authentication, role-based access, CRUD, pagination, search, and tests.',
    problem:
      'A counseling system needs a reliable backend foundation before building complex UI features. The API must support secure access, clean data operations, and maintainable development.',
    solution:
      'Built a FastAPI backend with PostgreSQL, SQLAlchemy, Alembic migrations, JWT authentication, role-based behavior, CRUD endpoints, pagination, search, and automated tests.',
    tech: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'JWT', 'Pydantic', 'Pytest'],
    highlights: [
      'Built REST API using clean backend architecture.',
      'Implemented authentication, roles, CRUD, pagination, and search.',
      'Added automated tests for core API behavior.',
      'Prepared backend foundation suitable for a school counseling product.'
    ],
    architecture: [
      'FastAPI route layer',
      'Service and repository logic',
      'PostgreSQL schema migrations with Alembic',
      'JWT authentication',
      'Pytest-based verification'
    ],
    outcome:
      'Demonstrates backend fundamentals: API design, authentication, database modeling, migrations, and testing.',
    links: {
      demo: '',
      source: ''
    }
  }
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
