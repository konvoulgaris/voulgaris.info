interface Role {
  title: string
  organization: string
  dates: string
  summary?: string
  highlights?: string[]
}

export const roles: Role[] = [
  {
    title: 'Software Engineer',
    organization: 'Desquared',
    dates: 'September 2024 – Present',
    highlights: [
      'Build and maintain scalable backend services for Wave CXM, a customer experience management platform serving 2.5M+ customers.',
      'Led the full technical delivery for a major EU telecommunications provider, covering architecture, specifications, infrastructure, feature development, and ongoing support.',
      'Led the migration to a monorepo and event-driven architecture with RabbitMQ, reducing HTTP service-to-service bottlenecks.',
      'Led infrastructure-as-code deployments as part of the company’s transition to AWS.',
      'Drove database and service-level performance optimizations across query indexing, schema design, messaging-based decoupling, and connection pooling. Delivered a 600% throughput improvement on a ~2,000 RPM endpoint by eliminating a quadratic nested scan, and reduced memory usage by 30% through improved database connection management.',
      'Onboarded 2 engineers and actively participated in the technical interview process.',
      'Carry on-call duties as part of regular engineering responsibilities.'
    ]
  },
  {
    title: 'Mandatory military service',
    organization: 'Hellenic Navy',
    dates: 'September 2023 – September 2024',
    summary: '12-month mandatory tenure as a Greek male citizen specializing in Electronic Computers and Networks',
    highlights: [
      'Built data processing and retrieval pipelines for confidential multimedia data, and developed frontend interfaces to give less technical users access to the toolchain.',
      'Served as a Level 1 SOC Analyst on night shifts.'
    ]
  },
  {
    title: 'Associate Researcher',
    organization: 'University of Piraeus Research Center',
    dates: 'May 2023 – September 2024',
    summary: 'Continued research in Information Systems, Data Processing, and Cloud Computing, participating in the European Research Project XR5.0'
  },
  {
    title: 'Assistant Researcher',
    organization: 'University of Piraeus Research Center',
    dates: 'November 2020 – May 2023',
    highlights: [
      'Contributed to the National Research Project Diastema.',
      'Developed API and event-driven services and data pipelines for Data-as-a-Service scenarios.',
      'Helped deploy and maintain a private OpenStack cloud and Kubernetes cluster on Ubuntu servers.',
      'Published research in cloud computing and presented findings at global conferences.'
    ]
  }
]
