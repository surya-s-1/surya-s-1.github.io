export interface AppProject {
  id: string;
  title: string;
  url: string;
  description: string;
  techStack: string[];
}

export const TECH_ICONS: Record<string, string> = {
  'Next.js': '/nextjs.svg',
  NestJS: '/nestjs.svg',
  Postgres: '/postgres.svg',
  Kafka: '/kafka.svg',
  NodeJS: '/nodejs.svg',
  S3: '/s3.svg',
  Cloudflare: '/cloudflare.svg',
  'OAuth2 Proxy': '/oauth2-proxy.svg',
  Keycloak: '/keycloak.svg',
  Redis: '/redis.svg',
  'Redis Streams': '/redis.svg',
  BullMQ: '/bullmq.svg',
};

export const APPS: AppProject[] = [
  {
    id: 'multi-tenant-publishing-platform',
    title: 'Multi-Tenant Publishing Platform',
    url: 'https://blog.suryasathi.com',
    description: 'A multi-tenant blogging platform with publication-scoped RBAC and rich-text editing, backed by OAuth2 Proxy with Keycloak for auth, transactional outbox pattern for reliable event delivery and BullMQ for worker job management.',
    techStack: [
      'Next.js',
      'NestJS',
      'NodeJS',
      'Postgres',
      'S3',
      'Redis Streams',
      'BullMQ',
      'OAuth2 Proxy',
      'Keycloak',
      'Cloudflare'
    ],
  },
  {
    id: 'todo-legacy',
    title: 'Todo (Legacy)',
    url: 'https://todolegacy.suryasathi.com',
    description: 'A minimal CRUD implementation of a todo app with basic authentication.',
    techStack: ['Next.js', 'NestJS', 'Postgres'],
  },
];
