export type Guide = {
  slug: string;
  /** H1 */
  title: string;
  metaTitle: string;
  metaDescription: string;
  topic: 'Microsoft 365' | 'Data and Fabric' | 'Cloud' | 'Security' | 'AI' | 'Business software';
  tags: string[];
  published: string;
  updated: string;
  /** Matching service page slug or path, for the call to action and cross links. */
  service: { href: string; name: string };
  /** Direct answer shown first, written to be quotable on its own. */
  answer: string;
  /** Small markdown subset: ##, ###, lists, tables, > callouts, [links](), **bold**, {{m365-calc}} and {{fabric-calc}}. */
  body: string;
  faqs: { q: string; a: string }[];
  sources?: { name: string; url: string }[];
  related: string[];
};
