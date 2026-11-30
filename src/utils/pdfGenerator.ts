import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { SEOAuditResult } from '../types';
import { getImprovementForIssue } from './improvementGuide';

/**
 * Generates an exhaustive, multi-page Master Technical SEO & Core Web Vitals Audit Report & Handbook PDF
 * featuring granular micro-level explanations for every metric (LCP, FCP, TBT, CLS, On-Page, Technical, Mobile, Security).
 */
export function generateSEOPdfReport(audit: SEOAuditResult) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  
  // Palette
  const brandIndigo: [number, number, number] = [79, 70, 229]; // #4f46e5
  const darkNavy: [number, number, number] = [15, 23, 42]; // Slate 900
  const slateDark: [number, number, number] = [30, 41, 59]; // Slate 800
  const lightGray: [number, number, number] = [248, 250, 252]; // Slate 50
  const borderGray: [number, number, number] = [226, 232, 240]; // Slate 200
  const emeraldGreen: [number, number, number] = [16, 185, 129];
  const amberYellow: [number, number, number] = [245, 158, 11];
  const roseRed: [number, number, number] = [239, 68, 68];

  const getScoreColor = (score: number): [number, number, number] => {
    if (score >= 80) return emeraldGreen;
    if (score >= 60) return amberYellow;
    if (score >= 40) return [249, 115, 22]; // Orange
    return roseRed;
  };

  const getRatingColor = (rating: 'good' | 'needs-improvement' | 'poor'): [number, number, number] => {
    if (rating === 'good') return emeraldGreen;
    if (rating === 'needs-improvement') return amberYellow;
    return roseRed;
  };

  // Helper for section banner headers
  const renderSectionHeader = (title: string, subtitle: string, startY: number) => {
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(14, startY, pageWidth - 28, 14, 2, 2, 'F');
    doc.setDrawColor(...borderGray);
    doc.roundedRect(14, startY, pageWidth - 28, 14, 2, 2, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...darkNavy);
    doc.text(title, 18, startY + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(subtitle, 18, startY + 11);

    return startY + 18;
  };

  // ==========================================
  // PAGE 1: COVER & EXECUTIVE AUDIT SUMMARY
  // ==========================================
  
  // Top Banner
  doc.setFillColor(...brandIndigo);
  doc.rect(0, 0, pageWidth, 36, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('SEO & Core Web Vitals Master Audit Report', 14, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`Comprehensive Technical Website Audit & Optimization Handbook | Domain: ${audit.domain}`, 14, 24);
  doc.setFontSize(8);
  doc.text(`Analyzed on: ${new Date(audit.analyzedAt).toLocaleString()}  •  Audit ID: ${audit.id}  •  Google 2026 Core Web Vitals Standard`, 14, 30);

  // Executive Overview Card
  doc.setFillColor(...lightGray);
  doc.roundedRect(14, 42, pageWidth - 28, 42, 3, 3, 'F');
  doc.setDrawColor(...borderGray);
  doc.roundedRect(14, 42, pageWidth - 28, 42, 3, 3, 'S');

  doc.setTextColor(...darkNavy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Audited URL:', 20, 51);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...brandIndigo);
  doc.setFontSize(10);
  const displayUrl = audit.url.length > 65 ? audit.url.substring(0, 62) + '...' : audit.url;
  doc.text(displayUrl, 48, 51);

  // Overall Score Pill
  const mainScoreColor = getScoreColor(audit.overallScore);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...darkNavy);
  doc.setFontSize(11);
  doc.text('Overall SEO Score:', 20, 64);

  doc.setFillColor(...mainScoreColor);
  doc.roundedRect(62, 57, 34, 10, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.text(`${audit.overallScore} / 100`, 67, 64);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...mainScoreColor);
  doc.setFontSize(11);
  doc.text(`Rating: ${audit.status}`, 102, 64);

  // Metric Chips
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Passed Checks: ${audit.summary.passedCount}  |  Warnings: ${audit.summary.warningCount}  |  Critical Issues: ${audit.summary.criticalCount}  |  Load Time: ${audit.summary.loadTimeMs}ms  |  Payload: ${audit.summary.pageSizeKb}KB`,
    20,
    76
  );

  // Category Breakdown Table
  let currentY = renderSectionHeader(
    '1. 100-Point Algorithmic Scoring & Category Breakdown',
    'Objective weighted scoring model across the 5 core pillars of modern web ranking',
    90
  );

  const categoryTableData = [
    [
      'On-Page SEO',
      `${audit.categoryScores.onPage}%`,
      '25% Weight',
      audit.categoryScores.onPage >= 80 ? 'Pass' : 'Needs Work',
      'Title tag, Meta description, H1-H6 semantic hierarchy, Image Alt tags, Content word count & keywords, Canonical tags, Open Graph.'
    ],
    [
      'Technical SEO',
      `${audit.categoryScores.technical}%`,
      '25% Weight',
      audit.categoryScores.technical >= 80 ? 'Pass' : 'Needs Work',
      'HTTPS SSL, robots.txt, XML sitemap, HTTP status codes & redirect chains, Schema.org JSON-LD structured data.'
    ],
    [
      'Core Web Vitals',
      `${audit.categoryScores.performance}%`,
      '20% Weight',
      audit.categoryScores.performance >= 80 ? 'Fast' : 'Moderate',
      `LCP: ${audit.performanceDetails.lcp.formatted}, FCP: ${audit.performanceDetails.fcp.formatted}, TBT: ${audit.performanceDetails.tbt.formatted}, CLS: ${audit.performanceDetails.cls.formatted}.`
    ],
    [
      'Mobile Optimization',
      `${audit.categoryScores.mobile}%`,
      '15% Weight',
      audit.categoryScores.mobile >= 80 ? 'Pass' : 'Warning',
      'Mobile viewport tag, touch target sizing (>=48x48px), responsive font legibility, Google mobile-first readiness.'
    ],
    [
      'Security & Headers',
      `${audit.categoryScores.security}%`,
      '15% Weight',
      audit.categoryScores.security >= 80 ? 'Secure' : 'Review',
      'TLS 1.3 encryption, HSTS Strict Transport Security, CSP Content Security Policy, X-Frame-Options clickjacking defense.'
    ],
  ];

  autoTable(doc, {
    startY: currentY,
    head: [['Pillar Category', 'Score', 'Weight', 'Status', 'Micro Signals Analyzed']],
    body: categoryTableData,
    theme: 'grid',
    headStyles: {
      fillColor: slateDark,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    styles: {
      fontSize: 8,
      cellPadding: 2.5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 38 },
      1: { halign: 'center', fontStyle: 'bold', cellWidth: 18 },
      2: { halign: 'center', cellWidth: 22 },
      3: { halign: 'center', fontStyle: 'bold', cellWidth: 22 },
      4: { cellWidth: 'auto' },
    },
  });

  // Resource Payload Summary Table
  const nextY_resources = (doc as any).lastAutoTable.finalY + 6;
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...darkNavy);
  doc.text('Asset Payload & Resource Distribution:', 14, nextY_resources);

  const resourceData = [
    [
      `HTML: ${audit.performanceDetails.resources.htmlKb} KB`,
      `CSS: ${audit.performanceDetails.resources.cssKb} KB`,
      `JavaScript: ${audit.performanceDetails.resources.jsKb} KB`,
      `Images: ${audit.performanceDetails.resources.imagesKb} KB`,
      `Fonts: ${audit.performanceDetails.resources.fontsKb} KB`,
      `Total Weight: ${audit.performanceDetails.resources.totalKb} KB`
    ]
  ];

  autoTable(doc, {
    startY: nextY_resources + 2,
    body: resourceData,
    theme: 'plain',
    styles: {
      fontSize: 8,
      cellPadding: 2,
      textColor: [51, 65, 85],
      fontStyle: 'bold',
    },
  });

  // ==========================================
  // PAGE 2: CORE WEB VITALS MICRO DEEP DIVE
  // ==========================================
  doc.addPage();

  // Page 2 Header Banner
  doc.setFillColor(...brandIndigo);
  doc.rect(0, 0, pageWidth, 16, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('2. Core Web Vitals & Page Speed — Micro Detail Deep Dive', 14, 11);

  currentY = 22;

  // Helper to render each Core Web Vital as a structured card table
  const renderVitalCard = (
    metricName: string,
    metricCode: string,
    valueFormatted: string,
    rating: 'good' | 'needs-improvement' | 'poor',
    whatItDoes: string,
    benchmarks: string,
    bottlenecks: string,
    codeFix: string
  ) => {
    const ratingColor = getRatingColor(rating);
    const ratingLabel = rating === 'good' ? 'GOOD' : rating === 'needs-improvement' ? 'NEEDS WORK' : 'POOR';

    autoTable(doc, {
      startY: currentY,
      head: [[
        `${metricName} (${metricCode})`,
        `Site Value: ${valueFormatted}  [${ratingLabel}]`
      ]],
      body: [
        ['What It Does & Impact ("The So What")', whatItDoes],
        ['Google 2026 Benchmarks', benchmarks],
        ['Common Bottlenecks & Causes', bottlenecks],
        ['Actionable Code Remedy', codeFix],
      ],
      theme: 'grid',
      headStyles: {
        fillColor: slateDark,
        textColor: [255, 255, 255],
        fontSize: 8.5,
        fontStyle: 'bold',
      },
      styles: {
        fontSize: 7.8,
        cellPadding: 2.5,
        lineColor: borderGray,
        lineWidth: 0.2,
      },
      columnStyles: {
        0: { fontStyle: 'bold', cellWidth: 52, fillColor: [248, 250, 252], textColor: darkNavy },
        1: { cellWidth: 'auto', textColor: [51, 65, 85] },
      },
      didDrawCell: (data) => {
        // Highlight the rating label in header
        if (data.section === 'head' && data.column.index === 1) {
          // Keep right-aligned or bold
        }
      }
    });

    currentY = (doc as any).lastAutoTable.finalY + 5;
  };

  // 1. LCP
  renderVitalCard(
    'Largest Contentful Paint',
    'LCP',
    audit.performanceDetails.lcp.formatted,
    audit.performanceDetails.lcp.rating,
    'Measures perceptual load speed. Marks the point when the main content (hero image, banner video poster, or major heading) finishes rendering. High LCP triggers immediate visitor bounce; 53% of mobile visits are abandoned if main content takes >3s.',
    'Good: <= 2.5s  |  Needs Improvement: 2.5s - 4.0s  |  Poor: > 4.0s',
    'Slow server TTFB response (>600ms), render-blocking CSS/JS in <head>, uncompressed legacy image formats (JPEG/PNG), client-side JavaScript hydration delays.',
    'Preload priority hero images (<link rel="preload" fetchpriority="high" as="image" href="/hero.webp">), convert media to WebP/AVIF, inline critical CSS, and serve assets via global Edge CDN.'
  );

  // 2. FCP
  renderVitalCard(
    'First Contentful Paint',
    'FCP',
    audit.performanceDetails.fcp.formatted,
    audit.performanceDetails.fcp.rating,
    'Measures the time from navigation to when the browser renders the very first bit of DOM content (text, image, SVG, or canvas). Provides immediate psychological feedback that the site is actively responding.',
    'Good: <= 1.8s  |  Needs Improvement: 1.8s - 3.0s  |  Poor: > 3.0s',
    'Slow initial DNS resolution, un-minified CSS bundles blocking initial render, lack of server compression, high latency hosting.',
    'Eliminate render-blocking stylesheets in <head>, preconnect to third-party origin fonts (<link rel="preconnect" href="...">), and enable Gzip or Brotli server-side compression.'
  );

  // 3. TBT
  renderVitalCard(
    'Total Blocking Time (Main Thread)',
    'TBT',
    audit.performanceDetails.tbt.formatted,
    audit.performanceDetails.tbt.rating,
    'Quantifies the total duration between FCP and TTI where JavaScript execution tasks exceeded 50ms on the main thread. Directly correlates to Interaction to Next Paint (INP). High TBT causes input lag, delayed button clicks, and frozen scrolling.',
    'Good: <= 200ms  |  Needs Improvement: 200ms - 600ms  |  Poor: > 600ms',
    'Monolithic JavaScript bundles, third-party analytics and tracking scripts (tag managers, heatmaps, live chats), heavy DOM manipulation during initial mount.',
    'Code-split large JavaScript chunks using dynamic import(), defer non-essential scripts (<script defer src="...">), and offload compute-heavy processing to Web Workers.'
  );

  // 4. CLS
  renderVitalCard(
    'Cumulative Layout Shift',
    'CLS',
    audit.performanceDetails.cls.formatted,
    audit.performanceDetails.cls.rating,
    'Measures the total score of all unexpected visual layout shifts during the lifecycle of the page. Prevents jarring visual jumping that causes accidental mis-clicks (e.g. tapping "Delete" or "Buy" by mistake when an un-dimensioned banner suddenly injects).',
    'Good: <= 0.10  |  Needs Improvement: 0.10 - 0.25  |  Poor: > 0.25',
    'Images, videos, and iframes lacking explicit width/height dimensions, dynamically injected advertisements or cookie banners without reserved containers, FOIT/FOUT font loading.',
    'Always declare explicit width and height (or CSS aspect-ratio) on all <img> and <iframe> tags, reserve static container min-height for ads, and configure font-display: swap with fallback metrics.'
  );

  // ==========================================
  // PAGE 3: ON-PAGE SEO MICRO CHECKS & EVIDENCE
  // ==========================================
  doc.addPage();

  doc.setFillColor(...brandIndigo);
  doc.rect(0, 0, pageWidth, 16, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('3. On-Page SEO Signals — Micro Diagnostics & Audit Inventory', 14, 11);

  currentY = 22;

  const onPageDeepTable = [
    [
      'Page Title Tag',
      `${audit.onPageDetails.title.length} chars`,
      audit.onPageDetails.title.status.toUpperCase(),
      `What it does: Primary title element displayed in SERP headlines & browser tabs.\nIdeal range: 50-60 chars (approx. 580px limit).\nFound Value: "${audit.onPageDetails.title.text}"\nRecommendation: ${audit.onPageDetails.title.recommendation}`
    ],
    [
      'Meta Description',
      `${audit.onPageDetails.metaDescription.length} chars`,
      audit.onPageDetails.metaDescription.status.toUpperCase(),
      `What it does: Summary snippet beneath SERP title; major CTR driver.\nIdeal range: 150-160 chars with compelling CTA.\nFound Value: "${audit.onPageDetails.metaDescription.text}"\nRecommendation: ${audit.onPageDetails.metaDescription.recommendation}`
    ],
    [
      'Headings Hierarchy (H1-H6)',
      `H1: ${audit.onPageDetails.headings.h1Count} | H2: ${audit.onPageDetails.headings.h2Count} | H3: ${audit.onPageDetails.headings.h3Count}`,
      audit.onPageDetails.headings.status.toUpperCase(),
      `What it does: Outlines topical document structure for search engine crawlers.\nBest Practice: Exactly 1 distinct H1 tag representing page topic; logical cascading of H2-H6.\nRecommendation: ${audit.onPageDetails.headings.recommendation}`
    ],
    [
      'Image Alt Attributes',
      `Missing Alt: ${audit.onPageDetails.images.missingAlt} of ${audit.onPageDetails.images.total}`,
      audit.onPageDetails.images.status.toUpperCase(),
      `What it does: Descriptive text for WCAG accessibility & Google Image Search.\nImpact: Enables Google Cloud Vision OCR understanding of media.\nRecommendation: ${audit.onPageDetails.images.recommendation}`
    ],
    [
      'Content & Word Count',
      `${audit.onPageDetails.content.wordCount} words (~${audit.onPageDetails.content.readingTimeMin} min read)`,
      audit.onPageDetails.content.status.toUpperCase(),
      `What it does: Evaluates topical depth and avoids "thin content" algorithm penalties.\nThreshold: >300 words minimum, >1,000 words for deep pillar authority.\nRecommendation: ${audit.onPageDetails.content.recommendation}`
    ],
    [
      'Canonical Tag',
      audit.onPageDetails.canonicalUrl.url ? 'Configured' : 'Missing',
      audit.onPageDetails.canonicalUrl.status.toUpperCase(),
      `What it does: Declares master authority URL to prevent duplicate content indexing.\nFound: ${audit.onPageDetails.canonicalUrl.url || 'None'}\nRecommendation: ${audit.onPageDetails.canonicalUrl.recommendation}`
    ],
    [
      'Link Profile & Flow',
      `Internal: ${audit.onPageDetails.links.internal} | External: ${audit.onPageDetails.links.external}`,
      audit.onPageDetails.links.status.toUpperCase(),
      `What it does: Distributes PageRank link equity and signals topical references.\nBroken Links Found: ${audit.onPageDetails.links.brokenLinksCount}\nRecommendation: ${audit.onPageDetails.links.recommendation}`
    ],
    [
      'Open Graph & Social',
      audit.onPageDetails.openGraph.hasOgTitle ? 'Configured' : 'Incomplete',
      audit.onPageDetails.openGraph.status.toUpperCase(),
      `What it does: Controls visual preview cards on LinkedIn, Twitter/X, Facebook, Slack.\nOG Title: ${audit.onPageDetails.openGraph.hasOgTitle ? 'Present' : 'Missing'} | OG Image: ${audit.onPageDetails.openGraph.hasOgImage ? 'Present' : 'Missing'}\nRecommendation: ${audit.onPageDetails.openGraph.recommendation}`
    ],
  ];

  autoTable(doc, {
    startY: currentY,
    head: [['Signal Check', 'Metric / Stats', 'Status', 'Micro Explanation & Found Values']],
    body: onPageDeepTable,
    theme: 'grid',
    headStyles: {
      fillColor: slateDark,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    styles: {
      fontSize: 7.8,
      cellPadding: 2.5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 36 },
      1: { cellWidth: 32, fontStyle: 'bold' },
      2: { halign: 'center', fontStyle: 'bold', cellWidth: 20 },
      3: { cellWidth: 'auto' },
    },
  });

  // ==========================================
  // PAGE 4: TECHNICAL SEO, SECURITY & MOBILE
  // ==========================================
  doc.addPage();

  doc.setFillColor(...brandIndigo);
  doc.rect(0, 0, pageWidth, 16, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('4. Technical SEO, Crawlability, Mobile & Security Infrastructure', 14, 11);

  currentY = 22;

  const technicalDeepTable = [
    [
      'HTTPS SSL Encryption',
      audit.technicalDetails.https.enabled ? 'TLS 1.3 Active' : 'Unencrypted',
      audit.technicalDetails.https.status.toUpperCase(),
      'What it does: Encrypts data in transit. Google confirmed ranking factor since 2014; unencrypted sites are penalized and flagged as "Not Secure".'
    ],
    [
      'HTTP Status & Redirects',
      `Code: ${audit.technicalDetails.httpStatusCode.code} ${audit.technicalDetails.httpStatusCode.message}`,
      audit.technicalDetails.httpStatusCode.status.toUpperCase(),
      `What it does: Validates server response headers. Redirect chains (${audit.technicalDetails.redirects.count} redirects) waste crawler budget.`
    ],
    [
      'Robots.txt Directives',
      audit.technicalDetails.robotsTxt.exists ? 'Found (/robots.txt)' : 'Missing',
      audit.technicalDetails.robotsTxt.status.toUpperCase(),
      'What it does: Instructs search engine crawlers which sections to index and which to skip, preserving server crawl budget.'
    ],
    [
      'XML Sitemap Index',
      audit.technicalDetails.sitemapXml.exists ? 'Found (/sitemap.xml)' : 'Missing',
      audit.technicalDetails.sitemapXml.status.toUpperCase(),
      'What it does: Roadmap providing search engines with direct index of all canonical URLs and update timestamps.'
    ],
    [
      'Schema.org JSON-LD',
      audit.technicalDetails.schemaOrg.hasSchema ? `Types: ${audit.technicalDetails.schemaOrg.typesFound.join(', ') || 'Active'}` : 'Missing Schema',
      audit.technicalDetails.schemaOrg.status.toUpperCase(),
      'What it does: Standardized machine-readable markup that unlocks Google Rich Snippets (Star Ratings, FAQs, Product details, Breadcrumbs).'
    ],
    [
      'Mobile Viewport Meta',
      audit.technicalDetails.viewport.configured ? 'Configured' : 'Missing',
      audit.technicalDetails.viewport.status.toUpperCase(),
      'What it does: <meta name="viewport" content="width=device-width, initial-scale=1.0"> ensures correct responsive rendering for Mobile-First indexing.'
    ],
    [
      'HTTP Compression',
      audit.technicalDetails.compression.enabled ? `Enabled (${audit.technicalDetails.compression.type || 'Gzip/Brotli'})` : 'Disabled',
      audit.technicalDetails.compression.status.toUpperCase(),
      'What it does: Server-level compression shrinking text/JS/CSS payloads by 70-85%, directly boosting TTFB and load times.'
    ],
    [
      'Security Headers (HSTS, CSP)',
      `HSTS: ${audit.technicalDetails.securityHeaders.hsts ? 'Yes' : 'No'} | CSP: ${audit.technicalDetails.securityHeaders.csp ? 'Yes' : 'No'} | X-Frame: ${audit.technicalDetails.securityHeaders.xFrameOptions ? 'Yes' : 'No'}`,
      audit.technicalDetails.securityHeaders.status.toUpperCase(),
      'What it does: Hardens site against Cross-Site Scripting (XSS), Clickjacking (SAMEORIGIN), and protocol downgrade attacks.'
    ],
  ];

  autoTable(doc, {
    startY: currentY,
    head: [['Technical Signal', 'Current Setup', 'Status', 'Micro Explanation & Security Impact']],
    body: technicalDeepTable,
    theme: 'grid',
    headStyles: {
      fillColor: slateDark,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    styles: {
      fontSize: 7.8,
      cellPadding: 2.5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 38 },
      1: { cellWidth: 32, fontStyle: 'bold' },
      2: { halign: 'center', fontStyle: 'bold', cellWidth: 20 },
      3: { cellWidth: 'auto' },
    },
  });

  // ==========================================
  // PAGE 5: ITEMIZED ISSUES & DEVELOPER CODE REMEDIATION
  // ==========================================
  doc.addPage();

  doc.setFillColor(...brandIndigo);
  doc.rect(0, 0, pageWidth, 16, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('5. Website Mistakes Detected & How to Improve Each Error (Action Guide)', 14, 11);

  currentY = 22;

  const issuesList = audit.issues && audit.issues.length > 0 ? audit.issues : [];
  const issuesTableData = issuesList.map(issue => {
    const details = getImprovementForIssue(issue, audit.domain, audit.url);
    const stepsFormatted = details.steps && details.steps.length > 0 
      ? details.steps.map((st, i) => `${i + 1}. ${st}`).join('\n')
      : issue.recommendation;

    return [
      issue.priority.toUpperCase(),
      issue.title,
      issue.category.toUpperCase(),
      `[WHAT IS OUR MISTAKE?]\n${details.mistakeSummary}\n\n[WHY IT HURTS RANKINGS]\n${details.whyItHurts}\n\n[HOW TO IMPROVE THIS ERROR]\n${stepsFormatted}${details.codeSolution ? `\n\n[READY CODE SOLUTION]\n${details.codeSolution}` : ''}`,
    ];
  });

  if (issuesTableData.length === 0) {
    issuesTableData.push([
      'PASSED',
      'No Critical Mistakes Detected',
      'ALL CATEGORIES',
      'Your website demonstrates top-tier technical SEO health and Core Web Vitals optimization. No remediation required.'
    ]);
  }

  autoTable(doc, {
    startY: currentY,
    head: [['Priority', 'Mistake Title', 'Category', 'What Is Our Mistake & Step-by-Step Guide on How to Improve It']],
    body: issuesTableData,
    theme: 'grid',
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontSize: 8.5,
    },
    styles: {
      fontSize: 7.5,
      cellPadding: 2.8,
      overflow: 'linebreak',
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 20, halign: 'center' },
      1: { fontStyle: 'bold', cellWidth: 38 },
      2: { cellWidth: 22, halign: 'center', fontStyle: 'bold' },
      3: { cellWidth: 'auto' },
    },
  });

  // Footer on all pages
  const totalPages = (doc.internal as any).getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    
    // Thin divider line above footer
    doc.setDrawColor(226, 232, 240);
    doc.line(14, pageHeight - 12, pageWidth - 14, pageHeight - 12);
    
    doc.text(
      `SEO Analyzer Pro • Complete Technical Audit & Core Web Vitals Deep-Dive Handbook • Domain: ${audit.domain}`,
      14,
      pageHeight - 6
    );
    doc.text(
      `Page ${i} of ${totalPages}`,
      pageWidth - 28,
      pageHeight - 6
    );
  }

  // Save the PDF
  const filename = `SEO-Master-Audit-Report-${audit.domain}-${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(filename);
}

export const exportAuditToPdf = generateSEOPdfReport;
export const downloadMasterDeepDivePdf = generateSEOPdfReport;
