import { ToolDefinition } from './tools-data';
import { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://toolhub.dev';
const SITE_NAME = 'ToolHub';

export function generateToolMetadata(tool: ToolDefinition): Metadata {
  return {
    title: `${tool.title} - Free Online Tool`,
    description: tool.metaDescription,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.title} - Free Online Tool`,
      description: tool.metaDescription,
      url: `${SITE_URL}/tools/${tool.slug}`,
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${tool.title} - Free Online Tool`,
      description: tool.metaDescription,
    },
    alternates: {
      canonical: `${SITE_URL}/tools/${tool.slug}`,
    },
  };
}

export function generateToolJsonLd(tool: ToolDefinition): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.title,
    description: tool.description,
    url: `${SITE_URL}/tools/${tool.slug}`,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    browserRequirements: 'Requires JavaScript',
  };
}

export function generateFaqJsonLd(tool: ToolDefinition): object | null {
  if (!tool.faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function generateBreadcrumbJsonLd(tool: ToolDefinition): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: tool.category.charAt(0).toUpperCase() + tool.category.slice(1) + ' Tools', item: `${SITE_URL}/#${tool.category}` },
      { '@type': 'ListItem', position: 3, name: tool.title, item: `${SITE_URL}/tools/${tool.slug}` },
    ],
  };
}
