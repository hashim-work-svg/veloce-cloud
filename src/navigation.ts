import { getPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Platform',
      links: [
        {
          text: 'Edge Compute',
          href: getPermalink('/#features'),
        },
        {
          text: 'Quickstart CLI',
          href: getPermalink('/#quick-start'),
        },
        {
          text: 'Deployment Workflow',
          href: getPermalink('/#steps'),
        },
        {
          text: 'FAQ',
          href: getPermalink('/#faqs'),
        },
      ],
    },
    {
      text: 'Services',
      href: getPermalink('/services'),
    },
    {
      text: 'Pricing',
      href: getPermalink('/pricing'),
    },
    {
      text: 'About',
      href: getPermalink('/about'),
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
  ],
  actions: [{ text: 'Deploy Free', href: getPermalink('/pricing'), variant: 'primary' }],
};

export const footerData = {
  links: [
    {
      title: 'Platform',
      links: [
        { text: 'Edge Compute', href: getPermalink('/#features') },
        { text: 'Global Network', href: getPermalink('/services') },
        { text: 'Cloud Automation', href: getPermalink('/#steps') },
        { text: 'Pricing & Plans', href: getPermalink('/pricing') },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { text: 'Zero-Downtime CI/CD', href: getPermalink('/services') },
        { text: 'Kubernetes Fleet', href: getPermalink('/services') },
        { text: 'Edge AI Inference', href: getPermalink('/services') },
        { text: 'Multi-Region Failover', href: getPermalink('/services') },
      ],
    },
    {
      title: 'Developers',
      links: [
        { text: 'Quickstart CLI', href: getPermalink('/#quick-start') },
        { text: 'FAQ', href: getPermalink('/#faqs') },
        { text: 'GitHub Repository', href: 'https://github.com/hashim-work-svg/veloce-cloud' },
        { text: 'MIT License', href: 'https://github.com/hashim-work-svg/veloce-cloud/blob/main/LICENSE.md' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About Veloce Cloud', href: getPermalink('/about') },
        { text: 'Contact Sales', href: getPermalink('/contact') },
        { text: 'Privacy Policy', href: getPermalink('/privacy') },
        { text: 'Terms of Service', href: getPermalink('/terms') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/hashim-work-svg/veloce-cloud' },
  ],
  footNote: `
    © ${new Date().getFullYear()} <strong>Veloce Cloud</strong> · Customized from the MIT-licensed
    <a class="text-sky-600 underline dark:text-sky-400" href="https://github.com/arthelokyo/astrowind">arthelokyo/astrowind</a>
    template.
  `,
};
