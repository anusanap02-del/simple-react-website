export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const FEATURES = [
  {
    id: 'fast',
    icon: '⚡',
    title: 'Zero Backend Required',
    description:
      'Runs 100% in the browser as static files. Deploy anywhere like GitHub Pages, Netlify, or Vercel.',
  },
  {
    id: 'responsive',
    icon: '📱',
    title: 'Responsive by Default',
    description:
      'Clean CSS Grid and Flexbox layouts that adapt smoothly from mobile screens to desktop monitors.',
  },
  {
    id: 'theme',
    icon: '🌗',
    title: 'Light & Dark Mode',
    description:
      'Built-in theme switcher using CSS variables and localStorage so visitors keep their preferred look.',
  },
];

export const SHOWCASE_ITEMS = [
  {
    id: 1,
    category: 'Design',
    title: 'Clean Typography System',
    summary: 'Balanced spacing, readable line lengths, and accessible color contrast.',
    details:
      'Built with modern system font stacks and CSS custom properties so you can rebrand the entire site in seconds.',
    tag: 'UI System',
  },
  {
    id: 2,
    category: 'Components',
    title: 'Interactive Filter Tabs',
    summary: 'Instant client-side filtering powered purely by React state.',
    details:
      'No API calls or database queries needed—items filter instantaneously right inside the browser.',
    tag: 'React State',
  },
  {
    id: 3,
    category: 'Templates',
    title: 'Modular Section Architecture',
    summary: 'Each section lives in its own clean JSX component for easy editing.',
    details:
      'Update text and cards in src/data/siteData.js or customize individual components inside src/components/.',
    tag: 'Modular',
  },
  {
    id: 4,
    category: 'Components',
    title: 'Accessible FAQ Accordion',
    summary: 'Smooth expand/collapse behavior with semantic button controls.',
    details:
      'Uses proper aria-expanded attributes and keyboard-friendly controls out of the box.',
    tag: 'A11y Ready',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Does this website need a server or database?',
    answer:
      'No. Everything runs completely on the client side with React and Vite. After building, it compiles into plain HTML, CSS, and JavaScript files.',
  },
  {
    id: 'faq-2',
    question: 'How do I customize the text, colors, or sections?',
    answer:
      'Edit src/data/siteData.js to update copy and cards, and tweak the CSS custom properties at the top of src/index.css to change colors.',
  },
  {
    id: 'faq-3',
    question: 'How does the contact form work without a backend?',
    answer:
      'It validates inputs in React and saves a preview of your submitted message in browser memory/localStorage. You can later wire it to Formspree or Web3Forms if you want email delivery.',
  },
];
