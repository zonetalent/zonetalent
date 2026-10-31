import fs from 'fs';
import path from 'path';
import { ALL_DEFAULT_OFFRES } from '../src/lib/dataService';
import { BLOG_ARTICLES } from '../src/lib/blogData';
import { Offre } from '../src/types';

function getOfferSlug(offre: Offre) {
  if (offre.slug) {
    return offre.slug;
  }
  const cleanTitle = offre.titre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  const cleanCompany = offre.entreprise
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

  return `${cleanTitle}-${cleanCompany}`;
}

try {
  // Ensure we have a self-hosted jpeg as requested for open graph
  const srcPng = path.join(process.cwd(), 'public', 'images', 'og-image.png');
  const destJpg = path.join(process.cwd(), 'public', 'images', 'og-image.jpg');
  if (fs.existsSync(srcPng)) {
    fs.copyFileSync(srcPng, destJpg);
    console.log("[Sitemap] Successfully copied og-image.jpg from template PNG!");
  }

  const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Page d'accueil -->
  <url>
    <loc>https://zonetalent.net/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- Liste des offres -->
  <url>
    <loc>https://zonetalent.net/offres/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Publier une offre -->
  <url>
    <loc>https://zonetalent.net/publier/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Page Contact -->
  <url>
    <loc>https://zonetalent.net/contact/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <!-- Page A Propos (Canonical) -->
  <url>
    <loc>https://zonetalent.net/a-propos/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Page Mentions Legales (Canonical) -->
  <url>
    <loc>https://zonetalent.net/mentions-legales/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <!-- Page Politique de Confidentialite (Canonical) -->
  <url>
    <loc>https://zonetalent.net/politique-de-confidentialite/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <!-- Page Conditions Generales d'Utilisation (Canonical) -->
  <url>
    <loc>https://zonetalent.net/cgu/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <!-- Page Confirmation de Candidature -->
  <url>
    <loc>https://zonetalent.net/confirmation-candidature/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
  <!-- Pages Catégories de contrat -->
  <url>
    <loc>https://zonetalent.net/offres/cdi/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/offres/cdd/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/offres/stage/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/offres/alternance/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/offres/freelance/</loc>
    <lastmod>2026-10-10</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <!-- Outils Carrière Gratuits -->
  <url>
    <loc>https://zonetalent.net/verificateur-cv-ats-gratuit/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/simulateur-salaire/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/generateur-lettre-motivation/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://zonetalent.net/simulateur-entretien/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <!-- Page d'accueil du blog Conseils et Carrière -->
  <url>
    <loc>https://zonetalent.net/blog/</loc>
    <lastmod>2026-05-31</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
`;

  // Dynamically add all blog articles directly from the imported BLOG_ARTICLES array (newest first)
  [...BLOG_ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).forEach((art) => {
    xml += `  <!-- Guide Conseils : ${art.title} -->
  <url>
    <loc>https://zonetalent.net/${art.slug}/</loc>
    <lastmod>${art.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
`;
  });
  console.log(`[Sitemap] Processed ${BLOG_ARTICLES.length} blog articles to sitemap!`);

  // Dynamically add all job offers directly from ALL_DEFAULT_OFFRES array (newest first)
  [...ALL_DEFAULT_OFFRES].sort((a, b) => b.date_publication.localeCompare(a.date_publication)).forEach((offre) => {
    const lastMod = offre.date_publication || '2026-05-31';
    xml += `  <!-- Offre d'emploi : ${offre.titre} -->
  <url>
    <loc>https://zonetalent.net/${getOfferSlug(offre)}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.65</priority>
  </url>
`;
  });
  console.log(`[Sitemap] Processed ${ALL_DEFAULT_OFFRES.length} job offers to sitemap!`);

  xml += `</urlset>\n`;

  fs.writeFileSync(sitemapPath, xml, 'utf8');
  console.log(`[Sitemap] Successfully outputted complete sitemap.xml to public/sitemap.xml!`);

  // --- HTML compliant RSS feed generation ---
  const publicDir = path.join(process.cwd(), 'public');
  const distDir = path.join(process.cwd(), 'dist');
  
  const publicOffresDir = path.join(publicDir, 'offres');
  if (!fs.existsSync(publicOffresDir)) {
    fs.mkdirSync(publicOffresDir, { recursive: true });
  }

  const distOffresDir = path.join(distDir, 'offres');
  if (fs.existsSync(distDir) && !fs.existsSync(distOffresDir)) {
    fs.mkdirSync(distOffresDir, { recursive: true });
  }

  const publicBlogDir = path.join(publicDir, 'blog');
  if (!fs.existsSync(publicBlogDir)) {
    fs.mkdirSync(publicBlogDir, { recursive: true });
  }

  const distBlogDir = path.join(distDir, 'blog');
  if (fs.existsSync(distDir) && !fs.existsSync(distBlogDir)) {
    fs.mkdirSync(distBlogDir, { recursive: true });
  }

  // Sort offers by date_publication descending (newest first)
  const sortedOffres = [...ALL_DEFAULT_OFFRES].sort((a, b) => {
    const dateA = a.date_publication || '1970-01-01';
    const dateB = b.date_publication || '1970-01-01';
    return dateB.localeCompare(dateA);
  });

  const nowUTC = new Date().toUTCString();

  function buildRssXml(feedUrl: string) {
    let rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>ZoneTalent - Offres d'emploi</title>
  <link>https://zonetalent.net</link>
  <description>Retrouvez toutes les dernières offres d'emploi de ZoneTalent, la plateforme de recrutement des meilleurs talents en France et en CDI, CDD, stage, alternance.</description>
  <language>fr</language>
  <lastBuildDate>${nowUTC}</lastBuildDate>
  <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
`;

    sortedOffres.forEach((offre) => {
      const slug = getOfferSlug(offre);
      const itemLink = `https://zonetalent.net/${slug}/`;
      const pubDate = new Date(offre.date_publication ? `${offre.date_publication}T10:00:00Z` : Date.now()).toUTCString();
      
      const descriptionHtml = `
        <strong>Entreprise :</strong> ${offre.entreprise || 'Non spécifiée'}<br/>
        <strong>Secteur :</strong> ${offre.secteur || 'Non spécifié'}<br/>
        <strong>Lieu :</strong> ${offre.ville || 'Non spécifié'}<br/>
        <strong>Contrat :</strong> ${offre.type_contrat || 'Non spécifié'}<br/>
        <strong>Salaire :</strong> ${offre.salaire || 'Non précisé'}<br/>
        <br/>
        ${(offre.description || '').replace(/\n/g, '<br/>')}
      `.trim();

      rss += `  <item>
    <title><![CDATA[${offre.titre}${offre.entreprise ? ' - ' + offre.entreprise : ''}]]></title>
    <link>${itemLink}</link>
    <guid>${itemLink}</guid>
    <pubDate>${pubDate}</pubDate>
    <description><![CDATA[${descriptionHtml}]]></description>
  </item>
`;
    });

    rss += `</channel>
</rss>
`;
    return rss;
  }

  function buildMainRssXml(feedUrl: string) {
    type RssItem = {
      title: string;
      link: string;
      pubDate: string;
      description: string;
      sortDate: string;
    };

    const items: RssItem[] = [];

    // Add offers
    sortedOffres.forEach((offre) => {
      const slug = getOfferSlug(offre);
      const itemLink = `https://zonetalent.net/${slug}/`;
      const dateStr = offre.date_publication || '1970-01-01';
      const pubDate = new Date(`${dateStr}T10:00:00Z`).toUTCString();
      const descriptionHtml = `
        <strong>[Offre d'emploi]</strong><br/>
        <strong>Entreprise :</strong> ${offre.entreprise || 'Non spécifiée'}<br/>
        <strong>Secteur :</strong> ${offre.secteur || 'Non spécifié'}<br/>
        <strong>Lieu :</strong> ${offre.ville || 'Non spécifié'}<br/>
        <strong>Contrat :</strong> ${offre.type_contrat || 'Non spécifié'}<br/>
        <br/>
        ${(offre.description || '').replace(/\n/g, '<br/>')}
      `.trim();

      items.push({
        title: `${offre.titre || 'Offre d\'emploi'}${offre.entreprise ? ' - ' + offre.entreprise : ''}`,
        link: itemLink,
        pubDate,
        description: descriptionHtml,
        sortDate: `${dateStr}T10:00:00Z`
      });
    });

    // Add blog articles
    BLOG_ARTICLES.forEach((art) => {
      const itemLink = `https://zonetalent.net/${art.slug}/`;
      const dateStr = art.date || '1970-01-01';
      const pubDate = new Date(`${dateStr}T10:00:00Z`).toUTCString();
      const descriptionHtml = `
        <strong>[Conseil &amp; Carrière]</strong><br/>
        <p>${(art.excerpt || '').replace(/\n/g, '<br/>')}</p>
        ${art.paragraphs && art.paragraphs.length > 0 ? `<p>${art.paragraphs[0]}</p>` : ''}
      `.trim();

      items.push({
        title: art.title,
        link: itemLink,
        pubDate,
        description: descriptionHtml,
        sortDate: `${dateStr}T10:00:00Z`
      });
    });

    // Sort combined items by sortDate descending (newest first)
    items.sort((a, b) => b.sortDate.localeCompare(a.sortDate));

    let rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>ZoneTalent - Flux Principal</title>
  <link>https://zonetalent.net</link>
  <description>Flux d'actualités complet de ZoneTalent : les dernières opportunités de recrutement et guides conseils de carrière.</description>
  <language>fr</language>
  <lastBuildDate>${nowUTC}</lastBuildDate>
  <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
`;

    items.forEach((item) => {
      rss += `  <item>
    <title><![CDATA[${item.title}]]></title>
    <link>${item.link}</link>
    <guid>${item.link}</guid>
    <pubDate>${item.pubDate}</pubDate>
    <description><![CDATA[${item.description}]]></description>
  </item>
`;
    });

    rss += `</channel>
</rss>
`;
    return rss;
  }

  function buildBlogRssXml(feedUrl: string) {
    // Sort blog posts by date descending
    const sortedArticles = [...BLOG_ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
    
    let rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>ZoneTalent - Conseils &amp; Carrière</title>
  <link>https://zonetalent.net/blog</link>
  <description>Découvrez tous nos guides, conseils et articles d'experts pour réussir votre recherche d'emploi et votre recrutement en France.</description>
  <language>fr</language>
  <lastBuildDate>${nowUTC}</lastBuildDate>
  <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
`;

    sortedArticles.forEach((art) => {
      const itemLink = `https://zonetalent.net/${art.slug}/`;
      const pubDate = new Date(`${art.date}T10:00:00Z`).toUTCString();
      
      const descriptionHtml = `
        <p>${(art.excerpt || '').replace(/\n/g, '<br/>')}</p>
        ${art.paragraphs && art.paragraphs.length > 0 ? `<p>${art.paragraphs[0]}</p>` : ''}
      `.trim();

      rss += `  <item>
    <title><![CDATA[${art.title}]]></title>
    <link>${itemLink}</link>
    <guid>${itemLink}</guid>
    <pubDate>${pubDate}</pubDate>
    <description><![CDATA[${descriptionHtml}]]></description>
  </item>
`;
    });

    rss += `</channel>
</rss>
`;
    return rss;
  }

  // Generate XML payloads
  const rssXmlRoot = buildMainRssXml('https://zonetalent.net/rss.xml');
  const rssXmlRootFeed = buildMainRssXml('https://zonetalent.net/feed.xml');
  const rssXmlFeedXml = buildRssXml('https://zonetalent.net/offres/feed.xml');
  const blogRssXml = buildBlogRssXml('https://zonetalent.net/blog/feed.xml');

  // Write files to 'public' folder
  fs.writeFileSync(path.join(publicDir, 'rss.xml'), rssXmlRoot, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'feed.xml'), rssXmlRootFeed, 'utf8');
  fs.writeFileSync(path.join(publicOffresDir, 'feed.xml'), rssXmlFeedXml, 'utf8');
  fs.writeFileSync(path.join(publicBlogDir, 'feed.xml'), blogRssXml, 'utf8');

  const publicFeedDir = path.join(publicOffresDir, 'feed');
  if (fs.existsSync(publicFeedDir)) {
    fs.rmSync(publicFeedDir, { recursive: true, force: true });
    console.log(`[Sitemap] Safely purged old static public/offres/feed redirect folder.`);
  }

  // Write files to 'dist' folder if build has compiled
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXmlRoot, 'utf8');
    fs.writeFileSync(path.join(distDir, 'feed.xml'), rssXmlRootFeed, 'utf8');
    fs.writeFileSync(path.join(distOffresDir, 'feed.xml'), rssXmlFeedXml, 'utf8');
    fs.writeFileSync(path.join(distBlogDir, 'feed.xml'), blogRssXml, 'utf8');

    // Copy sitemap.xml and sitemap.xsl directly to dist to reflect generation changes instantly
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
    console.log(`[Sitemap] Automatically mirrored sitemap.xml to dist/sitemap.xml!`);

    const robotsSrc = path.join(process.cwd(), 'public', 'robots.txt');
    const robotsDest = path.join(distDir, 'robots.txt');
    if (fs.existsSync(robotsSrc)) {
      fs.copyFileSync(robotsSrc, robotsDest);
      console.log(`[Sitemap] Coordinated and copied robots.txt to dist/robots.txt!`);
    }

    const llmsSrc = path.join(process.cwd(), 'public', 'llms.txt');
    const llmsDest = path.join(distDir, 'llms.txt');
    if (fs.existsSync(llmsSrc)) {
      fs.copyFileSync(llmsSrc, llmsDest);
      console.log(`[Sitemap] Coordinated and copied llms.txt to dist/llms.txt!`);
    }
    
    const xslSrc = path.join(process.cwd(), 'public', 'sitemap.xsl');
    const xslDest = path.join(distDir, 'sitemap.xsl');
    if (fs.existsSync(xslSrc)) {
      fs.copyFileSync(xslSrc, xslDest);
      console.log(`[Sitemap] Coordinated and copied sitemap.xsl to dist/sitemap.xsl!`);
    }

    const adsSrc = path.join(process.cwd(), 'public', 'ads.txt');
    const adsDest = path.join(distDir, 'ads.txt');
    if (fs.existsSync(adsSrc)) {
      fs.copyFileSync(adsSrc, adsDest);
      console.log(`[Sitemap] Coordinated and copied ads.txt to dist/ads.txt!`);
    }

    const distFeedDir = path.join(distOffresDir, 'feed');
    if (fs.existsSync(distFeedDir)) {
      fs.rmSync(distFeedDir, { recursive: true, force: true });
      console.log(`[Sitemap] Safely purged old static dist/offres/feed redirect folder.`);
    }
  }
} catch (error) {
  console.error("[Sitemap] Error generating sitemap/rss:", error);
}
