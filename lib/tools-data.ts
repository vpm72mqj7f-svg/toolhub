export interface ToolDefinition {
  slug: string;
  title: string;
  description: string;
  metaDescription: string;
  keywords: string[];
  category: 'text' | 'seo' | 'color' | 'encoder';
  component: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const categories: Record<string, { label: string; description: string; icon: string }> = {
  text: { label: 'Text & String Tools', description: 'Format, convert, and manipulate text and strings', icon: '📝' },
  seo: { label: 'SEO & Marketing Tools', description: 'Optimize your website for search engines', icon: '🔍' },
  color: { label: 'Color & Design Tools', description: 'Pick colors, generate gradients and CSS effects', icon: '🎨' },
  encoder: { label: 'Encoder & Decoder Tools', description: 'Encode and decode various formats', icon: '🔐' },
};

export const tools: ToolDefinition[] = [
  // ===== TEXT & STRING TOOLS =====
  {
    slug: 'json-formatter',
    title: 'JSON Formatter & Validator',
    description: 'Format, beautify, and validate JSON data instantly in your browser. Free online JSON formatter with syntax highlighting and error detection.',
    metaDescription: 'Free online JSON formatter and validator. Beautify, minify, and validate JSON data instantly in your browser. No signup required.',
    keywords: ['json formatter', 'json validator', 'json beautifier', 'format json online', 'validate json', 'pretty print json'],
    category: 'text',
    component: 'JsonFormatter',
    faqs: [
      { question: 'Is this JSON formatter free?', answer: 'Yes, this tool is completely free to use with no signup required.' },
      { question: 'Is my data secure?', answer: 'All processing happens in your browser. Your data is never sent to any server.' },
      { question: 'What JSON formats are supported?', answer: 'This tool supports standard JSON including objects, arrays, strings, numbers, booleans, and null values.' },
    ],
    relatedSlugs: ['json-to-csv', 'json-to-xml', 'base64-encode-decode'],
  },
  {
    slug: 'json-to-csv',
    title: 'JSON to CSV Converter',
    description: 'Convert JSON data to CSV format instantly. Free online JSON to CSV converter that handles nested objects and arrays.',
    metaDescription: 'Free online JSON to CSV converter. Transform JSON arrays into CSV format instantly. Download results as a CSV file.',
    keywords: ['json to csv', 'convert json to csv', 'json to csv converter', 'json to csv online'],
    category: 'text',
    component: 'JsonToCsv',
    faqs: [
      { question: 'Can I convert nested JSON to CSV?', answer: 'Yes, nested objects are flattened and array values are joined with semicolons.' },
      { question: 'How do I download the CSV?', answer: 'Click the download button after conversion to save the CSV file.' },
    ],
    relatedSlugs: ['json-formatter', 'json-to-xml'],
  },
  {
    slug: 'json-to-xml',
    title: 'JSON to XML Converter',
    description: 'Convert JSON data to XML format online. Free tool that transforms JSON objects into well-formed XML documents.',
    metaDescription: 'Free online JSON to XML converter. Transform JSON into well-formed XML documents instantly in your browser.',
    keywords: ['json to xml', 'convert json to xml', 'json to xml converter', 'json to xml online'],
    category: 'text',
    component: 'JsonToXml',
    faqs: [
      { question: 'How are arrays handled in XML?', answer: 'Arrays are converted to repeated XML elements with the array name as the parent tag.' },
    ],
    relatedSlugs: ['json-formatter', 'json-to-csv', 'html-to-markdown'],
  },
  {
    slug: 'base64-encode-decode',
    title: 'Base64 Encode & Decode',
    description: 'Encode text to Base64 or decode Base64 strings instantly. Free online Base64 encoder and decoder with UTF-8 support.',
    metaDescription: 'Free online Base64 encoder and decoder. Encode text to Base64 or decode Base64 strings with full UTF-8 support.',
    keywords: ['base64 encode', 'base64 decode', 'base64 converter', 'base64 encoder online', 'base64 decoder online'],
    category: 'text',
    component: 'Base64EncodeDecode',
    faqs: [
      { question: 'Does it support UTF-8 characters?', answer: 'Yes, this tool fully supports UTF-8 encoding for international characters.' },
      { question: 'What is Base64 used for?', answer: 'Base64 is commonly used to encode binary data for email, data URLs, and API payloads.' },
    ],
    relatedSlugs: ['url-encode-decode', 'hash-generator', 'html-entity'],
  },
  {
    slug: 'url-encode-decode',
    title: 'URL Encode & Decode',
    description: 'Encode or decode URL components instantly. Free online URL encoder and decoder using encodeURIComponent and decodeURIComponent.',
    metaDescription: 'Free online URL encoder and decoder. Encode or decode URL components instantly with proper percent-encoding support.',
    keywords: ['url encode', 'url decode', 'url encoder online', 'url decoder online', 'percent encoding', 'uri encoding'],
    category: 'text',
    component: 'UrlEncodeDecode',
    faqs: [
      { question: 'What is URL encoding?', answer: 'URL encoding converts special characters into percent-encoded format (e.g., space becomes %20) for safe transmission in URLs.' },
    ],
    relatedSlugs: ['base64-encode-decode', 'html-entity'],
  },
  {
    slug: 'hash-generator',
    title: 'MD5, SHA1, SHA256 Hash Generator',
    description: 'Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from any text. Free online hash generator with instant results.',
    metaDescription: 'Free online hash generator. Create MD5, SHA-1, SHA-256, and SHA-512 hashes from any text instantly in your browser.',
    keywords: ['md5 hash generator', 'sha256 generator', 'sha1 hash', 'sha512 hash', 'online hash generator', 'hash calculator'],
    category: 'text',
    component: 'HashGenerator',
    faqs: [
      { question: 'Are the hashes generated securely?', answer: 'All hashing is done in your browser. No data is sent to any server.' },
      { question: 'Can I hash files?', answer: 'Currently this tool supports text input only. File hashing may be added in a future update.' },
    ],
    relatedSlugs: ['base64-encode-decode', 'uuid-generator'],
  },
  {
    slug: 'uuid-generator',
    title: 'UUID Generator (v4)',
    description: 'Generate random UUID v4 identifiers instantly. Free online UUID generator for creating unique IDs for databases, APIs, and more.',
    metaDescription: 'Free online UUID v4 generator. Create random unique identifiers instantly for databases, APIs, and distributed systems.',
    keywords: ['uuid generator', 'uuid v4', 'random uuid', 'guid generator', 'unique id generator'],
    category: 'text',
    component: 'UuidGenerator',
    faqs: [
      { question: 'What is a UUID?', answer: 'UUID (Universally Unique Identifier) is a 128-bit identifier standard for unique identification in distributed systems.' },
      { question: 'Are generated UUIDs truly unique?', answer: 'UUID v4 uses random bytes, making collision probability extremely low (approximately 1 in 2.71 quintillion).' },
    ],
    relatedSlugs: ['hash-generator', 'base64-encode-decode'],
  },
  {
    slug: 'lorem-ipsum-generator',
    title: 'Lorem Ipsum Generator',
    description: 'Generate lorem ipsum placeholder text instantly. Choose paragraphs, sentences, or words. Free online lorem ipsum generator.',
    metaDescription: 'Free online lorem ipsum generator. Create placeholder text by paragraphs, sentences, or words for design and development mockups.',
    keywords: ['lorem ipsum generator', 'placeholder text', 'dummy text generator', 'lipsum generator'],
    category: 'text',
    component: 'LoremIpsum',
    faqs: [
      { question: 'What is lorem ipsum?', answer: 'Lorem ipsum is standard placeholder text used in design and publishing to visualize how content will look before final copy is available.' },
    ],
    relatedSlugs: ['word-counter', 'text-case-converter'],
  },
  {
    slug: 'word-counter',
    title: 'Word Counter & Character Counter',
    description: 'Count words, characters, sentences, and paragraphs instantly. Free online word counter with reading time estimation.',
    metaDescription: 'Free online word and character counter. Count words, characters, sentences, paragraphs, and estimate reading time instantly.',
    keywords: ['word counter', 'character counter', 'word count online', 'character count', 'reading time calculator'],
    category: 'text',
    component: 'WordCounter',
    faqs: [
      { question: 'How is reading time calculated?', answer: 'Reading time is estimated based on an average reading speed of 200-250 words per minute.' },
    ],
    relatedSlugs: ['lorem-ipsum-generator', 'text-case-converter', 'find-replace'],
  },
  {
    slug: 'text-case-converter',
    title: 'Text Case Converter',
    description: 'Convert text between UPPER, lower, Title, camelCase, snake_case, kebab-case, and more. Free online case converter.',
    metaDescription: 'Free online text case converter. Transform text to uppercase, lowercase, title case, camelCase, snake_case, kebab-case, and more.',
    keywords: ['text case converter', 'uppercase converter', 'lowercase converter', 'camelcase converter', 'snake case converter', 'kebab case'],
    category: 'text',
    component: 'TextCaseConverter',
    faqs: [
      { question: 'What cases are supported?', answer: 'UPPER, lower, Title, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, and dot.case.' },
    ],
    relatedSlugs: ['word-counter', 'find-replace'],
  },
  {
    slug: 'find-replace',
    title: 'Find and Replace Text',
    description: 'Find and replace text with regex support. Free online find and replace tool with case sensitivity and whole word matching.',
    metaDescription: 'Free online find and replace tool. Search and replace text with regex support, case sensitivity, and whole word matching options.',
    keywords: ['find and replace', 'text replace online', 'regex find replace', 'search and replace text'],
    category: 'text',
    component: 'FindReplace',
    faqs: [
      { question: 'Does it support regex?', answer: 'Yes, you can enable regex mode to use regular expressions for pattern-based find and replace.' },
    ],
    relatedSlugs: ['diff-checker', 'text-case-converter'],
  },
  {
    slug: 'diff-checker',
    title: 'Diff Checker — Compare Two Texts',
    description: 'Compare two texts side by side and see the differences highlighted. Free online diff checker for text comparison.',
    metaDescription: 'Free online diff checker. Compare two texts side by side with highlighted differences. See additions and deletions at a glance.',
    keywords: ['diff checker', 'text comparison', 'compare two texts', 'text diff online', 'find differences in text'],
    category: 'text',
    component: 'DiffChecker',
    faqs: [
      { question: 'How are differences shown?', answer: 'Added lines are highlighted in green, removed lines in red, and unchanged lines in normal text.' },
    ],
    relatedSlugs: ['find-replace', 'json-formatter'],
  },

  // ===== SEO & MARKETING TOOLS =====
  {
    slug: 'meta-tag-generator',
    title: 'Meta Tag Generator',
    description: 'Generate HTML meta tags for SEO optimization. Free online meta tag generator for title, description, viewport, robots, and more.',
    metaDescription: 'Free online meta tag generator. Create SEO-optimized HTML meta tags for title, description, viewport, robots, and Open Graph.',
    keywords: ['meta tag generator', 'html meta tags', 'seo meta tags', 'meta description generator', 'meta keywords generator'],
    category: 'seo',
    component: 'MetaTagGenerator',
    faqs: [
      { question: 'What meta tags are most important for SEO?', answer: 'The most important meta tags are title, description, viewport, and robots. Open Graph tags are crucial for social sharing.' },
    ],
    relatedSlugs: ['og-tag-generator', 'serp-preview', 'robots-txt-generator'],
  },
  {
    slug: 'og-tag-generator',
    title: 'Open Graph Tag Generator',
    description: 'Generate Open Graph meta tags for social media sharing. Free online OG tag generator for Facebook, Twitter, and LinkedIn.',
    metaDescription: 'Free online Open Graph tag generator. Create og:title, og:description, og:image, and other OG meta tags for social media sharing.',
    keywords: ['open graph generator', 'og tag generator', 'facebook meta tags', 'social media meta tags', 'og image generator'],
    category: 'seo',
    component: 'OgTagGenerator',
    faqs: [
      { question: 'What are Open Graph tags?', answer: 'Open Graph tags control how your content appears when shared on social media platforms like Facebook, Twitter, and LinkedIn.' },
    ],
    relatedSlugs: ['meta-tag-generator', 'serp-preview'],
  },
  {
    slug: 'robots-txt-generator',
    title: 'Robots.txt Generator',
    description: 'Generate a robots.txt file for your website. Free online robots.txt generator with allow/disallow rules and sitemap support.',
    metaDescription: 'Free online robots.txt generator. Create robots.txt files with allow/disallow rules for search engine crawlers and sitemap URLs.',
    keywords: ['robots.txt generator', 'robots.txt creator', 'generate robots.txt', 'robots.txt file', 'search engine crawler rules'],
    category: 'seo',
    component: 'RobotsTxtGenerator',
    faqs: [
      { question: 'What does robots.txt do?', answer: 'Robots.txt tells search engine crawlers which pages or sections of your site they can or cannot access.' },
    ],
    relatedSlugs: ['sitemap-xml-generator', 'meta-tag-generator'],
  },
  {
    slug: 'sitemap-xml-generator',
    title: 'Sitemap XML Generator',
    description: 'Generate XML sitemaps for search engines. Free online sitemap generator with priority and change frequency settings.',
    metaDescription: 'Free online XML sitemap generator. Create valid sitemap.xml files for Google and Bing with priority and changefreq settings.',
    keywords: ['sitemap generator', 'xml sitemap', 'sitemap.xml generator', 'create sitemap', 'google sitemap generator'],
    category: 'seo',
    component: 'SitemapXmlGenerator',
    faqs: [
      { question: 'What format does the sitemap use?', answer: 'The sitemap follows the standard XML sitemap protocol supported by Google, Bing, and other major search engines.' },
    ],
    relatedSlugs: ['robots-txt-generator', 'serp-preview'],
  },
  {
    slug: 'serp-preview',
    title: 'Google SERP Preview Tool',
    description: 'Preview how your page will appear in Google search results. Free SERP preview tool with title and description length indicators.',
    metaDescription: 'Free Google SERP preview tool. See how your page title and meta description will appear in search results with length optimization.',
    keywords: ['serp preview', 'google serp preview', 'search result preview', 'seo preview tool', 'serp simulator'],
    category: 'seo',
    component: 'SerpPreview',
    faqs: [
      { question: 'What is the ideal title length for SEO?', answer: 'Google typically displays up to 60 characters for title tags. Longer titles may be truncated.' },
      { question: 'What is the ideal meta description length?', answer: 'Aim for 150-160 characters. Google may truncate descriptions longer than 160 characters.' },
    ],
    relatedSlugs: ['meta-tag-generator', 'og-tag-generator', 'keyword-density-checker'],
  },
  {
    slug: 'keyword-density-checker',
    title: 'Keyword Density Checker',
    description: 'Analyze keyword density in your text. Free online keyword density checker showing word and phrase frequency with stop word filtering.',
    metaDescription: 'Free online keyword density checker. Analyze word and phrase frequency in your text with 1-word, 2-word, and 3-word phrase analysis.',
    keywords: ['keyword density checker', 'keyword density analyzer', 'word frequency counter', 'keyword density tool', 'seo keyword analysis'],
    category: 'seo',
    component: 'KeywordDensityChecker',
    faqs: [
      { question: 'What is ideal keyword density?', answer: 'There is no single ideal density, but 1-3% is generally considered natural. Avoid keyword stuffing.' },
    ],
    relatedSlugs: ['word-counter', 'serp-preview', 'seo-score-checker'],
  },
  {
    slug: 'seo-score-checker',
    title: 'SEO Score Checker',
    description: 'Check basic on-page SEO score for any text or HTML. Free SEO score checker analyzing title, description, headings, and more.',
    metaDescription: 'Free online SEO score checker. Analyze on-page SEO factors including title tags, meta description, headings, image alt tags, and word count.',
    keywords: ['seo score checker', 'seo analyzer', 'on-page seo checker', 'seo audit tool', 'website seo score'],
    category: 'seo',
    component: 'SeoScoreChecker',
    faqs: [
      { question: 'What does the SEO score check?', answer: 'It checks title tag presence, meta description, H1 headings, image alt attributes, word count, and keyword usage.' },
    ],
    relatedSlugs: ['keyword-density-checker', 'meta-tag-generator', 'serp-preview'],
  },

  // ===== COLOR & DESIGN TOOLS =====
  {
    slug: 'color-picker',
    title: 'Color Picker & Converter',
    description: 'Pick colors and convert between HEX, RGB, and HSL formats. Free online color picker with one-click copy for any format.',
    metaDescription: 'Free online color picker and converter. Pick colors visually and convert between HEX, RGB, and HSL formats with one-click copy.',
    keywords: ['color picker', 'hex to rgb', 'rgb to hex', 'color converter', 'hsl converter', 'html color picker'],
    category: 'color',
    component: 'ColorPicker',
    faqs: [
      { question: 'What color formats are supported?', answer: 'HEX, RGB, and HSL formats are all supported with real-time conversion between them.' },
    ],
    relatedSlugs: ['gradient-generator', 'box-shadow-generator', 'border-radius-generator'],
  },
  {
    slug: 'gradient-generator',
    title: 'CSS Gradient Generator',
    description: 'Create CSS gradients visually. Free online gradient generator for linear and radial gradients with color stop controls.',
    metaDescription: 'Free online CSS gradient generator. Create linear and radial gradients visually with color stops, angle control, and instant CSS output.',
    keywords: ['css gradient generator', 'gradient maker', 'linear gradient css', 'radial gradient', 'css background gradient'],
    category: 'color',
    component: 'GradientGenerator',
    faqs: [
      { question: 'What types of gradients are supported?', answer: 'Both linear and radial gradients are supported with customizable color stops, angles, and directions.' },
    ],
    relatedSlugs: ['color-picker', 'box-shadow-generator'],
  },
  {
    slug: 'box-shadow-generator',
    title: 'CSS Box Shadow Generator',
    description: 'Generate CSS box-shadow properties visually. Free online box shadow generator with live preview and sliders for all parameters.',
    metaDescription: 'Free online CSS box shadow generator. Create box shadows visually with sliders for offset, blur, spread, color, and inset options.',
    keywords: ['box shadow generator', 'css box shadow', 'shadow maker', 'css shadow generator', 'drop shadow css'],
    category: 'color',
    component: 'BoxShadowGenerator',
    faqs: [
      { question: 'Can I create multiple shadows?', answer: 'This tool generates a single box-shadow. You can combine multiple shadows by editing the CSS output manually.' },
    ],
    relatedSlugs: ['border-radius-generator', 'gradient-generator', 'color-picker'],
  },
  {
    slug: 'border-radius-generator',
    title: 'CSS Border Radius Generator',
    description: 'Generate CSS border-radius properties visually. Free online border radius generator with individual corner controls and live preview.',
    metaDescription: 'Free online CSS border radius generator. Adjust individual corners with sliders and get instant CSS output with live preview.',
    keywords: ['border radius generator', 'css border radius', 'rounded corners css', 'border radius preview', 'css radius tool'],
    category: 'color',
    component: 'BorderRadiusGenerator',
    faqs: [
      { question: 'Can I set different radii for each corner?', answer: 'Yes, each corner can be set independently using the four sliders provided.' },
    ],
    relatedSlugs: ['box-shadow-generator', 'gradient-generator'],
  },

  // ===== ENCODER & DECODER TOOLS =====
  {
    slug: 'html-entity',
    title: 'HTML Entity Encode & Decode',
    description: 'Encode or decode HTML entities instantly. Free online tool for converting between HTML characters and entity references.',
    metaDescription: 'Free online HTML entity encoder and decoder. Convert between HTML characters and entity references like &amp; &lt; &gt; instantly.',
    keywords: ['html entity encoder', 'html entity decoder', 'html entities', 'encode html entities', 'decode html entities'],
    category: 'encoder',
    component: 'HtmlEntity',
    faqs: [
      { question: 'What are HTML entities?', answer: 'HTML entities are special codes used to represent reserved characters in HTML, like &amp; for & and &lt; for <.' },
    ],
    relatedSlugs: ['base64-encode-decode', 'url-encode-decode', 'html-to-markdown'],
  },
  {
    slug: 'jwt-decoder',
    title: 'JWT Decoder',
    description: 'Decode JSON Web Tokens (JWT) to view header and payload. Free online JWT decoder with expiration check and formatted output.',
    metaDescription: 'Free online JWT decoder. Decode and inspect JSON Web Token header and payload with formatted output and expiration warnings.',
    keywords: ['jwt decoder', 'decode jwt', 'jwt parser', 'jwt inspector', 'json web token decoder'],
    category: 'encoder',
    component: 'JwtDecoder',
    faqs: [
      { question: 'Is my JWT data sent to a server?', answer: 'No, all decoding happens in your browser. Your tokens never leave your device.' },
      { question: 'Can this tool verify JWT signatures?', answer: 'No, this tool only decodes the header and payload. Signature verification requires the secret key.' },
    ],
    relatedSlugs: ['base64-encode-decode', 'hash-generator'],
  },
  {
    slug: 'html-to-markdown',
    title: 'HTML to Markdown Converter',
    description: 'Convert HTML to Markdown and Markdown to HTML. Free online bidirectional converter between HTML and Markdown formats.',
    metaDescription: 'Free online HTML to Markdown converter and vice versa. Convert between HTML and Markdown formats instantly in your browser.',
    keywords: ['html to markdown', 'markdown to html', 'html markdown converter', 'convert html to markdown', 'markdown converter'],
    category: 'encoder',
    component: 'HtmlToMarkdown',
    faqs: [
      { question: 'Is the conversion bidirectional?', answer: 'Yes, you can convert HTML to Markdown and Markdown to HTML using the two tabs.' },
    ],
    relatedSlugs: ['html-entity', 'json-to-xml'],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return tools.find(t => t.slug === slug);
}

export function getToolsByCategory(category: string): ToolDefinition[] {
  return tools.filter(t => t.category === category);
}
