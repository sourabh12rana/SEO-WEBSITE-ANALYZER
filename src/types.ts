export type ScoreStatus = 'Excellent' | 'Good' | 'Needs Improvement' | 'Poor';
export type CheckStatus = 'pass' | 'warning' | 'fail';
export type IssuePriority = 'critical' | 'important' | 'moderate' | 'passed';
export type IssueCategory = 'onPage' | 'technical' | 'performance' | 'mobile' | 'security';

export interface KeywordDensity {
  keyword: string;
  count: number;
  density: number;
}

export interface ImageAuditItem {
  src: string;
  alt?: string;
  hasAlt: boolean;
}

export interface SEOCheckItem {
  id: string;
  name: string;
  result: string;
  status: CheckStatus;
  recommendation: string;
  category: IssueCategory;
  importance?: 'High' | 'Medium' | 'Low';
}

export interface PlatformGuide {
  wordpress?: string;
  shopify?: string;
  nextjs?: string;
  htmlApacheNginx?: string;
}

export interface ImprovementDetails {
  mistakeSummary: string;
  whyItHurts: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  timeEstimate: string;
  scoreBoostPoints: number;
  steps: string[];
  platforms: PlatformGuide;
  codeSolution?: string;
  verificationMethod: string;
}

export interface IssueItem {
  id: string;
  title: string;
  category: IssueCategory;
  priority: IssuePriority;
  explanation: string;
  impact: string;
  recommendation: string;
  codeSnippet?: string;
  mistakeDetails?: ImprovementDetails;
}

export type AuditIssue = IssueItem;

export interface AISuggestion {
  title: string;
  category: string;
  summary: string;
  actionableStep: string;
  codeSample?: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface SEOAuditResult {
  id: string;
  url: string;
  domain: string;
  analyzedAt: string;
  status: ScoreStatus;
  overallScore: number;
  categoryScores: {
    onPage: number;
    technical: number;
    performance: number;
    mobile: number;
    security: number;
  };
  summary: {
    passedCount: number;
    warningCount: number;
    criticalCount: number;
    totalChecks: number;
    loadTimeMs: number;
    pageSizeKb: number;
    wordCount: number;
    totalLinks: number;
    totalImages: number;
  };
  onPageDetails: {
    title: {
      text: string;
      length: number;
      status: CheckStatus;
      recommendation: string;
    };
    metaDescription: {
      text: string;
      length: number;
      status: CheckStatus;
      recommendation: string;
    };
    metaKeywords: {
      text: string;
      status: CheckStatus;
      recommendation: string;
    };
    canonicalUrl: {
      url: string;
      status: CheckStatus;
      recommendation: string;
    };
    favicon: {
      found: boolean;
      url?: string;
      status: CheckStatus;
      recommendation: string;
    };
    headings: {
      h1Count: number;
      h2Count: number;
      h3Count: number;
      h4Count: number;
      h5Count: number;
      h6Count: number;
      h1List: string[];
      h2List: string[];
      status: CheckStatus;
      recommendation: string;
    };
    images: {
      total: number;
      withAlt: number;
      missingAlt: number;
      imageList: ImageAuditItem[];
      status: CheckStatus;
      recommendation: string;
    };
    content: {
      wordCount: number;
      readingTimeMin: number;
      keywords: KeywordDensity[];
      status: CheckStatus;
      recommendation: string;
    };
    links: {
      total: number;
      internal: number;
      external: number;
      nofollow: number;
      internalList: string[];
      externalList: string[];
      brokenLinksCount: number;
      status: CheckStatus;
      recommendation: string;
    };
    openGraph: {
      hasOgTitle: boolean;
      hasOgDescription: boolean;
      hasOgImage: boolean;
      ogTitle?: string;
      ogDescription?: string;
      ogImage?: string;
      status: CheckStatus;
      recommendation: string;
    };
    twitterCard: {
      hasCard: boolean;
      hasImage: boolean;
      cardType?: string;
      status: CheckStatus;
      recommendation: string;
    };
  };
  technicalDetails: {
    https: {
      enabled: boolean;
      status: CheckStatus;
      recommendation: string;
    };
    httpStatusCode: {
      code: number;
      message: string;
      status: CheckStatus;
      recommendation: string;
    };
    redirects: {
      hasRedirects: boolean;
      count: number;
      chain: string[];
      status: CheckStatus;
      recommendation: string;
    };
    robotsTxt: {
      exists: boolean;
      url: string;
      contentSample?: string;
      status: CheckStatus;
      recommendation: string;
    };
    sitemapXml: {
      exists: boolean;
      url: string;
      countEstimate?: number;
      status: CheckStatus;
      recommendation: string;
    };
    viewport: {
      configured: boolean;
      content?: string;
      status: CheckStatus;
      recommendation: string;
    };
    mobileResponsive: {
      isMobileFriendly: boolean;
      score: number;
      status: CheckStatus;
      recommendation: string;
    };
    securityHeaders: {
      hsts: boolean;
      csp: boolean;
      xFrameOptions: boolean;
      xContentTypeOptions: boolean;
      referrerPolicy: boolean;
      status: CheckStatus;
      recommendation: string;
    };
    compression: {
      enabled: boolean;
      type?: string;
      status: CheckStatus;
      recommendation: string;
    };
    schemaOrg: {
      hasSchema: boolean;
      typesFound: string[];
      status: CheckStatus;
      recommendation: string;
    };
    language: {
      declared: boolean;
      lang?: string;
      status: CheckStatus;
      recommendation: string;
    };
  };
  performanceDetails: {
    score: number;
    fcp: {
      valueMs: number;
      formatted: string;
      rating: 'good' | 'needs-improvement' | 'poor';
    };
    lcp: {
      valueMs: number;
      formatted: string;
      rating: 'good' | 'needs-improvement' | 'poor';
    };
    tbt: {
      valueMs: number;
      formatted: string;
      rating: 'good' | 'needs-improvement' | 'poor';
    };
    cls: {
      value: number;
      formatted: string;
      rating: 'good' | 'needs-improvement' | 'poor';
    };
    speedIndex: {
      valueMs: number;
      formatted: string;
      rating: 'good' | 'needs-improvement' | 'poor';
    };
    tti: {
      valueMs: number;
      formatted: string;
      rating: 'good' | 'needs-improvement' | 'poor';
    };
    resources: {
      htmlKb: number;
      cssKb: number;
      jsKb: number;
      imagesKb: number;
      fontsKb: number;
      totalKb: number;
    };
  };
  issues: IssueItem[];
  aiSuggestions?: AISuggestion[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  savedAuditsCount: number;
}
