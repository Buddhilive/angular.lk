export interface SidebarNavLink {
  title: string;
  url: string;
  isActive?: boolean;
}

export interface SidebarNavGroup {
  title: string;
  url: string;
  items: SidebarNavLink[];
}

export const SIDEBAR_VERSIONS = ['1.0.1', '1.1.0-alpha', '2.0.0-beta1'];

export const SIDEBAR_DOCS_NAV: SidebarNavGroup[] = [
  {
    title: 'Getting Started',
    url: '#getting-started',
    items: [
      { title: 'Installation', url: '#installation' },
      { title: 'Project Structure', url: '#project-structure' },
    ],
  },
  {
    title: 'Building Your Application',
    url: '#building-your-application',
    items: [
      { title: 'Routing', url: '#routing' },
      { title: 'Data Fetching', url: '#data-fetching', isActive: true },
      { title: 'Rendering', url: '#rendering' },
      { title: 'Caching', url: '#caching' },
      { title: 'Styling', url: '#styling' },
      { title: 'Optimizing', url: '#optimizing' },
      { title: 'Configuring', url: '#configuring' },
      { title: 'Testing', url: '#testing' },
      { title: 'Authentication', url: '#authentication' },
      { title: 'Deploying', url: '#deploying' },
    ],
  },
  {
    title: 'API Reference',
    url: '#api-reference',
    items: [
      { title: 'Components', url: '#components' },
      { title: 'File Conventions', url: '#file-conventions' },
      { title: 'Functions', url: '#functions' },
      { title: 'CLI', url: '#cli' },
    ],
  },
  {
    title: 'Architecture',
    url: '#architecture',
    items: [
      { title: 'Accessibility', url: '#accessibility' },
      { title: 'Fast Refresh', url: '#fast-refresh' },
      { title: 'Supported Browsers', url: '#supported-browsers' },
    ],
  },
];

export const SIDEBAR_USER = {
  name: 'shadcn',
  email: 'm@example.com',
  avatar: '/avatars/shadcn.svg',
};

export const SIDEBAR_TEAMS = [
  { name: 'Acme Inc', plan: 'Enterprise' },
  { name: 'Acme Corp.', plan: 'Startup' },
  { name: 'Evil Corp.', plan: 'Free' },
];

export const SIDEBAR_PROJECTS = [
  { name: 'Design Engineering', url: '#design-engineering' },
  { name: 'Sales & Marketing', url: '#sales-marketing' },
  { name: 'Travel', url: '#travel' },
];
