import { IssueItem, ImprovementDetails } from '../types';

/**
 * Returns comprehensive, step-by-step improvement guides and mistake breakdowns
 * tailored to any audited issue and domain.
 */
export function getImprovementForIssue(
  issue: IssueItem,
  domain: string = 'yourwebsite.com',
  url: string = 'https://yourwebsite.com'
): ImprovementDetails {
  // If the issue already has custom mistake details attached, return it
  if (issue.mistakeDetails) {
    return issue.mistakeDetails;
  }

  const id = issue.id.toLowerCase();
  const title = issue.title.toLowerCase();

  // 1. Missing Meta Description
  if (id.includes('meta-desc') || title.includes('meta description')) {
    const isShort = id.includes('short') || title.includes('short');
    return {
      mistakeSummary: isShort
        ? `Your meta description is too brief to provide a compelling summary in Google search results.`
        : `Your website does not have a <meta name="description"> tag defined in the HTML <head>. When this tag is missing, Google pulls random snippets of text from navigation menus or footers to display on search result pages.`,
      whyItHurts: `A missing or weak meta description directly hurts your organic Click-Through Rate (CTR). Potential visitors see disjointed or incomplete text snippets instead of a persuasive reason to click your search listing.`,
      difficulty: 'Easy',
      timeEstimate: '5 minutes',
      scoreBoostPoints: 12,
      steps: [
        'Write a concise, engaging summary of the page content between 120 and 160 characters.',
        'Include your primary keyword in the first 60 characters and add a clear call to action (e.g. "Learn more", "Get started today").',
        'Insert the meta tag inside the <head> block of your website template.',
        'Verify that every distinct page has its own unique meta description to prevent duplicate snippet flags.'
      ],
      platforms: {
        wordpress: `1. Install the Yoast SEO or Rank Math plugin from Plugins > Add New.\n2. Open your page/post editor and scroll down to the "SEO" meta box.\n3. Enter your custom text in the "Meta Description" field until the progress bar turns green.\n4. Click Update / Publish.`,
        shopify: `1. In Shopify Admin, navigate to Online Store > Preferences.\n2. Under "Title and Meta Description", write your store's homepage description (under 160 characters).\n3. For individual products or pages, scroll to the bottom of the product page to "Search engine listing" and click "Edit website SEO".\n4. Save changes.`,
        nextjs: `// In Next.js App Router (app/layout.tsx or app/page.tsx):\nexport const metadata = {\n  title: '${domain} - Professional Solutions',\n  description: 'Explore ${domain} for high-performance web tools, comprehensive guides, and modern digital services.',\n};\n\n// In Next.js Pages Router (pages/index.tsx):\nimport Head from 'next/head';\n<Head>\n  <meta name="description" content="Explore ${domain} for high-performance web tools and guides." />\n</Head>`,
        htmlApacheNginx: `<!-- Add inside the <head> tag of index.html -->\n<meta name="description" content="Discover ${domain}'s modern digital platform. Learn about our features, services, and developer solutions.">`
      },
      codeSolution: `<meta name="description" content="Discover ${domain}'s top-rated platform and tools. Explore guides, features, and expert solutions tailored for your business.">`,
      verificationMethod: `Right-click on your live page and select "View Page Source". Press Ctrl+F (or Cmd+F) and search for 'meta name="description"'. Confirm your new description is present and under 160 characters.`
    };
  }

  // 2. Missing H1 or Multiple H1s
  if (id.includes('h1') || title.includes('h1') || title.includes('heading')) {
    const isMultiple = id.includes('multiple') || title.includes('multiple');
    return {
      mistakeSummary: isMultiple
        ? `Your page has multiple <h1> tags. Google uses the H1 as the primary semantic headline of the entire page; having multiple H1 tags creates ambiguity for search crawlers about what the main topic is.`
        : `Your webpage does not contain an <h1> heading tag. Every indexable webpage must have exactly one primary H1 that tells search engine crawlers what the page is about.`,
      whyItHurts: `Search engine algorithms weight the <h1> tag as one of the strongest on-page topical indicators. Missing or duplicated H1s dilute keyword relevance and reduce search visibility for your target terms.`,
      difficulty: 'Easy',
      timeEstimate: '3-5 minutes',
      scoreBoostPoints: 10,
      steps: [
        'Inspect your page template and identify the primary title or banner header.',
        isMultiple ? 'Choose the single most important headline to remain <h1> and change all others to <h2> or <h3> tags.' : 'Wrap your main title inside an <h1> tag.',
        'Ensure the H1 contains your target primary keyword and accurately describes the page topic.',
        'Check that the H1 tag appears near the top of the body content before secondary headings.'
      ],
      platforms: {
        wordpress: `1. In the Block Editor (Gutenberg), the default page/post title field automatically outputs as the <h1> tag.\n2. In the body blocks, ensure you only use Heading blocks set to "H2", "H3", or "H4". Never add another "H1" block in the page content.`,
        shopify: `1. In Theme Editor (Online Store > Themes > Customize), inspect your Hero/Banner section.\n2. Ensure the main banner text element has its heading level set to H1.\n3. Make sure subsequent grid or feature titles are set to H2 or H3.`,
        nextjs: `// React / Next.js Component:\nexport default function Page() {\n  return (\n    <main>\n      <h1 className="text-4xl font-extrabold text-slate-900">\n        Welcome to ${domain} - High Performance Digital Platform\n      </h1>\n      <h2 className="text-2xl font-bold mt-6">Our Core Services</h2>\n    </main>\n  );\n}`,
        htmlApacheNginx: `<!-- Place exactly one H1 near the top of <main> -->\n<h1>Welcome to ${domain} - Modern Web Solutions</h1>\n\n<!-- Use H2 for subsections -->\n<h2>Key Features & Highlights</h2>`
      },
      codeSolution: `<h1>${domain} - Leading Digital Architecture & Web Solutions</h1>`,
      verificationMethod: `Open Chrome DevTools (F12) > Console, and type: document.querySelectorAll('h1').length. It should output exactly 1.`
    };
  }

  // 3. Image Alt Text Missing
  if (id.includes('alt') || id.includes('image') || title.includes('alt text') || title.includes('images missing')) {
    return {
      mistakeSummary: `Your website has image <img> tags that lack the 'alt' (alternative text) attribute. Search crawlers cannot understand what an image depicts without descriptive alt text, and visually impaired users relying on screen readers miss out on critical context.`,
      whyItHurts: `1) You forfeit valuable Google Image Search traffic, which accounts for over 20% of web searches. 2) Accessibility failure can lead to ADA/WCAG compliance penalties. 3) Contextual image relevancy is lost for SEO rankings.`,
      difficulty: 'Easy',
      timeEstimate: '8-10 minutes',
      scoreBoostPoints: 14,
      steps: [
        'Audit all images on your page to find which ones are missing alt text.',
        'Write descriptive, concise text explaining what the image shows (e.g., "Screenshot of analytics dashboard" instead of "image1").',
        'Add alt="" (empty quotes) only for strictly decorative background icons or divider lines.',
        'Avoid keyword stuffing; keep descriptions natural and informative (under 12 words).'
      ],
      platforms: {
        wordpress: `1. Go to WP Admin > Media > Library.\n2. Click on each uploaded image.\n3. In the sidebar, fill in the "Alternative Text" field with a descriptive caption.\n4. Click away to auto-save. For images already inserted in posts, click the image block and update "Alt Text" in the block sidebar.`,
        shopify: `1. In Shopify Admin > Products, select your products.\n2. Click on any product media image to open the media preview.\n3. Click "Add alt text", enter a clear description including the product name and color, and click Save.`,
        nextjs: `// Use Next.js Image component with required alt prop:\nimport Image from 'next/image';\n\n<Image\n  src="/dashboard-preview.png"\n  alt="${domain} analytics performance overview chart"\n  width={800}\n  height={500}\n  priority\n/>`,
        htmlApacheNginx: `<!-- Before (Mistake): -->\n<img src="/assets/hero.jpg">\n\n<!-- After (Fixed): -->\n<img src="/assets/hero.jpg" alt="${domain} cloud infrastructure dashboard" loading="lazy">`
      },
      codeSolution: `<img src="/images/platform-overview.webp" alt="${domain} performance telemetry dashboard" loading="lazy" width="800" height="450">`,
      verificationMethod: `Run this in your browser console: document.querySelectorAll('img:not([alt])'). It should return an empty NodeList (length: 0).`
    };
  }

  // 4. Core Web Vitals: Slow LCP or Performance
  if (id.includes('lcp') || id.includes('heavy-image') || title.includes('lcp') || title.includes('largest contentful paint')) {
    return {
      mistakeSummary: `Your Largest Contentful Paint (LCP) time exceeds Google's 2.5-second "Good" threshold. LCP measures how long it takes for the largest visual element above the fold (usually a hero image, video poster, or large banner heading) to finish rendering.`,
      whyItHurts: `Google uses Core Web Vitals as a strict Page Experience ranking signal. A slow LCP causes immediate visitor bounce rates to skyrocket by up to 53% on mobile networks, and suppresses search rankings against faster competitors.`,
      difficulty: 'Medium',
      timeEstimate: '15-20 minutes',
      scoreBoostPoints: 15,
      steps: [
        'Identify your LCP element (typically the top hero banner image or headline).',
        'Preload the LCP element with <link rel="preload" as="image" fetchpriority="high"> in your HTML <head>.',
        'Convert heavy PNG/JPEG images to modern WebP or AVIF formats to reduce file sizes by 60-80%.',
        'Never use loading="lazy" on images that appear above the fold (this delays initial display).',
        'Enable CDN caching (Cloudflare, Fastly, AWS CloudFront) and Gzip/Brotli compression.'
      ],
      platforms: {
        wordpress: `1. Install a caching & optimization plugin like WP Rocket, LiteSpeed Cache, or Smush.\n2. Enable "Convert WebP" and "Preload critical images".\n3. In WP Rocket settings > Media, exclude your top hero image from "LazyLoad".`,
        shopify: `1. Use Shopify's native image filters to request WebP formats: {{ image | image_url: width: 1200, format: 'webp' }}.\n2. Remove lazy loading from your hero section liquid template and set fetchpriority="high".`,
        nextjs: `// In Next.js, set priority on your above-the-fold hero image:\nimport Image from 'next/image';\n\n<Image\n  src="/hero-banner.webp"\n  alt="${domain} platform banner"\n  width={1200}\n  height={600}\n  priority // Tells browser to fetch immediately with high priority\n/>`,
        htmlApacheNginx: `<!-- In HTML <head>: Preload the critical hero image -->\n<link rel="preload" href="/hero.webp" as="image" fetchpriority="high">\n\n<!-- In Nginx config: Enable long-term caching for static media -->\nlocation ~* \\.(webp|avif|jpg|png|svg)$ {\n  expires 1y;\n  add_header Cache-Control "public, immutable";\n}`
      },
      codeSolution: `<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">\n<img src="/hero.webp" alt="${domain} hero banner" width="1200" height="600" fetchpriority="high">`,
      verificationMethod: `Open Chrome DevTools > Lighthouse, select "Performance", and run an audit. Check that LCP is under 2.5 seconds and colored green.`
    };
  }

  // 5. Missing XML Sitemap
  if (id.includes('sitemap') || title.includes('sitemap')) {
    return {
      mistakeSummary: `Your website does not have an accessible XML sitemap at /sitemap.xml or declared in robots.txt. Without an XML sitemap, search engine bots must rely solely on crawling internal hyperlinks, causing newly created or deeply nested pages to be missed.`,
      whyItHurts: `New articles, products, and landing pages will take weeks longer to be indexed by Google and Bing. If pages are not linked directly from the homepage, they may never be discovered at all.`,
      difficulty: 'Easy',
      timeEstimate: '5-10 minutes',
      scoreBoostPoints: 10,
      steps: [
        'Generate an XML sitemap listing all public canonical URLs along with their lastmod dates.',
        'Host the file at the root of your domain: https://' + domain + '/sitemap.xml.',
        'Add a reference line in your /robots.txt file pointing directly to the sitemap URL.',
        'Submit the sitemap in Google Search Console under Sitemaps > Add a new sitemap.'
      ],
      platforms: {
        wordpress: `1. WordPress 5.5+ includes an automatic sitemap at ${url}/wp-sitemap.xml.\n2. Or using Yoast SEO / Rank Math, an enhanced sitemap is created at ${url}/sitemap_index.xml automatically. Just enable it in plugin settings.`,
        shopify: `Shopify automatically creates and updates an XML sitemap for you at ${url}/sitemap.xml. You just need to submit this URL in Google Search Console.`,
        nextjs: `// In Next.js App Router, create app/sitemap.ts:\nimport { MetadataRoute } from 'next';\n\nexport default function sitemap(): MetadataRoute.Sitemap {\n  return [\n    {\n      url: '${url}',\n      lastModified: new Date(),\n      changeFrequency: 'weekly',\n      priority: 1,\n    },\n    {\n      url: '${url}/about',\n      lastModified: new Date(),\n      changeFrequency: 'monthly',\n      priority: 0.8,\n    },\n  ];\n}`,
        htmlApacheNginx: `<!-- Standard XML sitemap sample to place at /sitemap.xml -->\n<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${url}/</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>`
      },
      codeSolution: `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml`,
      verificationMethod: `Open ${url}/sitemap.xml in your browser. Confirm that valid XML displays containing your canonical URLs.`
    };
  }

  // 6. Missing robots.txt
  if (id.includes('robots') || title.includes('robots.txt')) {
    return {
      mistakeSummary: `Your domain is missing a /robots.txt file or returning a 404/500 error. The robots exclusion protocol tells web crawlers which folders to crawl and where your sitemap is located.`,
      whyItHurts: `Search bots waste your site's crawl budget scanning private admin directories, cart URLs, or internal search parameter strings instead of indexing valuable money pages.`,
      difficulty: 'Easy',
      timeEstimate: '3 minutes',
      scoreBoostPoints: 8,
      steps: [
        'Create a plain text file named robots.txt in your public web root folder.',
        'Allow search engines to index public content and disallow sensitive or redundant directories (/admin, /cart, /api).',
        'Add a Sitemap directive pointing to your full XML sitemap URL.',
        'Test the URL in your browser at ' + domain + '/robots.txt.'
      ],
      platforms: {
        wordpress: `1. With Yoast SEO: Tools > File Editor > Create robots.txt file.\n2. With Rank Math: General Settings > Edit robots.txt.\n3. Add standard directives and click Save.`,
        shopify: `Shopify generates a default robots.txt automatically. To customize, create a robots.txt.liquid template in your theme folder.`,
        nextjs: `// In Next.js App Router, create app/robots.ts:\nimport { MetadataRoute } from 'next';\n\nexport default function robots(): MetadataRoute.Robots {\n  return {\n    rules: {\n      userAgent: '*',\n      allow: '/',\n      disallow: ['/api/', '/admin/'],\n    },\n    sitemap: '${url}/sitemap.xml',\n  };\n}`,
        htmlApacheNginx: `# Create public/robots.txt:\nUser-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /private/\n\nSitemap: ${url}/sitemap.xml`
      },
      codeSolution: `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${url}/sitemap.xml`,
      verificationMethod: `Navigate to ${url}/robots.txt in any browser. Ensure it returns a 200 OK status with the text content.`
    };
  }

  // 7. Missing Schema.org JSON-LD Structured Data
  if (id.includes('schema') || title.includes('schema') || title.includes('structured data')) {
    return {
      mistakeSummary: `Your webpage lacks Schema.org JSON-LD structured data markup. Without schema, search engines only see unstructured HTML text rather than machine-readable entities (such as Organization, WebSite, Product, Article, or FAQ).`,
      whyItHurts: `You miss out on high-converting Google Rich Snippets: Star Ratings, FAQ drop-downs, breadcrumbs, price tags, and Brand Knowledge Panels that capture user attention and boost click-through rates by up to 30%.`,
      difficulty: 'Medium',
      timeEstimate: '10 minutes',
      scoreBoostPoints: 12,
      steps: [
        'Select the appropriate Schema type for your page (WebSite & Organization for homepage, Article for blogs, Product for e-commerce).',
        'Format the data using JSON-LD script syntax.',
        'Inject the script into your page <head> or footer template.',
        'Validate the output using Google\'s official Rich Results Test.'
      ],
      platforms: {
        wordpress: `1. Yoast SEO and Rank Math automatically inject WebSite, Organization, and Article schema out of the box.\n2. For FAQs or How-To schema, insert the dedicated "Yoast FAQ" or "Rank Math FAQ" block directly in Gutenberg.`,
        shopify: `1. Most modern Shopify themes (Dawn, Impulse, Prestige) embed Product & Organization schema automatically.\n2. Verify with Google Rich Results Test. If missing, install a schema app or paste JSON-LD in theme.liquid.`,
        nextjs: `// In Next.js App Router, add JSON-LD script in app/page.tsx:\nexport default function Page() {\n  const jsonLd = {\n    '@context': 'https://schema.org',\n    '@type': 'WebSite',\n    name: '${domain}',\n    url: '${url}',\n  };\n\n  return (\n    <>\n      <script\n        type="application/ld+json"\n        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}\n      />\n      <div>Page content...</div>\n    </>\n  );\n}`,
        htmlApacheNginx: `<!-- Add inside <head> -->\n<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "WebSite",\n  "name": "${domain}",\n  "url": "${url}"\n}\n</script>`
      },
      codeSolution: `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "${domain}",\n  "url": "${url}",\n  "logo": "${url}/logo.png"\n}\n</script>`,
      verificationMethod: `Test your live URL on Google's Rich Results Test (https://search.google.com/test/rich-results) and verify that no syntax errors are detected.`
    };
  }

  // 8. Insecure HTTP / Missing HTTPS
  if (id.includes('https') || id.includes('insecure') || title.includes('https') || title.includes('ssl')) {
    return {
      mistakeSummary: `Your website is not served over encrypted HTTPS, or allows insecure plain HTTP connections without automatically redirecting to HTTPS.`,
      whyItHurts: `Google treats HTTPS as an active ranking factor. Furthermore, Chrome and Safari mark your site with prominent "Not Secure" warnings, causing visitors to immediately abandon the site.`,
      difficulty: 'Medium',
      timeEstimate: '10-15 minutes',
      scoreBoostPoints: 20,
      steps: [
        'Obtain an SSL/TLS certificate (free certificates are readily available via Let\'s Encrypt or Cloudflare).',
        'Install and activate the certificate on your web host or CDN.',
        'Configure a permanent 301 redirect from all http:// requests to https://.',
        'Update all internal image and stylesheet URLs to use https:// to prevent Mixed Content warnings.'
      ],
      platforms: {
        wordpress: `1. Ensure an SSL certificate is active in your hosting dashboard.\n2. In WP Admin > Settings > General, change both "WordPress Address (URL)" and "Site Address (URL)" from http:// to https://.\n3. Install the "Really Simple SSL" plugin to enforce redirects and fix mixed content.`,
        shopify: `Shopify provisions and renews SSL certificates automatically. If showing insecure, check your domain DNS records in Settings > Domains to ensure the A record points to 23.227.38.65.`,
        nextjs: `// Enforce HTTPS in middleware.ts:\nimport { NextResponse } from 'next/server';\nimport type { NextRequest } from 'next/server';\n\nexport function middleware(request: NextRequest) {\n  if (process.env.NODE_ENV === 'production' && request.headers.get('x-forwarded-proto') !== 'https') {\n    return NextResponse.redirect(\`https://\${request.headers.get('host')}\${request.nextUrl.pathname}\`, 301);\n  }\n  return NextResponse.next();\n}`,
        htmlApacheNginx: `# In Nginx server block:\nserver {\n  listen 80;\n  server_name ${domain} www.${domain};\n  return 301 https://$host$request_uri;\n}\n\n# In Apache .htaccess:\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]`
      },
      codeSolution: `# Nginx 301 Redirect to HTTPS\nserver {\n  listen 80;\n  server_name ${domain};\n  return 301 https://$host$request_uri;\n}`,
      verificationMethod: `Open http://${domain} in your browser and verify it automatically switches to https://${domain} with a secure lock icon.`
    };
  }

  // 9. Missing Canonical Tag
  if (id.includes('canonical') || title.includes('canonical')) {
    return {
      mistakeSummary: `The page is missing a <link rel="canonical" href="..."> tag. When URL parameters, tracking codes (like ?utm_source=...), or www vs non-www variations are accessed, search engines don't know which version is the authoritative original.`,
      whyItHurts: `Search engines split link equity and PageRank across multiple duplicate URL variations, diluting your ranking potential for your main target pages.`,
      difficulty: 'Easy',
      timeEstimate: '3 minutes',
      scoreBoostPoints: 8,
      steps: [
        'Identify the preferred master URL for the page (including https and chosen www or non-www format).',
        'Add a self-referencing canonical tag in the <head> section.',
        'Ensure the canonical URL does not include tracking parameters, session IDs, or trailing-slash discrepancies.'
      ],
      platforms: {
        wordpress: `Yoast SEO and Rank Math automatically output self-referencing canonical tags on every page. You can customize it under the "Advanced" tab of the SEO meta box if needed.`,
        shopify: `In Shopify theme.liquid, ensure this tag is present inside <head>: <link rel="canonical" href="{{ canonical_url }}">.`,
        nextjs: `// In Next.js App Router metadata:\nexport const metadata = {\n  metadataBase: new URL('${url}'),\n  alternates: {\n    canonical: '/',\n  },\n};`,
        htmlApacheNginx: `<!-- Add in <head> of HTML -->\n<link rel="canonical" href="${url}">`
      },
      codeSolution: `<link rel="canonical" href="${url}">`,
      verificationMethod: `Inspect your HTML source code and ensure there is only one <link rel="canonical"> tag and its href points to ${url}.`
    };
  }

  // 10. Missing Mobile Viewport Meta Tag
  if (id.includes('viewport') || title.includes('viewport') || title.includes('mobile')) {
    return {
      mistakeSummary: `Your HTML document is missing the <meta name="viewport" content="width=device-width, initial-scale=1.0"> tag. Without this tag, mobile browsers assume your site is desktop-only and zoom out to a tiny 980px rendering, making text illegible and buttons impossible to tap.`,
      whyItHurts: `Google strictly uses Mobile-First Indexing. Sites without a responsive viewport fail Google's mobile usability check and are dramatically demoted in mobile search results.`,
      difficulty: 'Easy',
      timeEstimate: '2 minutes',
      scoreBoostPoints: 15,
      steps: [
        'Open your master HTML layout template (e.g. index.html or layout.tsx).',
        'Add the standard responsive viewport meta tag near the top of the <head> block.',
        'Test on mobile devices or Chrome DevTools Device Mode (Ctrl+Shift+M).'
      ],
      platforms: {
        wordpress: `Modern WordPress themes automatically include the viewport tag in header.php. If missing, check Appearance > Theme File Editor > header.php and add it inside <head>.`,
        shopify: `In theme.liquid inside <head>, ensure this line is present: <meta name="viewport" content="width=device-width,initial-scale=1">.`,
        nextjs: `// In Next.js App Router, viewport is declared via viewport export or defaults automatically:\nexport const viewport = {\n  width: 'device-width',\n  initialScale: 1,\n};`,
        htmlApacheNginx: `<!-- In <head> -->\n<meta name="viewport" content="width=device-width, initial-scale=1.0">`
      },
      codeSolution: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
      verificationMethod: `Press Ctrl+Shift+M in Chrome to toggle device simulation (e.g., iPhone 14). Confirm the layout scales smoothly without horizontal scrolling.`
    };
  }

  // 11. Security Headers (HSTS, CSP, X-Frame)
  if (id.includes('hsts') || id.includes('security') || title.includes('hsts') || title.includes('security header')) {
    return {
      mistakeSummary: `Your web server does not send key HTTP security headers such as Strict-Transport-Security (HSTS), X-Content-Type-Options, or X-Frame-Options.`,
      whyItHurts: `Your site is vulnerable to SSL-stripping man-in-the-middle attacks, clickjacking (framing your site inside malicious iframes), and MIME-sniffing exploits. Modern security-conscious enterprise crawlers and browsers penalize sites lacking basic defense headers.`,
      difficulty: 'Medium',
      timeEstimate: '10 minutes',
      scoreBoostPoints: 8,
      steps: [
        'Add Strict-Transport-Security (HSTS) with a max-age of at least 1 year (31536000 seconds).',
        'Add X-Frame-Options: SAMEORIGIN to prevent clickjacking.',
        'Add X-Content-Type-Options: nosniff to stop MIME sniffing.',
        'Deploy the headers via your web server (Nginx/Apache), edge CDN (Cloudflare Rules), or framework middleware.'
      ],
      platforms: {
        wordpress: `1. In Cloudflare (if using Cloudflare CDN), go to SSL/TLS > Edge Certificates and enable "HTTP Strict Transport Security (HSTS)".\n2. Or add headers in your host's .htaccess file.`,
        shopify: `Shopify handles core security headers at their edge proxy automatically.`,
        nextjs: `// In next.config.js:\nmodule.exports = {\n  async headers() {\n    return [\n      {\n        source: '/:path*',\n        headers: [\n          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },\n          { key: 'X-Content-Type-Options', value: 'nosniff' },\n          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },\n        ],\n      },\n    ];\n  },\n};`,
        htmlApacheNginx: `# Nginx Header Config inside server block:\nadd_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;\nadd_header X-Content-Type-Options "nosniff" always;\nadd_header X-Frame-Options "SAMEORIGIN" always;`
      },
      codeSolution: `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\nX-Content-Type-Options: nosniff\nX-Frame-Options: SAMEORIGIN`,
      verificationMethod: `Run in terminal: curl -I ${url} and check that the Strict-Transport-Security and X-Frame-Options headers are present in the response headers.`
    };
  }

  // 12. Generic / Fallback for any other issue
  return {
    mistakeSummary: `Issue detected on your website: ${issue.explanation || issue.title}. This represents a divergence from Google's recommended technical webmaster benchmarks.`,
    whyItHurts: issue.impact || `Unresolved technical errors degrade search crawler accessibility, user experience scores, and overall domain authority.`,
    difficulty: issue.priority === 'critical' ? 'Medium' : 'Easy',
    timeEstimate: '10 minutes',
    scoreBoostPoints: issue.priority === 'critical' ? 12 : 6,
    steps: [
      `Review the affected component on ${domain}.`,
      issue.recommendation || `Implement the recommended technical fix in your templates.`,
      `Test changes in a staging environment before deploying to production.`,
      `Re-run this audit to confirm the error has been eliminated.`
    ],
    platforms: {
      wordpress: `Review your theme settings or active SEO plugin configurations to address: ${issue.title}.`,
      shopify: `Check your theme code (theme.liquid) or store preferences to remediate: ${issue.title}.`,
      nextjs: `Update your Next.js configuration or page metadata to resolve this issue.`,
      htmlApacheNginx: issue.codeSnippet || `Apply the recommended fix in your HTML template or web server configuration.`
    },
    codeSolution: issue.codeSnippet || `<!-- Recommended Fix for ${issue.title} -->\n<!-- ${issue.recommendation} -->`,
    verificationMethod: `Re-run this audit dashboard or inspect your live page source to confirm the error is cleared.`
  };
}
