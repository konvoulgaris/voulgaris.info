interface Role {
  title: string
  organization: string
  dates: string
  summary: string
  highlights?: string[]
}

export const roles: Role[] = [
  {
    title: 'Software Engineer',
    organization: 'Desquared',
    dates: 'September 2024 – Present',
    summary: 'I build backend services for Wave CXM, a customer experience platform serving over 2.5 million customers.',
    highlights: [
      'Led technical delivery for a European telecom provider, from architecture and infrastructure through ongoing support.',
      'Moved services into a monorepo and introduced RabbitMQ to reduce the number of direct HTTP calls between services.',
      'Led infrastructure deployments using Terraform during the move to AWS.',
      'Increased throughput by 600% on an endpoint handling around 2,000 requests per minute by removing a nested scan.',
      'Cut memory usage by 30% by changing how services manage database connections.'
    ]
  },
  {
    title: 'Software Engineer',
    organization: 'Hellenic Navy',
    dates: 'October 2023 – September 2024',
    summary: 'At the Directorate of Cyber Defense, I built pipelines for processing multimedia data and interfaces that let people search it without writing code. I also worked night shifts as a Level 1 security operations analyst.'
  },
  {
    title: 'Seaman',
    organization: 'Hellenic Navy',
    dates: 'September 2023 – September 2024',
    summary: 'I specialized in computers and networks during my military service.'
  },
  {
    title: 'Associate Researcher',
    organization: 'University of Piraeus Research Center',
    dates: 'May 2023 – September 2024',
    summary: 'I worked on the European XR5.0 project as part of my research in information systems, data processing and cloud computing.'
  },
  {
    title: 'Assistant Researcher',
    organization: 'University of Piraeus Research Center',
    dates: 'November 2020 – May 2023',
    summary: 'I developed APIs and event-driven data pipelines for Diastema and helped deploy a private cloud with OpenStack and Kubernetes. I published research on cloud computing and presented it at international conferences.'
  },
  {
    title: 'Web Developer',
    organization: 'Freelance',
    dates: 'March 2019 – September 2023',
    summary: 'I built and maintained websites for accounting and tourism businesses, including payment integrations and accessibility improvements.'
  },
  {
    title: 'Office Employee',
    organization: 'BDO Greece',
    dates: 'March 2019 – September 2020',
    summary: 'I built Excel tools to help the administration team manage employee time records.'
  }
]

export const skills = ['Go', 'Python', 'JavaScript', 'Node.js', 'Rust', 'PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Docker', 'Linux', 'Kubernetes', 'AWS', 'Terraform']
