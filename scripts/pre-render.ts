import fs from 'fs';
import path from 'path';
import { ALL_DEFAULT_OFFRES } from '../src/lib/dataService';
import { BLOG_ARTICLES } from '../src/lib/blogData';
import { CATEGORIES_SEO_DATA } from '../src/lib/categoryData';
import { Offre } from '../src/types';
import {
  ABOUT_US_HTML,
  CONTACT_PAGE_HTML,
  DISCLAIMER_HTML,
  PRIVACY_POLICY_HTML,
  TERMS_OF_USE_HTML
} from '../src/lib/legalContent';
import {
  SALARY_SIMULATOR_EDITORIAL_HTML,
  CV_CHECKER_EDITORIAL_HTML,
  COVER_LETTER_EDITORIAL_HTML,
  INTERVIEW_SIMULATOR_EDITORIAL_HTML
} from '../src/lib/careerToolsContent';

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

const employmentTypeMap: Record<string, string> = {
  cdi: "FULL_TIME",
  cdd: "CONTRACTOR",
  stage: "INTERN",
  alternance: "OTHER",
  freelance: "OTHER"
};

function cleanOriginalDescription(desc: string) {
  if (!desc) return "";
  return desc.split(/Comment postuler\s*:/i)[0]
             .split(/Postuler à cette offre/i)[0]
             .split(/Candidature en ligne sur/i)[0]
             .split(/Pour postuler/i)[0]
             .trim();
}

function enrichJobDescription(o: Offre) {
  const cleanIntro = cleanOriginalDescription(o.description);

  const sector = o.secteur || "Secteur Professionnel";
  const title = o.titre;
  const company = o.entreprise;
  const city = o.ville;
  const skills = o.competences || [];

  const missionsList = [
    `Piloter la mise en œuvre technique ou opérationnelle des activités quotidiennes relatives à votre rôle en mobilisant votre maîtrise de : ${skills.join(', ') || 'ce domaine'}.`,
    `Assurer une collaboration active avec les équipes transverses et pluridisciplinaires chez ${company} pour garantir le respect des standards de qualité et des jalons fixés d'un commun accord.`,
    `Contribuer au développement, à l'optimisation et à la maintenance continue des solutions opérationnelles et stratégiques adaptées aux problématiques spécifiques du secteur "${sector}".`,
    `Assurer une veille technologique ou sectorielle régulière afin de proposer des innovations pertinentes pour améliorer constamment les processus internes de l'entreprise.`
  ];

  const profileList = [
    `Issu(e) d'une formation supérieure ou justifiant d'un parcours équivalent avec une première expérience réussie pour le poste de "${title}".`,
    `Aisance avérée avec les compétences professionnelles attendues (notamment : ${skills.slice(0, 4).join(', ') || 'les technologies de pointe'}).`,
    `Fort esprit analytique, sens de l'organisation rigoureux et excellente capacité à communiquer de manière fluide, tant à l'écrit qu'à l'oral.`,
    `Capacité démontrée à travailler de manière autonome tout en s'intégrant parfaitement dans l'esprit collaboratif propre à l'équipe de ${company}.`
  ];

  const advantagesList = [
    `Rémunération attractive de ${o.salaire} assortie de perspectives claires d'évolution au sein de ${company}.`,
    `Prise en charge à 60% de la mutuelle santé d'un niveau d'excellence collective supérieur et remboursement à 50% des titres de transport ou indemnité vélo.`,
    `Accès à des cartes tickets restaurant (carte Swile d'une valeur de 9,50 € par jour d'activité).`,
    o.teletravail 
      ? `Modalité de télétravail flexible (jusqu'à 3 jours de travail à distance par semaine) favorisant un équilibre vie pro / vie perso idéal.`
      : `Cadre de travail chaleureux et moderne situé au cœur de ${city}, équipé de toutes les installations favorisant le bien-être au bureau.`,
    `Accès illimité à notre catalogue de formations internes certifiées pour accompagner votre montée en compétences continue.`
  ];

  const processesList = [
    `Dépôt sécurisé et immédiat de votre dossier via notre bouton "Postuler" directement de la plateforme ZoneTalent.`,
    `Premier échange téléphonique ou en visioconférence de 20 minutes avec un conseiller en recrutement pour valider la cohérence du projet et vos attentes.`,
    `Entretien technique approfondi avec votre futur manager chez ${company} pour échanger concrètement sur vos réalisations et compétences en action.`,
    `Entretien de cadrage culturel et de validation RH pour parcourir en détail les aspects contractuels, les avantages et fixer la date de votre intégration.`
  ];

  const jobFaqs = [
    ...(o.faq || []),
    {
      question: `Comment postuler à cette offre d'emploi de ${title} chez ${company} ?`,
      answer: `Pour postuler à ce poste de ${title} à ${city}, cliquez simplement sur le bouton "Postuler" en ligne. Votre candidature avec CV sera directement transmise au responsable de recrutement chez ${company}. Le processus est 100% gratuit et sans inscription obligatoire.`
    },
    {
      question: `Quels sont les prérequis essentiels pour ce poste en ${o.type_contrat} ?`,
      answer: `Le candidat idéal pour cette offre chez ${company} doit maîtriser les compétences clés suivantes : ${(skills.slice(0, 4).join(', ') || 'du domaine')}, justifier d'un bon relationnel d'équipe et d'une rigueur professionnelle reconnue dans le secteur "${sector}".`
    }
  ];

  const fullText = `
${cleanIntro}

MISSIONS DÉTAILLÉES :
Dans le cadre de votre poste de ${title} chez ${company} à ${city}, vous interviendrez sur les missions suivantes :
${missionsList.map(m => `• ${m}`).join('\n')}

PROFIL RECHERCHÉ :
Pour réussir votre intégration et vous épanouir sur ce poste de ${title}, nous recherchons le profil suivant :
${profileList.map(p => `• ${p}`).join('\n')}

AVANTAGES DU POSTE :
En rejoignant ${company}, vous bénéficierez d'un package complet d'avantages :
${advantagesList.map(a => `• ${a}`).join('\n')}

PROCESSUS DE RECRUTEMENT :
Notre processus de recrutement se veut rapide, transparent et bienveillant. Il s'organise en 4 étapes clés :
1. ${processesList[0]}
2. ${processesList[1]}
3. ${processesList[2]}
4. ${processesList[3]}

QUESTIONS FRÉQUENTES SUR CE RECRUTEMENT :
Q: ${jobFaqs[0].question}
R: ${jobFaqs[0].answer}

Q: ${jobFaqs[1].question}
R: ${jobFaqs[1].answer}
  `.trim();

  return {
    intro: cleanIntro,
    missions: missionsList,
    profil: profileList,
    avantages: advantagesList,
    processus: processesList,
    faqs: jobFaqs,
    fullText
  };
}

function renderBreadcrumbsHtml(items: { label: string; url?: string }[]) {
  return `
    <nav aria-label="Fil d'Ariane" class="breadcrumbs-container" style="margin-bottom: 20px; font-size: 13px; color: #64748b;">
      <ol style="display: flex; flex-wrap: wrap; align-items: center; list-style: none; padding: 0; margin: 0; gap: 8px;">
        ${items.map((item, index) => {
          const isLast = index === items.length - 1;
          if (isLast || !item.url) {
            return `<li style="color: #0f172a; font-weight: 600;" aria-current="page">${item.label}</li>`;
          }
          return `
            <li><a href="${item.url}" style="color: #64748b; text-decoration: none;">${item.label}</a></li>
            <li style="color: #cbd5e1;" aria-hidden="true">/</li>
          `;
        }).join('')}
      </ol>
    </nav>
  `;
}

function renderSiteHubDirectoryHtml() {
  return `
  <div class="site-hub-directory" style="margin-top: 50px; padding-top: 30px; border-top: 1px solid #e2e8f0; font-size: 13px; color: #475569;">
    <h3 style="color: #0f172a; font-size: 16px; font-weight: 700; margin-bottom: 16px;">Explorer les Opportunités de Carrière en France sur ZoneTalent</h3>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
      <div>
        <h4 style="font-weight: 600; color: #0f172a; margin-bottom: 8px;">Contrats de Travail</h4>
        <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
          <li><a href="https://zonetalent.net/offres/cdi/" style="color: #ea580c; text-decoration: none;">Offres d'emploi en CDI</a></li>
          <li><a href="https://zonetalent.net/offres/cdd/" style="color: #ea580c; text-decoration: none;">Offres d'emploi en CDD</a></li>
          <li><a href="https://zonetalent.net/offres/alternance/" style="color: #ea580c; text-decoration: none;">Contrats d'Alternance &amp; Apprentissage</a></li>
          <li><a href="https://zonetalent.net/offres/stage/" style="color: #ea580c; text-decoration: none;">Stages d'Études Rémunérés</a></li>
          <li><a href="https://zonetalent.net/offres/freelance/" style="color: #ea580c; text-decoration: none;">Missions Freelance &amp; Indépendants</a></li>
        </ul>
      </div>
      <div>
        <h4 style="font-weight: 600; color: #0f172a; margin-bottom: 8px;">Outils Carrière Gratuits</h4>
        <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
          <li><a href="https://zonetalent.net/verificateur-cv-ats-gratuit/" style="color: #ea580c; text-decoration: none;">Vérificateur de CV ATS Gratuit</a></li>
          <li><a href="https://zonetalent.net/simulateur-salaire/" style="color: #ea580c; text-decoration: none;">Simulateur de Salaire Brut en Net</a></li>
          <li><a href="https://zonetalent.net/generateur-lettre-motivation/" style="color: #ea580c; text-decoration: none;">Générateur de Lettre de Motivation</a></li>
          <li><a href="https://zonetalent.net/simulateur-entretien/" style="color: #ea580c; text-decoration: none;">Simulateur d'Entretien d'Embauche</a></li>
        </ul>
      </div>
      <div>
        <h4 style="font-weight: 600; color: #0f172a; margin-bottom: 8px;">Guides Conseils &amp; Blog</h4>
        <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
          <li><a href="https://zonetalent.net/blog/" style="color: #ea580c; text-decoration: none;">Tous les Articles Conseils Recrutement</a></li>
          <li><a href="https://zonetalent.net/recherche-emploi-france-2026/" style="color: #ea580c; text-decoration: none;">Guide Recherche d'Emploi France 2026</a></li>
          <li><a href="https://zonetalent.net/50-questions-frequentes-entretien-embauche-france-2026/" style="color: #ea580c; text-decoration: none;">50 Questions Entretien d'Embauche</a></li>
          <li><a href="https://zonetalent.net/aborder-negociation-salariale-premier-entretien/" style="color: #ea580c; text-decoration: none;">Négocier son Salaire dès le 1er Entretien</a></li>
        </ul>
      </div>
      <div>
        <h4 style="font-weight: 600; color: #0f172a; margin-bottom: 8px;">Informations Légales &amp; Contact</h4>
        <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
          <li><a href="https://zonetalent.net/a-propos/" style="color: #ea580c; text-decoration: none;">Qui Sommes-Nous ?</a></li>
          <li><a href="https://zonetalent.net/contact/" style="color: #ea580c; text-decoration: none;">Nous Contacter</a></li>
          <li><a href="https://zonetalent.net/mentions-legales/" style="color: #ea580c; text-decoration: none;">Mentions Légales</a></li>
          <li><a href="https://zonetalent.net/politique-de-confidentialite/" style="color: #ea580c; text-decoration: none;">Protection des Données (RGPD)</a></li>
          <li><a href="https://zonetalent.net/cgu/" style="color: #ea580c; text-decoration: none;">Conditions Générales d'Utilisation</a></li>
        </ul>
      </div>
    </div>
  </div>
  `;
}

try {
  const distPath = path.join(process.cwd(), 'dist');
  const indexHtmlPath = path.join(distPath, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    console.error("[Pre-render] Error: 'dist/index.html' not found. Compile the app first.");
    process.exit(1);
  }

  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  // Helper to determine page ad attributes based on targetSubdir
  const getAdAttributesForPath = (targetSubdir: string) => {
    // Group A (Lecture): root, offres, offres/*, blog, blog/*, offre/*, individual offer and article slugs -> Interstitiels autorisés
    const isOfferOrBlogSlug = ALL_DEFAULT_OFFRES.some(o => getOfferSlug(o) === targetSubdir) || BLOG_ARTICLES.some(a => a.slug === targetSubdir);
    if (
      targetSubdir === '' ||
      targetSubdir.startsWith('offre/') ||
      targetSubdir === 'offres' ||
      targetSubdir.startsWith('offres/') ||
      targetSubdir === 'blog' ||
      targetSubdir.startsWith('blog/') ||
      isOfferOrBlogSlug
    ) {
      const isDetail = isOfferOrBlogSlug || targetSubdir.startsWith('offre/') || targetSubdir.startsWith('blog/');
      return {
        adDensity: isDetail ? 'high' : 'normal',
        pageGroup: 'group-a',
        adhesion: 'true',
        interstitial: 'enabled'
      };
    }
    // Group B (Outils & Confirmation): verificateur-cv-ats*, simulateur-salaire*, generateur-lettre-motivation*, simulateur-entretien*, confirmation-candidature
    if (targetSubdir === 'confirmation-candidature') {
      return {
        adDensity: 'high',
        pageGroup: 'group-a',
        adhesion: 'true',
        interstitial: 'enabled'
      };
    }
    if (
      targetSubdir.startsWith('verificateur-cv-ats') ||
      targetSubdir.startsWith('simulateur-salaire') ||
      targetSubdir.startsWith('generateur-lettre-motivation') ||
      targetSubdir.startsWith('simulateur-entretien')
    ) {
      return {
        adDensity: 'low',
        pageGroup: 'group-b',
        adhesion: 'false',
        interstitial: 'disabled'
      };
    }
    // Group C (Pages utilitaires / légales / publier): publier, contact, a-propos, mentions-legales, confidentialite, cgu, etc. -> Interstitiels désactivés
    return {
      adDensity: 'none',
      pageGroup: 'group-c',
      adhesion: 'false',
      interstitial: 'disabled'
    };
  };

  // Track used offer titles to guarantee 0 duplicate title tags across the entire site
  const usedOfferTitles = new Set<string>();

  // Helpers to format titles to strictly 60 characters or less (Google SERP maximum limit)
  const formatOfferTitle = (titre: string, entreprise: string, ville: string, typeContrat?: string): string => {
    const brand = " | ZoneTalent"; // 13 chars
    const maxTitleLen = 60 - brand.length; // 47 chars

    let t = (titre || "").trim().replace(/^Offre d'emploi\s*:\s*/i, '');
    let contractPrefix = '';
    const prefixMatch = t.match(/^(Alternance|Stage PFE|Stage PFA|Stage|CDI|CDD|Freelance)\s*[-—:\/]\s*/i);
    let role = t;
    if (prefixMatch) {
      contractPrefix = prefixMatch[1].charAt(0).toUpperCase() + prefixMatch[1].slice(1).toLowerCase();
      role = t.substring(prefixMatch[0].length).trim();
    }
    role = role.replace(/\s*[-—]\s*\d+\s*(mois|ans)$/i, '');
    role = role.replace(/\s*[-—]\s*(CDI|CDD|Stage|Alternance)$/i, '');
    role = role.replace(/\s*[-—]\s*\d{1,2}\s+[A-Za-zÀ-ÿ]+\s+\d{4}$/i, '');
    role = role.replace(/\s*[-—]\s*Hôpital\s+[A-Za-zÀ-ÿ\s\-]+$/i, '');

    const cleanEnt = (entreprise || '').split(' — ')[0].split(' - ')[0].split('/')[0].trim();
    const cleanVille = (ville || '').split('(')[0].trim();
    let cleanDept = '';
    if (ville && ville.includes('(')) {
      cleanDept = ville.split('(')[1].replace(')', '').trim();
    }
    let contractTag = contractPrefix || (typeContrat || '').trim();
    if (contractTag.toLowerCase().includes('stage')) contractTag = 'Stage';

    const candidates: string[] = [];

    // Prioritize high-CTR, descriptive variants
    if (contractTag && cleanEnt && !role.toLowerCase().includes(cleanEnt.toLowerCase())) {
      candidates.push(`${role} (${contractTag}) — ${cleanEnt}`);
      candidates.push(`${contractTag} ${role} — ${cleanEnt}`);
    }
    if (cleanEnt && !role.toLowerCase().includes(cleanEnt.toLowerCase())) {
      candidates.push(`${role} — ${cleanEnt}`);
    }
    if (contractTag && cleanVille) {
      candidates.push(`${role} (${contractTag}) à ${cleanVille}`);
    }
    if (cleanVille) {
      candidates.push(`${role} à ${cleanVille}`);
    }
    if (contractTag) {
      candidates.push(`${role} (${contractTag})`);
    }
    candidates.push(role);

    let chosenTitle: string | null = null;
    for (const cand of candidates) {
      if (cand.length <= maxTitleLen) {
        const full = `${cand}${brand}`;
        if (!usedOfferTitles.has(full)) {
          chosenTitle = full;
          break;
        }
      }
    }

    if (!chosenTitle) {
      const sub = role.substring(0, maxTitleLen - 3).trim();
      const lastSpace = sub.lastIndexOf(' ');
      const base = (lastSpace > 20 ? sub.substring(0, lastSpace) : sub) + '...';
      let full = `${base}${brand}`;

      if (usedOfferTitles.has(full)) {
        const loc = cleanDept || cleanVille;
        if (loc && loc.length <= 10) {
          const avail = maxTitleLen - loc.length - 4;
          const sub2 = role.substring(0, avail).trim();
          const lastSpace2 = sub2.lastIndexOf(' ');
          const base2 = (lastSpace2 > 15 ? sub2.substring(0, lastSpace2) : sub2);
          full = `${base2} (${loc})${brand}`;
        }
      }

      let counter = 2;
      while (usedOfferTitles.has(full)) {
        const suffix = ` #${counter}`;
        const avail = maxTitleLen - suffix.length;
        const subN = role.substring(0, avail).trim();
        full = `${subN}${suffix}${brand}`;
        counter++;
      }
      chosenTitle = full;
    }

    usedOfferTitles.add(chosenTitle);
    return chosenTitle;
  };

  const formatBlogTitle = (title: string): string => {
    const brand = " | ZoneTalent"; // 13 chars
    const maxLen = 60 - brand.length; // 47 chars

    let clean = (title || "").trim();
    clean = clean.replace(/ \| Blog Conseils ZoneTalent$/i, '');
    clean = clean.replace(/ \| ZoneTalent$/i, '');

    if (clean.length <= maxLen) {
      return `${clean}${brand}`;
    }

    if (clean.length <= 60) {
      return clean;
    }

    const sub = clean.substring(0, 57).trim();
    const lastSpace = sub.lastIndexOf(' ');
    const safe = (lastSpace > 30 ? sub.substring(0, lastSpace) : sub) + '...';
    return safe;
  };

  // Track used redirect titles to guarantee 0 duplicate titles across redirect pages
  const usedRedirectTitles = new Set<string>();

  // Helper to create 301 canonical redirects for legacy alias routes (preventing orphan pages or duplicate hreflang)
  const createRedirectPage = (fromSlug: string, toSlug: string) => {
    const outputDir = path.join(distPath, fromSlug);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    const targetUrl = `https://zonetalent.net/${toSlug}/`;
    const cleanTargetName = toSlug.replace(/-/g, ' ');

    const brand = " | ZoneTalent";
    const maxLen = 60 - brand.length; // 47 chars
    const prefix = "Redir : "; // 8 chars
    const avail = maxLen - prefix.length; // 39 chars

    let sub = cleanTargetName.substring(0, avail).trim();
    let redirectTitle = `${prefix}${sub}${brand}`;

    let counter = 2;
    while (usedRedirectTitles.has(redirectTitle)) {
      const suffix = ` #${counter}`;
      const availWithSuffix = avail - suffix.length;
      const subWithSuffix = cleanTargetName.substring(0, availWithSuffix).trim();
      redirectTitle = `${prefix}${subWithSuffix}${suffix}${brand}`;
      counter++;
    }
    usedRedirectTitles.add(redirectTitle);

    const cleanFromSlug = fromSlug.replace(/[-/]/g, ' ').trim();
    let redirectDesc = `Redirection automatique de la page ${cleanFromSlug} vers ${cleanTargetName} sur ZoneTalent.`;
    if (redirectDesc.length > 160) {
      redirectDesc = redirectDesc.substring(0, 157).trim() + "...";
    }

    const html = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>${redirectTitle}</title>
  <meta name="description" content="${redirectDesc}" />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="${targetUrl}">
  <meta http-equiv="refresh" content="0; url=${targetUrl}">
  <script>window.location.replace("${targetUrl}");</script>
</head>
<body>
  <p>Redirection vers <a href="${targetUrl}">${targetUrl}</a>...</p>
</body>
</html>`;
    fs.writeFileSync(path.join(outputDir, 'index.html'), html, 'utf8');
  };

  // Function to create a pre-rendered static page
  const createPreRenderedPage = (targetSubdir: string, title: string, desc: string, innerHtml: string, schemaJson: any = null) => {
    const outputDir = path.join(distPath, targetSubdir);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    let modifiedHtml = indexHtml;

    // Determine ad attributes
    const adAttrs = getAdAttributesForPath(targetSubdir);

    // Inject data- attributes into <body>
    modifiedHtml = modifiedHtml.replace(
      /<body([^>]*)>/,
      `<body$1 data-ad-density="${adAttrs.adDensity}" data-page-group="${adAttrs.pageGroup}" data-adhesion="${adAttrs.adhesion}" data-interstitial="${adAttrs.interstitial}">`
    );

    // If interstitial is disabled on this route, inject mediavine-interstitial meta tag into head
    if (adAttrs.interstitial === 'disabled') {
      const interstitialMeta = `  <meta name="mediavine-interstitial" content="disabled" />\n`;
      modifiedHtml = modifiedHtml.replace('</head>', `${interstitialMeta}</head>`);
    }

    // Clean quotes to avoid attribute escaping issues while preserving length
    let finalTitle = title.trim().replace(/"([^"]*)"/g, '«$1»').replace(/"/g, "'");
    if (finalTitle.length > 60) {
      finalTitle = finalTitle.substring(0, 57).trim() + "...";
    }
    modifiedHtml = modifiedHtml.replace(/<title>[^<]*<\/title>/, `<title>${finalTitle}</title>`);

    // 2. Inject Canonical and Self-referencing Hreflang Links
    let cleanSubdir = targetSubdir.replace(/\/index\.html$/, '').replace(/^\/+/, '');
    let cleanUrl = cleanSubdir ? `https://zonetalent.net/${cleanSubdir}/` : 'https://zonetalent.net/';

    const canonicalTag = `<link rel="canonical" href="${cleanUrl}" />`;
    if (modifiedHtml.includes('rel="canonical"')) {
      modifiedHtml = modifiedHtml.replace(/<link[^>]*rel="canonical"[^>]*>/, canonicalTag);
    } else {
      modifiedHtml = modifiedHtml.replace('</head>', `  ${canonicalTag}\n</head>`);
    }

    // Clean all hreflang tags to prevent single-language canonical / hreflang conflicts
    modifiedHtml = modifiedHtml.replace(/<link[^>]*hreflang=[^>]*>\s*/g, '');

    // 3. Modify Meta Description
    let cleanDesc = desc.trim().replace(/"([^"]*)"/g, '«$1»').replace(/"/g, "'");
    if (cleanDesc.length < 35) {
      cleanDesc = `${cleanDesc} | Retrouvez toutes les opportunités d'emploi et ressources professionnelles sur ZoneTalent.`.trim();
    }
    if (cleanDesc.length > 160) {
      cleanDesc = cleanDesc.substring(0, 157).trim() + "...";
    }
    const descMeta = `<meta name="description" content="${cleanDesc}" />`;
    if (modifiedHtml.includes('name="description"')) {
      modifiedHtml = modifiedHtml.replace(/<meta[^>]*name="description"[^>]*>/, descMeta);
    } else {
      modifiedHtml = modifiedHtml.replace('</head>', `  ${descMeta}\n</head>`);
    }

    // 4. Modify social OpenGraph tags
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*property="og:title"[^>]*>/g, `<meta property="og:title" content="${finalTitle}" />`);
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*property="og:description"[^>]*>/g, `<meta property="og:description" content="${cleanDesc}" />`);
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*property="og:url"[^>]*>/g, `<meta property="og:url" content="${cleanUrl}" />`);
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*property="og:image"[^>]*>/g, `<meta property="og:image" content="https://zonetalent.net/images/og-image.jpg" />\n  <meta property="og:image:width" content="1200" />\n  <meta property="og:image:height" content="630" />\n  <meta property="og:image:alt" content="ZoneTalent - Offres d'emploi en France" />`);

    modifiedHtml = modifiedHtml.replace(/<meta[^>]*name="twitter:title"[^>]*>/g, `<meta name="twitter:title" content="${finalTitle}" />`);
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*name="twitter:description"[^>]*>/g, `<meta name="twitter:description" content="${cleanDesc}" />`);
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*name="twitter:url"[^>]*>/g, `<meta name="twitter:url" content="${cleanUrl}" />`);
    modifiedHtml = modifiedHtml.replace(/<meta[^>]*name="twitter:image"[^>]*>/g, `<meta name="twitter:image" content="https://zonetalent.net/images/og-image.jpg" />\n  <meta name="twitter:image:alt" content="ZoneTalent - Offres d'emploi en France" />`);

    // 5. Inject LD+JSON Schemas (supports single schema or array of schemas)
    if (schemaJson) {
      const schemas = Array.isArray(schemaJson) ? schemaJson : [schemaJson];
      const schemaScripts = schemas
        .map((s) => `\n    <script type="application/ld+json">\n    ${JSON.stringify(s, null, 2)}\n    </script>\n`)
        .join('');
      modifiedHtml = modifiedHtml.replace('</head>', `${schemaScripts}</head>`);
    }

    // 6. Inject inner html static layout into <div id="root">
    const rootPlaceholder = '<div id="root"></div>';
    const blacklistBanner = adAttrs.interstitial === 'disabled'
      ? `\n      <!-- Page outil interactif / formulaire — Mediavine Interstitial désactivé via balise Blacklist pour ne pas interrompre l'usage -->\n      <div class="mediavine-ad-exclude mv-ad-exclude no-ads mv-no-ads no-ad-zone" data-mv-blacklist="true" data-mv-interstitial="disabled" aria-hidden="true" style="display:none;"></div>`
      : '';
    const preRenderedRoot = `<div id="root" data-ad-density="${adAttrs.adDensity}" data-page-group="${adAttrs.pageGroup}" data-adhesion="${adAttrs.adhesion}" data-interstitial="${adAttrs.interstitial}">${blacklistBanner}${innerHtml}</div>`;
    modifiedHtml = modifiedHtml.replace(rootPlaceholder, preRenderedRoot);

    fs.writeFileSync(path.join(outputDir, 'index.html'), modifiedHtml, 'utf8');
  };

  // --- Process 1: Pre-render individual job offers ---
  ALL_DEFAULT_OFFRES.forEach((offre) => {
    const enriched = enrichJobDescription(offre);
    const itemLowerContract = (offre.type_contrat || 'cdi').toLowerCase();
    const title = (offre.seo_title && offre.seo_title.length <= 60 && !usedOfferTitles.has(offre.seo_title))
      ? (usedOfferTitles.add(offre.seo_title), offre.seo_title)
      : formatOfferTitle(offre.titre, offre.entreprise, offre.ville, offre.type_contrat);
    const desc = (offre.seo_meta && offre.seo_meta.trim().length >= 35)
      ? offre.seo_meta.trim()
      : `${offre.titre} chez ${offre.entreprise} à ${offre.ville}. ${enriched.intro.substring(0, 120)}... Postulez en ligne sur ZoneTalent.net.`;

    const breadcrumbs = [
      { label: "Accueil", url: "https://zonetalent.net/" },
      { label: "Offres d'emploi", url: "https://zonetalent.net/offres/" },
      { label: `Offres ${offre.type_contrat}`, url: `https://zonetalent.net/offres/${itemLowerContract}/` },
      { label: offre.titre }
    ];

    const innerHtml = `
      <div id="detail-view-container" style="font-family: sans-serif; max-width: 850px; margin: 40px auto; padding: 20px; line-height: 1.6;">
        ${renderBreadcrumbsHtml(breadcrumbs)}
        
        <header style="border-bottom: 2px solid #f97316; padding-bottom: 20px; margin-bottom: 20px;">
          <h1 style="color: #0f172a; font-size: 28px; margin: 0 0 10px 0;">${offre.titre}</h1>
          <p style="color: #475569; font-size: 18px; margin: 0 0 5px 0; font-weight: bold;">${offre.entreprise} — ${offre.ville}</p>
          <p style="color: #f97316; font-size: 16px; margin: 0; font-weight: bold;">Contrat : ${offre.type_contrat} | Rémunération : ${offre.salaire}</p>
        </header>

        <div class="grid">
          <article id="offer-detail-article" class="entry-content main-content">
            <section style="margin-bottom: 30px;">
              <h2 style="color: #0f172a; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Contexte &amp; Présentation du Poste</h2>
              <p style="color: #334155;">${enriched.intro}</p>
            </section>
            
            <section style="margin-bottom: 30px;">
              <h2 style="color: #0f172a; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Missions détaillées</h2>
              <p style="color: #475569; font-size: 14px;">En tant que ${offre.titre} chez ${offre.entreprise}, vous interviendrez sur les missions clés suivantes :</p>
              <ul style="color: #334155; padding-left: 20px; line-height: 1.8;">
                ${enriched.missions.map(m => `<li>${m}</li>`).join('')}
              </ul>
            </section>

            <section style="margin-bottom: 30px;">
              <h2 style="color: #0f172a; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Profil recherché &amp; Compétences requises</h2>
              <p style="color: #475569; font-size: 14px;">Pour réussir à ce poste de recrutement, le profil recherché doit justifier des prérequis suivants :</p>
              <ul style="color: #334155; padding-left: 20px; line-height: 1.8;">
                ${enriched.profil.map(p => `<li>${p}</li>`).join('')}
              </ul>
              <div style="margin-top: 15px; padding: 12px; background: #f8fafc; border-radius: 8px;">
                <strong style="font-size: 13px; color: #334155;">Index des mots-clés et technologies associées :</strong><br>
                <span style="font-size: 12px; color: #475569;">${(offre.competences || []).join(', ')}</span>
              </div>
            </section>

            <section style="margin-bottom: 30px;">
              <h2 style="color: #0f172a; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Avantages sociaux du poste</h2>
              <p style="color: #475569; font-size: 14px;">Voici les conditions de travail et la liste des avantages octroyés :</p>
              <ul style="color: #334155; padding-left: 20px; line-height: 1.8;">
                ${enriched.avantages.map(a => `<li>${a}</li>`).join('')}
              </ul>
            </section>

            <section style="margin-bottom: 30px;">
              <h2 style="color: #0f172a; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Processus de recrutement transparent</h2>
              <div style="color: #334155; padding-left: 10px; line-height: 1.8;">
                ${enriched.processus.map((p, i) => `<p><strong>Étape ${i+1} :</strong> ${p}</p>`).join('')}
              </div>
            </section>

            <section style="margin-bottom: 30px;">
              <h2 style="color: #0f172a; font-size: 20px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">Questions fréquentes sur ce recrutement</h2>
              ${enriched.faqs.map(f => `
                <div style="margin-bottom: 15px; background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #f1f5f9;">
                  <h3 style="color: #0f172a; font-size: 15px; margin: 0 0 6px 0;">${f.question}</h3>
                  <p style="color: #475569; font-size: 14px; margin: 0;">${f.answer}</p>
                </div>
              `).join('')}
            </section>

            <section style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; margin-top: 40px;" class="no-ads mv-no-ads no-ad-zone" data-mv-no-ads="true">
              <h3 style="margin-top: 0; color: #0f172a;">Postuler à cette offre d'emploi</h3>
              <p>Pour déposer votre candidature en ligne sécurisée ou postuler directement :</p>
              <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 15px;">
                ${offre.source_url ? `
                  <a href="${offre.source_url}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">Postuler via ${offre.source_name || "le recruteur"} &rarr;</a>
                ` : ''}
                <a href="https://zonetalent.net/${getOfferSlug(offre)}/" style="display: inline-block; background: #f97316; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">Postuler sur ZoneTalent.net &rarr;</a>
              </div>
            </section>
          </article>

          <aside id="offer-detail-aside" class="sidebar-content" style="margin-top: 30px; padding: 20px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
            <h3 style="margin-top: 0; color: #0f172a; font-size: 16px;">À propos de ZoneTalent</h3>
            <p style="font-size: 13px; color: #64748b; margin-bottom: 15px;">ZoneTalent est le portail d'offres d'emploi de référence en France pour postuler en direct aux opportunités d'avenir.</p>
            <h4 style="margin: 0 0 10px 0; font-size: 14px; color: #0f172a;">Outils carrière recommandés :</h4>
            <ul style="font-size: 13px; padding-left: 20px; margin: 0; line-height: 1.8;">
              <li><a href="https://zonetalent.net/verificateur-cv-ats-gratuit/" style="color: #f97316; text-decoration: none;">Testeur de CV ATS Gratuit</a></li>
              <li><a href="https://zonetalent.net/simulateur-salaire/" style="color: #f97316; text-decoration: none;">Simulateur de Salaire Brut en Net</a></li>
              <li><a href="https://zonetalent.net/generateur-lettre-motivation/" style="color: #f97316; text-decoration: none;">Générateur de Lettre de Motivation</a></li>
            </ul>
          </aside>
        </div>

        <footer id="main-footer" style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
          <p>© 2026 ZoneTalent.net - Tous droits réservés.</p>
        </footer>
      </div>
    `;

    // Extrapolate numeric base salary mapping
    const parsedSalary = (() => {
      if (!offre.salaire) return null;
      const numbers = offre.salaire.replace(/\s/g, '').match(/\d+/g);
      if (!numbers || numbers.length === 0) return null;
      const val = parseInt(numbers[0], 10);
      const isMonth = offre.salaire.toLowerCase().includes("mois") || val < 10000;
      return {
        value: val,
        unitText: isMonth ? "MONTH" : "YEAR"
      };
    })();

    const jobPostingSchema = {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      "title": offre.titre,
      "description": enriched.fullText,
      "identifier": {
        "@type": "PropertyValue",
        "name": "ZoneTalent",
        "value": `ZT-${offre.id}`
      },
      "datePosted": offre.date_publication,
      "validThrough": offre.date_limite,
      "employmentType": employmentTypeMap[itemLowerContract] || "FULL_TIME",
      "hiringOrganization": {
        "@type": "Organization",
        "name": offre.entreprise,
        "logo": "https://zonetalent.net/images/logo-zonetalent.png",
        "sameAs": "https://zonetalent.net"
      },
      "jobLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": offre.ville,
          "addressCountry": "FR"
        }
      },
      "baseSalary": parsedSalary ? {
        "@type": "MonetaryAmount",
        "currency": "EUR",
        "value": {
          "@type": "QuantitativeValue",
          "value": parsedSalary.value,
          "unitText": parsedSalary.unitText
         }
      } : {
        "@type": "MonetaryAmount",
        "currency": "EUR",
        "value": {
          "@type": "QuantitativeValue",
          "unitText": "YEAR"
        }
      }
    };

    const breadcrumbsSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
        { "@type": "ListItem", "position": 2, "name": "Offres d'emploi", "item": "https://zonetalent.net/offres/" },
        { "@type": "ListItem", "position": 3, "name": `Offres ${offre.type_contrat}`, "item": `https://zonetalent.net/offres/${itemLowerContract}/` },
        { "@type": "ListItem", "position": 4, "name": offre.titre, "item": `https://zonetalent.net/${getOfferSlug(offre)}/` }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": enriched.faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    };

    createPreRenderedPage(`${getOfferSlug(offre)}`, title, desc, innerHtml, [jobPostingSchema, breadcrumbsSchema, faqSchema]);
    createRedirectPage(`offre/${getOfferSlug(offre)}`, `${getOfferSlug(offre)}`);
  });
  console.log(`[Pre-render] Statically pre-rendered ${ALL_DEFAULT_OFFRES.length} individual job pages with breadcrumbs and Schema!`);

  // --- Process 1.5: Pre-render Category Pages (/offres/cdi, /offres/cdd, /offres/stage, /offres/alternance) ---
  const categoryKeys = Object.keys(CATEGORIES_SEO_DATA) as (keyof typeof CATEGORIES_SEO_DATA)[];
  
  categoryKeys.forEach((catKey) => {
    const cat = CATEGORIES_SEO_DATA[catKey];
    const matchingOffres = ALL_DEFAULT_OFFRES.filter(o => (o.type_contrat || '').toLowerCase() === cat.contractName.toLowerCase());

    const breadcrumbs = [
      { label: "Accueil", url: "https://zonetalent.net/" },
      { label: "Offres d'emploi", url: "https://zonetalent.net/offres/" },
      { label: `Offres ${cat.contractName}` }
    ];

    const breadcrumbsSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
        { "@type": "ListItem", "position": 2, "name": "Offres d'emploi", "item": "https://zonetalent.net/offres/" },
        { "@type": "ListItem", "position": 3, "name": `Offres ${cat.contractName}`, "item": `https://zonetalent.net/offres/${cat.slug}/` }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": cat.faq.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    };

    const innerHtml = `
      <div class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 20px; line-height: 1.6;">
        ${renderBreadcrumbsHtml(breadcrumbs)}

        <header style="border-bottom: 2px solid #f97316; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="color: #0f172a; font-size: 30px; margin: 0 0 15px 0;">${cat.h1}</h1>
          <p style="color: #334155; font-size: 16px; margin: 0;">${cat.intro}</p>
          
          <!-- Category Quick Switcher -->
          <div style="display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap;">
            <a href="https://zonetalent.net/offres/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: #f1f5f9; color: #475569;">Toutes les offres</a>
            <a href="https://zonetalent.net/offres/cdi/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: ${cat.slug === 'cdi' ? '#f97316' : '#f1f5f9'}; color: ${cat.slug === 'cdi' ? 'white' : '#475569'};">Offres CDI</a>
            <a href="https://zonetalent.net/offres/cdd/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: ${cat.slug === 'cdd' ? '#f97316' : '#f1f5f9'}; color: ${cat.slug === 'cdd' ? 'white' : '#475569'};">Offres CDD</a>
            <a href="https://zonetalent.net/offres/stage/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: ${cat.slug === 'stage' ? '#f97316' : '#f1f5f9'}; color: ${cat.slug === 'stage' ? 'white' : '#475569'};">Offres Stage</a>
            <a href="https://zonetalent.net/offres/alternance/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: ${cat.slug === 'alternance' ? '#f97316' : '#f1f5f9'}; color: ${cat.slug === 'alternance' ? 'white' : '#475569'};">Offres Alternance</a>
          </div>
        </header>

        <!-- Matching Offers Section -->
        <section style="margin-bottom: 40px;">
          <h2 style="color: #0f172a; font-size: 22px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 20px;">
            Opportunités d'emploi en ${cat.contractName} (${matchingOffres.length} annonces disponibles)
          </h2>
          <ul style="padding: 0; list-style: none;">
            ${matchingOffres.map(o => `
              <li style="border: 1px solid #e2e8f0; padding: 20px; margin-bottom: 15px; border-radius: 12px; background: #ffffff;">
                <h3 style="margin: 0 0 10px 0; font-size: 18px;">
                  <a href="https://zonetalent.net/${getOfferSlug(o)}/" style="color: #ea580c; text-decoration: none; font-weight: 600;">${o.titre}</a>
                </h3>
                <p style="margin: 0 0 10px 0; font-size: 14px; color: #475569;">
                  <strong>${o.entreprise}</strong> — ${o.ville} | Contrat : ${o.type_contrat} | Rémunération : ${o.salaire}
                </p>
                <p style="margin: 0 0 12px 0; font-size: 13px; color: #64748b;">
                  ${cleanOriginalDescription(o.description).substring(0, 150)}...
                </p>
                <a href="https://zonetalent.net/${getOfferSlug(o)}/" style="display: inline-block; font-size: 13px; color: #ea580c; font-weight: bold; text-decoration: none;">
                  Voir les détails et postuler &rarr;
                </a>
              </li>
            `).join('')}
          </ul>
        </section>

        <!-- SEO Editorial Guide Section -->
        <section style="margin-bottom: 40px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 25px; border-radius: 12px;">
          <h2 style="color: #0f172a; font-size: 22px; margin-top: 0; margin-bottom: 15px;">${cat.guideTitle}</h2>
          ${cat.guideSections.map(s => `
            <div style="margin-bottom: 20px;">
              <h3 style="color: #0f172a; font-size: 17px; margin-bottom: 8px;">${s.title}</h3>
              <p style="color: #334155; font-size: 15px; margin: 0;">${s.content}</p>
            </div>
          `).join('')}
        </section>

        <!-- FAQ Section -->
        <section style="margin-bottom: 40px;">
          <h2 style="color: #0f172a; font-size: 22px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 20px;">
            Foire Aux Questions sur le contrat ${cat.contractName}
          </h2>
          ${cat.faq.map(f => `
            <div style="margin-bottom: 20px; background: #ffffff; border: 1px solid #e2e8f0; padding: 18px; border-radius: 10px;">
              <h3 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0;">${f.question}</h3>
              <p style="color: #475569; font-size: 14px; margin: 0;">${f.answer}</p>
            </div>
          `).join('')}
        </section>

        <!-- Related Career Tools Callout -->
        <section style="background: #fff7ed; border: 1px solid #ffedd5; padding: 25px; border-radius: 12px; margin-bottom: 40px;">
          <h3 style="color: #ea580c; font-size: 18px; margin-top: 0; margin-bottom: 10px;">Optimisez vos chances de recrutement en ${cat.contractName}</h3>
          <p style="color: #475569; font-size: 14px; margin-bottom: 15px;">Profitez de nos outils gratuits pour préparer votre candidature :</p>
          <div style="display: flex; gap: 15px; flex-wrap: wrap;">
            <a href="https://zonetalent.net/verificateur-cv-ats-gratuit/" style="background: white; border: 1px solid #fed7aa; color: #ea580c; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: bold;">Testeur de CV ATS</a>
            <a href="https://zonetalent.net/simulateur-salaire/" style="background: white; border: 1px solid #fed7aa; color: #ea580c; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: bold;">Calcul Salaire Brut / Net</a>
            <a href="https://zonetalent.net/generateur-lettre-motivation/" style="background: white; border: 1px solid #fed7aa; color: #ea580c; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: bold;">Lettre de Motivation</a>
          </div>
        </section>

        <footer style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center;">
          <p>© 2026 ZoneTalent.net - Portail d'emploi et de recrutement en France.</p>
        </footer>
      </div>
    `;

    createPreRenderedPage(`offres/${cat.slug}`, cat.metaTitle, cat.metaDescription, innerHtml, [breadcrumbsSchema, faqSchema]);
  });
  console.log(`[Pre-render] Statically pre-rendered 4 category pages (/offres/cdi, cdd, stage, alternance) with full guides and FAQs!`);

  // --- Process 2: Pre-render /offres general page ---
  const offresTitle = "Offres d'emploi & Recrutement en France | ZoneTalent";
  const offresDesc = "Consultez toutes les opportunités de carrière en France : CDI, CDD, Alternance et Stages. Candidature directe, gratuite et sécurisée sur ZoneTalent.";
  const offresBreadcrumbs = [
    { label: "Accueil", url: "https://zonetalent.net/" },
    { label: "Offres d'emploi" }
  ];
  const offresBreadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
      { "@type": "ListItem", "position": 2, "name": "Offres d'emploi", "item": "https://zonetalent.net/offres/" }
    ]
  };

  const offresInnerHtml = `
    <div class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 20px; line-height: 1.6;">
      ${renderBreadcrumbsHtml(offresBreadcrumbs)}

      <header style="border-bottom: 2px solid #f97316; padding-bottom: 20px; margin-bottom: 30px;">
        <h1 style="color: #0f172a; font-size: 30px; margin: 0 0 10px 0;">Offres d’emploi &amp; Recrutement en France</h1>
        <p style="color: #475569; font-size: 16px; margin: 0;">Retrouvez toutes les opportunités d'emploi, stages et alternances disponibles actuellement.</p>
        
        <div style="display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap;">
          <a href="https://zonetalent.net/offres/cdi/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: #fff7ed; color: #ea580c; border: 1px solid #fed7aa;">Offres CDI &rarr;</a>
          <a href="https://zonetalent.net/offres/cdd/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: #fff7ed; color: #ea580c; border: 1px solid #fed7aa;">Offres CDD &rarr;</a>
          <a href="https://zonetalent.net/offres/stage/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: #fff7ed; color: #ea580c; border: 1px solid #fed7aa;">Offres Stage &rarr;</a>
          <a href="https://zonetalent.net/offres/alternance/" style="padding: 6px 14px; border-radius: 9999px; font-size: 13px; text-decoration: none; font-weight: bold; background: #fff7ed; color: #ea580c; border: 1px solid #fed7aa;">Offres Alternance &rarr;</a>
        </div>
      </header>

      <ul style="padding: 0; list-style: none; margin-top: 30px;">
        ${[...ALL_DEFAULT_OFFRES].sort((a, b) => b.date_publication.localeCompare(a.date_publication)).map(o => `
          <li style="border: 1px solid #e2e8f0; padding: 20px; margin-bottom: 15px; border-radius: 12px; background: #ffffff;">
            <h2 style="margin: 0 0 10px 0; font-size: 20px;">
              <a href="https://zonetalent.net/${getOfferSlug(o)}/" style="color: #f97316; text-decoration: none;">${o.titre}</a>
            </h2>
            <p style="margin: 0 0 10px 0; font-size: 14px; color: #475569;"><strong>${o.entreprise}</strong> — ${o.ville}</p>
            <span style="display: inline-block; background: #f1f5f9; padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: bold; color: #475569; margin-right: 15px;">${o.type_contrat}</span>
            <span style="font-size: 13px; color: #ef4444; font-weight: bold;">💰 ${o.salaire}</span>
          </li>
        `).join('')}
      </ul>

      <section style="margin-top: 40px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 25px; border-radius: 12px;">
        <h2 style="color: #0f172a; font-size: 20px; margin-top: 0;">Comment trouver votre futur emploi avec ZoneTalent ?</h2>
        <p style="color: #334155; font-size: 14px;">ZoneTalent référence les meilleures annonces d'emploi en France. Utilisez nos filtres par type de contrat, localisation et compétences pour cibler le poste correspondant précisément à vos ambitions professionnelles. Chaque annonce est vérifiée et permet de postuler directement auprès des recruteurs.</p>
      </section>
    </div>
  `;
  createPreRenderedPage('offres', offresTitle, offresDesc, offresInnerHtml, offresBreadcrumbsSchema);

  // --- Process 3: Pre-render /publier page ---
  const publierTitle = "Publier une Offre d'Emploi | ZoneTalent";
  const publierDesc = "Diffusez gratuitement vos offres d’emploi ou de stage à destination des meilleurs profils et jeunes diplômés du recrutement en France.";
  const publierBreadcrumbs = [
    { label: "Accueil", url: "https://zonetalent.net/" },
    { label: "Publier une offre" }
  ];
  const publierBreadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
      { "@type": "ListItem", "position": 2, "name": "Publier une offre", "item": "https://zonetalent.net/publier/" }
    ]
  };
  const publierInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; line-height: 1.6;">
      ${renderBreadcrumbsHtml(publierBreadcrumbs)}
      <h1 style="color: #0f172a; margin-bottom: 20px;">Publier une Annonce de Recrutement Gratuite</h1>
      <p style="color: #475569; font-size: 16px;">Diffusez gratuitement vos offres d’emploi ou de stage à destination des meilleurs profils et jeunes diplômés de France.</p>
      
      <h2 style="color: #ea580c; font-size: 20px; margin-top: 30px;">Pourquoi choisir la plateforme ZoneTalent.net ?</h2>
      <p>Publier vos postes vacants sur ZoneTalent vous garantit une visibilité accrue auprès d'une communauté active de professionnels, d'alternants et de stagiaires qualifiés. Notre moteur de recherche indexe efficacement vos besoins de recrutement régionaux en CDI, CDD, Alternance et Stages pratiques à travers toute la France.</p>
      
      <h2 style="color: #ea580c; font-size: 20px; margin-top: 30px;">Guide de publication de votre offre d’emploi en 4 étapes :</h2>
      <ol style="padding-left: 20px; margin-bottom: 30px;">
        <li style="margin-bottom: 10px;"><strong>Renseignez les informations de l'entreprise :</strong> Indiquez la dénomination sociale exacte, le logo si disponible et fournissez une brève description de l'activité.</li>
        <li style="margin-bottom: 10px;"><strong>Détaillez le descriptif de poste :</strong> Rédigez un titre accrocheur, présentez précisément les tâches quotidiennes et spécifiez les compétences techniques requises.</li>
        <li style="margin-bottom: 15px;"><strong>Indiquez le cadre contractuel :</strong> Choisissez le type de contrat (CDI, CDD, Stage ou Alternance), la ville ainsi que la politique de télétravail.</li>
        <li style="margin-bottom: 10px;"><strong>Précisez la rémunération et les avantages :</strong> Pour attirer les candidats les plus talentueux, indiquez une fourchette salariale réaliste ainsi que les avantages annexes.</li>
      </ol>

      <h2 style="color: #ea580c; font-size: 20px; margin-top: 30px;">Foire Aux Questions (FAQ) pour les Recruteurs :</h2>
      <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; margin-top: 15px;">
        <h3 style="font-size: 16px; color: #0f172a; margin-bottom: 5px;">La publication d'offres de recrutement est-elle réellement gratuite ?</h3>
        <p style="margin: 0; color: #475569;">Oui, l'affichage et l'indexation de vos annonces sur ZoneTalent sont entièrement gratuits. Notre mission est de simplifier l'accès à l'emploi pour toutes les entreprises en France.</p>
      </div>
      <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; margin-top: 15px;">
        <h3 style="font-size: 16px; color: #0f172a; margin-bottom: 5px;">Quelle est la durée de validité d'une offre d'emploi publiée ?</h3>
        <p style="margin: 0; color: #475569;">Une fois publiée, votre annonce reste active et indexée pour une durée standard de 60 jours. Vous pouvez à tout moment nous solliciter pour désactiver l'offre.</p>
      </div>
    </article>
  `;
  createPreRenderedPage('publier', publierTitle, publierDesc, publierInnerHtml, publierBreadcrumbsSchema);

  // --- Process 4: Pre-render /contact page with complete long-form guide ---
  const contactTitle = "Contact Recruteurs & Candidats | ZoneTalent";
  const contactDesc = "Prenez contact avec les conseillers de ZoneTalent par courriel à zonetalent.fr@gmail.com ou via notre formulaire de contact.";
  const contactBreadcrumbs = [
    { label: "Accueil", url: "https://zonetalent.net/" },
    { label: "Contact" }
  ];
  const contactBreadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
      { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://zonetalent.net/contact/" }
    ]
  };
  const contactInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 25px; line-height: 1.7; color: #1e293b;">
      ${renderBreadcrumbsHtml(contactBreadcrumbs)}
      ${CONTACT_PAGE_HTML}
      ${renderSiteHubDirectoryHtml()}
    </article>
  `;
  createPreRenderedPage('contact', contactTitle, contactDesc, contactInnerHtml, contactBreadcrumbsSchema);

  // --- Process 4.5: Pre-render Legal and About pages with exhaustive content (>2200 words) ---
  const aboutTitle = "À Propos de ZoneTalent | Plateforme Emploi France";
  const aboutDesc = "Découvrez l'histoire, la mission, l'éthique et l'engagement de ZoneTalent au service du recrutement responsable en France.";
  const aboutBreadcrumbs = [{ label: "Accueil", url: "https://zonetalent.net/" }, { label: "À propos" }];
  const aboutInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 25px; line-height: 1.7; color: #1e293b;">
      ${renderBreadcrumbsHtml(aboutBreadcrumbs)}
      ${ABOUT_US_HTML}
      ${renderSiteHubDirectoryHtml()}
    </article>
  `;
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": aboutTitle,
    "description": aboutDesc,
    "url": "https://zonetalent.net/a-propos/"
  };
  createPreRenderedPage('a-propos', aboutTitle, aboutDesc, aboutInnerHtml, aboutSchema);
  createRedirectPage('about-us', 'a-propos');

  const legalTitle = "Mentions Légales & Informations Éditeur | ZoneTalent";
  const legalDesc = "Informations juridiques sur l'éditeur du site, l'hébergement, la propriété intellectuelle et les coordonnées officielles de ZoneTalent.";
  const legalBreadcrumbs = [{ label: "Accueil", url: "https://zonetalent.net/" }, { label: "Mentions Légales" }];
  const legalInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 25px; line-height: 1.7; color: #1e293b;">
      ${renderBreadcrumbsHtml(legalBreadcrumbs)}
      ${DISCLAIMER_HTML}
      ${renderSiteHubDirectoryHtml()}
    </article>
  `;
  createPreRenderedPage('mentions-legales', legalTitle, legalDesc, legalInnerHtml);
  createRedirectPage('disclaimer', 'mentions-legales');

  const privacyTitle = "Politique de Confidentialité RGPD | ZoneTalent";
  const privacyDesc = "Protection de vos données personnelles, gestion des cookies et conformité stricte au RGPD sur la plateforme de recrutement ZoneTalent.";
  const privacyBreadcrumbs = [{ label: "Accueil", url: "https://zonetalent.net/" }, { label: "Politique de Confidentialité" }];
  const privacyInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 25px; line-height: 1.7; color: #1e293b;">
      ${renderBreadcrumbsHtml(privacyBreadcrumbs)}
      ${PRIVACY_POLICY_HTML}
      ${renderSiteHubDirectoryHtml()}
    </article>
  `;
  createPreRenderedPage('politique-de-confidentialite', privacyTitle, privacyDesc, privacyInnerHtml);
  createRedirectPage('confidentialite', 'politique-de-confidentialite');
  createRedirectPage('privacy-policy', 'politique-de-confidentialite');

  const cguTitle = "Conditions Générales d'Utilisation (CGU) | ZoneTalent";
  const cguDesc = "Consultez les conditions générales d'utilisation (CGU) régissant l'accès et les services de ZoneTalent pour candidats et recruteurs en France.";
  const cguBreadcrumbs = [{ label: "Accueil", url: "https://zonetalent.net/" }, { label: "CGU" }];
  const cguInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 25px; line-height: 1.7; color: #1e293b;">
      ${renderBreadcrumbsHtml(cguBreadcrumbs)}
      ${TERMS_OF_USE_HTML}
      ${renderSiteHubDirectoryHtml()}
    </article>
  `;
  createPreRenderedPage('cgu', cguTitle, cguDesc, cguInnerHtml);
  createRedirectPage('terms-of-use', 'cgu');

  // Redirects for legacy Bordeaux URLs (clean ASCII format)
  createRedirectPage('blog/recrutement-services-techniques-medicaux-chu-bordeaux', 'recrutement-services-techniques-medicaux-chu-bordeaux');
  createRedirectPage('gratification-stage-2026', 'gratification-stage-2026-france-montant');
  createRedirectPage('trouver-emploi-sans-inscription', 'trouver-emploi-sans-inscription-sans-cv');
  createRedirectPage('cdi-vs-cdd-que-choisir-france-2026', 'cdi-vs-cdd-que-choisir');
  createRedirectPage('trouver-stage-ingenieur-france-2026', 'trouver-stage-ingenieur-france');
  createRedirectPage('reussir-candidature-en-ligne-france-2026', 'reussir-candidature-en-ligne-modele-cv');
  createRedirectPage('alternance-ile-de-france-secteur-tech-2026', 'alternance-ile-de-france-secteur-tech');

  // --- Process 5: Pre-render Blog index and individual blog articles ---
  BLOG_ARTICLES.forEach((art) => {
    const isRich = art.isSeoOptimized && art.seoContent;
    const bTitle = formatBlogTitle(art.seoMetadata?.baliseTitle || art.title);
    const bDesc = art.seoMetadata?.metaDescription || art.excerpt || "Retrouvez nos conseils et guides pour réussir votre recrutement et booster votre carrière en France.";

    const breadcrumbs = [
      { label: "Accueil", url: "https://zonetalent.net/" },
      { label: "Blog & Carrière", url: "https://zonetalent.net/blog/" },
      { label: art.title }
    ];

    const breadcrumbsSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
        { "@type": "ListItem", "position": 2, "name": "Blog & Carrière", "item": "https://zonetalent.net/blog/" },
        { "@type": "ListItem", "position": 3, "name": art.title, "item": `https://zonetalent.net/${art.slug}/` }
      ]
    };

    const blogPostingSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": art.title,
      "description": bDesc,
      "datePublished": art.date,
      "dateModified": art.date,
      "author": {
        "@type": "Person",
        "name": art.author
      },
      "publisher": {
        "@type": "Organization",
        "name": "ZoneTalent",
        "logo": {
          "@type": "ImageObject",
          "url": "https://zonetalent.net/images/logo-zonetalent.png"
        }
      },
      "mainEntityOfPage": `https://zonetalent.net/${art.slug}/`
    };

    const schemas: any[] = [blogPostingSchema, breadcrumbsSchema];

    if (art.faq && art.faq.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": art.faq.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      });
    }

    // Rich editorial body or standard paragraphs
    const contentHtml = isRich ? `
      <div class="rich-article-body">
        <p style="font-size: 18px; line-height: 1.7; color: #1e293b; font-weight: 500; margin-bottom: 30px; background: #f8fafc; padding: 20px; border-left: 4px solid #ea580c; border-radius: 4px;">
          ${art.seoContent!.introduction}
        </p>

        ${art.seoContent!.sections.map((sec, sIdx) => {
          const Tag = sec.level === 'H3' ? 'h3' : 'h2';
          const style = sec.level === 'H3'
            ? 'color: #0f172a; font-size: 19px; margin-top: 25px; margin-bottom: 12px;'
            : 'color: #0f172a; font-size: 22px; margin-top: 35px; margin-bottom: 15px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;';
          return `
            <section style="margin-bottom: 25px;">
              <${Tag} style="${style}">${sec.title}</${Tag}>
              ${sec.paragraphs.map((p, pIdx) => {
                const isAfterP2 = pIdx === 1 && sec.paragraphs.length >= 3;
                const adSlotHtml = isAfterP2 ? `
                  <div class="mediavine-ad ad-slot mv-ad-box" data-ad-unit="incontent-sec-${sIdx}" data-ad-slot="blog-incontent-${sIdx}" style="margin: 25px auto; padding: 14px 12px; background-color: #f8f9fa; border: 1px solid #e2e8f0; border-radius: 12px; min-height: 250px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                    <span style="font-size: 10px; font-weight: 600; letter-spacing: 0.1em; color: #9ca3af; text-transform: uppercase; margin-bottom: 8px;">PUBLICITÉ</span>
                    <span style="font-size: 11px; color: #94a3b8;">Espace Partenaire Mediavine</span>
                  </div>
                ` : '';

                if (p.trim().startsWith("|") && p.trim().endsWith("|")) {
                  const lines = p.trim().split("\n");
                  const rows = lines.filter(l => l.trim().startsWith("|") && !/^[|:\-\s]+$/.test(l.trim()));
                  if (rows.length > 0) {
                    const header = rows[0].split("|").slice(1, -1).map(c => `<th style="padding: 12px 16px; background: #f8fafc; border: 1px solid #cbd5e1; font-weight: 600; text-align: left; color: #1e293b;">${c.trim()}</th>`).join("");
                    const body = rows.slice(1).map((r, rIdx) => {
                      const bg = rIdx % 2 === 1 ? ' style="background: #f8fafc;"' : '';
                      const cells = r.split("|").slice(1, -1).map(c => `<td style="padding: 12px 16px; border: 1px solid #e2e8f0; color: #334155;">${c.trim()}</td>`).join("");
                      return `<tr${bg}>${cells}</tr>`;
                    }).join("");
                    return `<div style="overflow-x: auto; margin: 24px 0; border: 1px solid #e2e8f0; border-radius: 12px;"><table style="width: 100%; border-collapse: collapse; font-size: 14px; text-align: left;"><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>${adSlotHtml}`;
                  }
                }

                let formatted = p
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color: #ea580c; text-decoration: underline;">$1</a>')
                  .replace(/\n/g, '<br/>');

                return `<p style="margin-bottom: 15px; color: #334155; line-height: 1.7;">${formatted}</p>${adSlotHtml}`;
              }).join('')}
            </section>
          `;
        }).join('')}

        ${art.seoContent!.bonusTip ? `
          <div style="background: #fff7ed; border: 1px solid #fed7aa; padding: 20px; border-radius: 10px; margin: 35px 0;">
            <h3 style="color: #ea580c; font-size: 18px; margin-top: 0; margin-bottom: 8px;">💡 ${art.seoContent!.bonusTip.title}</h3>
            <p style="color: #7c2d12; margin: 0; font-size: 15px; line-height: 1.6;">${art.seoContent!.bonusTip.content}</p>
          </div>
        ` : ''}

        <section style="margin-top: 35px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
          <h2 style="color: #0f172a; font-size: 22px; margin-bottom: 15px;">En Conclusion</h2>
          <p style="color: #334155; line-height: 1.7;">${art.seoContent!.conclusion}</p>
        </section>

        ${art.faq && art.faq.length > 0 ? `
          <section style="margin-top: 40px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 25px; border-radius: 12px;">
            <h2 style="color: #0f172a; font-size: 22px; margin-top: 0; margin-bottom: 20px;">Questions Fréquentes sur ce thème</h2>
            ${art.faq.map(f => `
              <div style="margin-bottom: 20px;">
                <h3 style="color: #0f172a; font-size: 16px; margin-bottom: 8px;">${f.question}</h3>
                <p style="color: #475569; font-size: 14px; margin: 0; line-height: 1.6;">${f.answer}</p>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    ` : `
      <div class="standard-article-body">
        <p style="font-size: 19px; line-height: 1.6; color: #0f172a; font-weight: 500; margin-bottom: 25px; font-style: italic;">${art.excerpt}</p>
        ${(art.paragraphs || []).map((p, pIdx) => {
          const isAfterP2 = pIdx === 1 || (pIdx > 1 && pIdx % 4 === 1);
          const adHtml = isAfterP2 ? `
            <div class="mediavine-ad ad-slot mv-ad-box" data-ad-unit="incontent-p-${pIdx}" data-ad-slot="blog-incontent-${pIdx}" style="margin: 25px auto; padding: 14px 12px; background-color: #f8f9fa; border: 1px solid #e2e8f0; border-radius: 12px; min-height: 250px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
              <span style="font-size: 10px; font-weight: 600; letter-spacing: 0.1em; color: #9ca3af; text-transform: uppercase; margin-bottom: 8px;">PUBLICITÉ</span>
              <span style="font-size: 11px; color: #94a3b8;">Espace Partenaire Mediavine</span>
            </div>
          ` : '';
          return `<p style="margin-bottom: 20px; text-indent: 10px; color: #334155;">${p}</p>${adHtml}`;
        }).join('')}
      </div>
    `;

    const bInnerHtml = `
      <div id="blog-detail-container" style="font-family: sans-serif; max-width: 850px; margin: 40px auto; padding: 20px; line-height: 1.6;">
        ${renderBreadcrumbsHtml(breadcrumbs)}
        
        <header style="margin-top: 10px; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px;">
          <span style="display: inline-block; background: #fff7ed; color: #ea580c; border: 1px solid #ffedd5; padding: 4px 10px; border-radius: 9999px; font-size: 13px; font-weight: bold; margin-bottom: 15px;">${art.category}</span>
          <h1 style="color: #0f172a; font-size: 32px; line-height: 1.25; margin: 0 0 15px 0;">${isRich ? art.seoContent!.h1 : art.title}</h1>
          <p style="color: #64748b; font-size: 14px; margin: 0;">Par <strong>${art.author}</strong> — Publié le ${art.date} · Temps de lecture : ${art.readTime}</p>
        </header>

        <article id="blog-detail-article" class="entry-content main-content" style="font-size: 16px;">
          ${contentHtml}

          <section style="background: #fff7ed; border: 1px solid #ffedd5; padding: 25px; border-radius: 12px; margin-top: 50px;">
            <h3 style="margin-top: 0; color: #ea580c; font-size: 20px;">Besoin d'un nouveau défi professionnel ?</h3>
            <p style="color: #475569; margin-bottom: 20px;">Découvrez des centaines d'offres d'emploi en CDI, CDD, Alternance et Stage partout en France sur ZoneTalent.</p>
            <a href="https://zonetalent.net/offres/" style="display: inline-block; background: #ea580c; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">Consulter les offres d'emploi &rarr;</a>
          </section>
        </article>

        <aside id="blog-detail-aside" class="sidebar-content" style="margin-top: 30px; padding: 20px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
          <h4 style="margin-top: 0; color: #0f172a; font-size: 16px;">Ressources Utiles ZoneTalent</h4>
          <p style="font-size: 13px; color: #64748b; margin-bottom: 10px;">Consultez nos outils gratuits d'aide au recrutement :</p>
          <ul style="font-size: 13px; padding-left: 20px; margin: 0; line-height: 1.8;">
            <li><a href="https://zonetalent.net/verificateur-cv-ats-gratuit/" style="color: #f97316; text-decoration: none;">Testeur de CV ATS Gratuit 2026</a></li>
            <li><a href="https://zonetalent.net/simulateur-salaire/" style="color: #f97316; text-decoration: none;">Simulateur de Salaire Brut en Net</a></li>
            <li><a href="https://zonetalent.net/generateur-lettre-motivation/" style="color: #f97316; text-decoration: none;">Générateur de Lettre de Motivation</a></li>
          </ul>

          <div class="mediavine-ad ad-slot mv-ad-box" data-ad-unit="blog-sidebar" data-ad-slot="blog-sidebar-mpu" style="margin-top: 25px; padding: 14px 12px; background-color: #f8f9fa; border: 1px solid #e2e8f0; border-radius: 12px; min-height: 250px; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <span style="font-size: 10px; font-weight: 600; letter-spacing: 0.1em; color: #9ca3af; text-transform: uppercase; margin-bottom: 8px;">PUBLICITÉ</span>
            <span style="font-size: 11px; color: #94a3b8;">Espace Partenaire Mediavine</span>
          </div>
        </aside>

        <footer id="main-footer" style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #94a3b8; text-align: center;">
          <p>© 2026 ZoneTalent.net - Guides Carrière &amp; Emploi en France.</p>
        </footer>
      </div>
    `;

    createPreRenderedPage(`${art.slug}`, bTitle, bDesc, bInnerHtml, schemas);
    createRedirectPage(`blog/${art.slug}`, `${art.slug}`);
  });
  console.log(`[Pre-render] Statically pre-rendered all individual ${BLOG_ARTICLES.length} blog pages!`);

  // Pre-render Blog index page
  const blogIndexTitle = "Blog Carrière & Conseils Emploi | ZoneTalent";
  const blogIndexDesc = "Retrouvez sur le Blog ZoneTalent nos guides de recrutement, modèles de CV, conseils d'entretien et fiches pratiques emploi en France.";
  const blogBreadcrumbs = [
    { label: "Accueil", url: "https://zonetalent.net/" },
    { label: "Blog Conseils & Carrière" }
  ];
  const blogBreadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
      { "@type": "ListItem", "position": 2, "name": "Blog & Carrière", "item": "https://zonetalent.net/blog/" }
    ]
  };
  const blogIndexInnerHtml = `
    <div class="entry-content main-content" style="font-family: sans-serif; max-width: 850px; margin: 40px auto; padding: 20px; line-height: 1.6;">
      ${renderBreadcrumbsHtml(blogBreadcrumbs)}
      <h1 style="color: #0f172a; font-size: 32px; margin-bottom: 10px;">Le Blog Carrière de ZoneTalent</h1>
      <p style="color: #475569; font-size: 16px; margin-bottom: 30px;">Retrouvez l'ensemble de nos guides et conseils rédigés par des experts RH et professionnels du recrutement pour réussir votre parcours en France.</p>
      <div style="display: grid; gap: 20px;">
        ${[...BLOG_ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).map(a => `
          <article style="border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; background: #ffffff;">
            <span style="display: inline-block; background: #f1f5f9; color: #475569; padding: 2px 8px; border-radius: 6px; font-size: 12px; font-weight: bold; margin-bottom: 10px;">${a.category}</span>
            <h2 style="margin: 0 0 10px 0; font-size: 20px;"><a href="https://zonetalent.net/${a.slug}/" style="color: #f97316; text-decoration: none;">${a.title}</a></h2>
            <p style="margin: 0 0 15px 0; font-size: 14px; color: #475569;">${a.excerpt}</p>
            <div style="font-size: 12px; color: #94a3b8;">Par ${a.author} — ${a.date} · ${a.readTime}</div>
          </article>
        `).join('')}
      </div>
    </div>
  `;
  createPreRenderedPage('blog', blogIndexTitle, blogIndexDesc, blogIndexInnerHtml, blogBreadcrumbsSchema);
  console.log(`[Pre-render] Successfully pre-rendered blog index page!`);

  // --- Process 5.5: Pre-render Career Tools Pages ---
  const toolsData = [
    {
      slug: 'verificateur-cv-ats-gratuit',
      title: "Testeur de CV ATS Gratuit en Ligne | ZoneTalent",
      desc: "Testez gratuitement votre CV face aux logiciels ATS de recrutement. Obtenez un score de compatibilité, détection des mots-clés et recommandations d'optimisation.",
      h1: "Vérificateur de CV ATS Gratuit en Ligne",
      intro: "Les logiciels de suivi des candidatures (Applicant Tracking Systems ou ATS) filtrent automatiquement plus de 75% des CVs avant même qu'un recruteur humain ne les lise. Notre outil analyse la compatibilité de votre CV et vous guide pas à pas pour passer les filtres avec succès.",
      sections: [
        {
          title: "Comment fonctionne un logiciel de recrutement ATS ?",
          content: "Un ATS scanne la structure de votre document (PDF ou Word), extrait les textes et compare la densité de vos mots-clés techniques avec les prérequis spécifiés dans la fiche de poste. Les éléments graphiques complexes (tableaux imbriqués, icônes décoratives, colonnes non standard) risquent de perturber le parsing."
        },
        {
          title: "Les règles d'or pour optimiser votre CV pour les ATS",
          content: "Utilisez des polices standards et lisibles, structurez clairement vos rubriques avec des intitulés classiques (Expériences Professionnelles, Formations, Compétences), quantifiez vos réalisations avec des chiffres précis et reprenez fidèlement les mots-clés exacts de l'offre d'emploi visée."
        }
      ],
      faqs: [
        { question: "Le vérificateur de CV ZoneTalent est-il entièrement gratuit ?", answer: "Oui, notre outil d'audit de CV ATS est 100% gratuit, sans inscription requise et vos données restent strictement confidentielles conformément au RGPD." },
        { question: "Quels formats de fichier sont recommandés pour les ATS ?", answer: "Le format PDF avec texte sélectionnable ou le format Word (.docx) sont les plus universellement reconnus et parsés sans erreur par les systèmes ATS." }
      ]
    },
    {
      slug: 'simulateur-salaire',
      title: "Calculateur Salaire Brut en Net 2026 | ZoneTalent",
      desc: "Calculez votre salaire net à partir du brut en France en 2026 : cadres, non-cadres, fonction publique, cotisations sociales et prélèvement à la source.",
      h1: "Simulateur de Salaire Brut en Net 2026 en France",
      intro: "Convertissez facilement votre rémunération brute annuelle, mensuelle ou journalière en salaire net réel après déduction des cotisations sociales obligatoires et estimation du prélèvement à la source.",
      sections: [
        {
          title: "Comprendre la différence entre salaire brut et salaire net en France",
          content: "Le salaire brut représente la somme convenue avant déduction des cotisations sociales salariales (sécurité sociale, retraite complémentaire Agirc-Arrco, chômage, CSG/CRDS). Pour un statut non-cadre, le net représente environ 78% du brut (-22% de cotisations). Pour un cadre, le net s'élève à environ 75% du brut (-25%)."
        },
        {
          title: "Comment négocier son salaire lors d'un entretien d'embauche ?",
          content: "Renseignez-vous sur les grilles salariales de votre secteur et de votre région. Présentez toujours vos prétentions sous la forme d'une fourchette en salaire brut annuel, en intégrant les avantages en nature (primes d'intéressement, participation, tickets restaurant, télétravail, véhicule de fonction)."
        }
      ],
      faqs: [
        { question: "Quel pourcentage retenir pour passer du brut au net ?", answer: "Comptez environ 22% de déductions sociales pour un salarié non-cadre du secteur privé, et 25% pour un cadre bénéficiant de prévoyance et cotisations spécifiques." },
        { question: "Le salaire net inclut-il le prélèvement à la source ?", answer: "Le salaire net avant impôt correspond au montant après cotisations sociales. Le net à payer intègre en déduction le taux personnalisé d'impôt sur le revenu communiqué par l'administration fiscale." }
      ]
    },
    {
      slug: 'generateur-lettre-motivation',
      title: "Générateur de Lettre de Motivation | ZoneTalent",
      desc: "Créez une lettre de motivation personnalisée et percutante en quelques clics. Modèles pour CDI, CDD, stage et alternance conformes aux attentes des recruteurs.",
      h1: "Générateur de Lettre de Motivation Personnalisée",
      intro: "Une bonne lettre de motivation complète votre CV en racontant votre projet professionnel et en montrant votre compréhension des enjeux de l'entreprise qui recrute. Utilisez notre guide interactif pour structurer votre candidature.",
      sections: [
        {
          title: "La structure gagnante de la lettre de motivation : Vous - Moi - Nous",
          content: "Commencez par démontrer votre intérêt pour l'entreprise (le 'Vous'), présentez vos réussites clés et compétences transférables adaptées au poste (le 'Moi'), puis proposez une collaboration concrète pour atteindre ensemble les objectifs stratégiques (le 'Nous')."
        },
        {
          title: "Les erreurs éliminatoires à bannir de votre candidature",
          content: "Évitez les lettres génériques impersonnelles copiées-collées, les fautes d'orthographe ou de syntaxe, l'excès de banalités et les paragraphes trop longs. Une page aérée de 250 à 350 mots suffit amplement pour convaincre un recruteur."
        }
      ],
      faqs: [
        { question: "La lettre de motivation est-elle encore lue par les recruteurs ?", answer: "Oui, dans de nombreux secteurs (ingénierie, fonctions supports, management, alternance), la lettre permet de départager deux profils à compétences techniques égales." },
        { question: "Quelle longueur privilégier pour une lettre de motivation ?", answer: "La règle d'or est de ne jamais dépasser une seule page (environ 3 à 4 paragraphes percutants)." }
      ]
    },
    {
      slug: 'simulateur-entretien',
      title: "Simulateur d'Entretien d'Embauche | ZoneTalent",
      desc: "Préparez vos entretiens d'embauche avec notre simulateur gratuit. 50 questions classiques et pièges avec réponses modèles basées sur la méthode STAR.",
      h1: "Simulateur d'Entretien d'Embauche &amp; Méthode STAR",
      intro: "L'entretien d'embauche se prépare méthodiquement. Découvrez les questions les plus fréquemment posées par les DRH et managers en France et apprenez à structurer vos réponses de façon convaincante.",
      sections: [
        {
          title: "Maîtriser la méthode STAR pour valoriser vos expériences",
          content: "La méthode STAR (Situation, Tâche, Action, Résultat) permet d'illustrer concrètement vos compétences. Décrivez le contexte précis, le défi à relever, les initiatives que vous avez personnellement prises et les résultats mesurables obtenus."
        },
        {
          title: "Comment répondre à la question : 'Quels sont vos points faibles ?'",
          content: "Citez un axe d'amélioration réel mais non bloquant pour le poste, puis expliquez immédiatement les démarches et outils concrets que vous mettez en place au quotidien pour compenser cette faiblesse."
        }
      ],
      faqs: [
        { question: "Quelles questions poser au recruteur en fin d'entretien ?", answer: "Renseignez-vous sur les défis prioritaires des 6 premiers mois, la dynamique de l'équipe et les prochaines étapes du processus de recrutement pour montrer votre engagement." },
        { question: "Combien de temps dure un premier entretien de qualification ?", answer: "Un entretien de cadrage téléphonique ou vidéo dure généralement 20 à 30 minutes, tandis qu'un entretien approfondi physique ou technique dure de 45 à 60 minutes." }
      ]
    }
  ];

  toolsData.forEach((tool) => {
    const breadcrumbs = [
      { label: "Accueil", url: "https://zonetalent.net/" },
      { label: tool.h1.replace(/&amp;/g, '&') }
    ];

    const breadcrumbsSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
        { "@type": "ListItem", "position": 2, "name": tool.h1.replace(/&amp;/g, '&'), "item": `https://zonetalent.net/${tool.slug}/` }
      ]
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": tool.faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    };

    const editorialMap: Record<string, string> = {
      'simulateur-salaire': SALARY_SIMULATOR_EDITORIAL_HTML,
      'verificateur-cv-ats-gratuit': CV_CHECKER_EDITORIAL_HTML,
      'generateur-lettre-motivation': COVER_LETTER_EDITORIAL_HTML,
      'simulateur-entretien': INTERVIEW_SIMULATOR_EDITORIAL_HTML
    };
    const editorialContent = editorialMap[tool.slug] || '';

    const toolInnerHtml = `
      <article class="entry-content main-content" style="font-family: sans-serif; max-width: 850px; margin: 40px auto; padding: 20px; line-height: 1.6;">
        ${renderBreadcrumbsHtml(breadcrumbs)}

        <header style="border-bottom: 2px solid #f97316; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="color: #0f172a; font-size: 30px; margin: 0 0 15px 0;">${tool.h1}</h1>
          <p style="color: #334155; font-size: 16px; margin: 0;">${tool.intro}</p>
        </header>

        <section style="margin-bottom: 35px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 25px; border-radius: 12px;">
          ${tool.sections.map(s => `
            <div style="margin-bottom: 20px;">
              <h2 style="color: #0f172a; font-size: 20px; margin-top: 0; margin-bottom: 8px;">${s.title}</h2>
              <p style="color: #475569; font-size: 15px; margin: 0;">${s.content}</p>
            </div>
          `).join('')}
        </section>

        ${editorialContent}

        <section style="margin-bottom: 35px; margin-top: 35px;">
          <h2 style="color: #0f172a; font-size: 22px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 20px;">Foire Aux Questions</h2>
          ${tool.faqs.map(f => `
            <div style="margin-bottom: 18px; background: #ffffff; border: 1px solid #e2e8f0; padding: 16px; border-radius: 8px;">
              <h3 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0;">${f.question}</h3>
              <p style="color: #475569; font-size: 14px; margin: 0;">${f.answer}</p>
            </div>
          `).join('')}
        </section>

        <section style="background: #fff7ed; border: 1px solid #ffedd5; padding: 25px; border-radius: 12px; margin-bottom: 30px;">
          <h3 style="color: #ea580c; font-size: 18px; margin-top: 0; margin-bottom: 10px;">Trouvez un emploi qui correspond à vos ambitions</h3>
          <p style="color: #475569; margin-bottom: 15px;">Consultez nos centaines d'offres en CDI, CDD, Stage et Alternance partout en France.</p>
          <a href="https://zonetalent.net/offres/" style="display: inline-block; background: #ea580c; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold;">Explorer les offres d'emploi &rarr;</a>
        </section>

        ${renderSiteHubDirectoryHtml()}

        <footer style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center;">
          <p>© 2026 ZoneTalent.net - Outils d'aide au recrutement en France.</p>
        </footer>
      </article>
    `;

    createPreRenderedPage(tool.slug, tool.title, tool.desc, toolInnerHtml, [breadcrumbsSchema, faqSchema]);
  });
  console.log(`[Pre-render] Statically pre-rendered all ${toolsData.length} career tools pages!`);

  // --- Process 5b: Pre-render Application Confirmation Page ---
  const confTitle = "Confirmation de Candidature | ZoneTalent France";
  const confDesc = "Votre candidature a bien été reçue sur ZoneTalent. Découvrez les étapes de validation du recrutement et nos conseils pour réussir vos entretiens.";
  const confBreadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://zonetalent.net/" },
      { "@type": "ListItem", "position": 2, "name": "Confirmation de candidature", "item": "https://zonetalent.net/confirmation-candidature/" }
    ]
  };

  const confInnerHtml = `
    <article class="entry-content main-content" style="font-family: sans-serif; max-width: 850px; margin: 40px auto; padding: 20px; line-height: 1.6;">
      ${renderBreadcrumbsHtml([
        { label: "Accueil", url: "https://zonetalent.net/" },
        { label: "Confirmation de candidature" }
      ])}

      <!-- Message de succès chaleureux et clair -->
      <header style="border-bottom: 2px solid #10b981; padding-bottom: 20px; margin-bottom: 25px; text-align: center;">
        <span style="display: inline-block; background: #ecfdf5; color: #047857; font-weight: bold; font-size: 12px; padding: 4px 12px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 12px;">Candidature transmise avec succès</span>
        <h1 style="color: #0f172a; font-size: 28px; margin: 0 0 12px 0;">Félicitations, votre candidature a bien été reçue !</h1>
        <p style="color: #334155; font-size: 16px; margin: 0; max-width: 650px; margin: 0 auto;">Notre équipe d'experts en recrutement et les responsables des ressources humaines vont traiter votre dossier dans les plus brefs délais.</p>
      </header>

      <!-- ========================================================================= -->
      <!-- MONÉTISATION : ESPACE PUBLICITAIRE N°1 (SOUS LE MESSAGE DE SUCCÈS)        -->
      <!-- Bloc <div> clairement identifié pour accueillir scripts Google AdSense    -->
      <!-- (<ins class="adsbygoogle" ...>) ou tags d'affichage Mediavine / Exchange  -->
      <!-- ========================================================================= -->
      <div id="adsense-confirmation-top" class="mediavine-ad ad-slot mv-ad-box" style="margin: 25px auto; padding: 20px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; text-align: center; min-height: 250px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <!-- Commentaire : Placez ici votre script publicitaire Google AdSense (Display responsive / 728x90) ou votre tag Mediavine -->
        <span style="font-size: 10px; font-weight: bold; letter-spacing: 0.1em; color: #94a3b8; text-transform: uppercase; margin-bottom: 8px;">PUBLICITÉ PARTENAIRE RECOMMANDÉE</span>
        <div style="font-size: 12px; color: #64748b; margin-top: 10px;">Espace Partenaire Google AdSense / Mediavine</div>
      </div>

      <!-- Processus de validation structuré avec balises H2/H3 (Optimisé SEO Recrutement) -->
      <section style="margin-bottom: 35px; background: #ffffff; border: 1px solid #e2e8f0; padding: 25px; border-radius: 12px;">
        <h2 style="color: #0f172a; font-size: 22px; margin-top: 0; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
          Processus de validation et étapes de traitement de votre candidature sur ZoneTalent
        </h2>
        <p style="color: #475569; font-size: 14px; margin-bottom: 20px;">
          Chaque candidature déposée sur le portail ZoneTalent suit un protocole rigoureux en 3 étapes clés garantissant égalité des chances et réactivité entre talents freelances, candidats et recruteurs en France.
        </p>

        <div style="margin-bottom: 20px;">
          <h3 style="color: #ea580c; font-size: 17px; margin-bottom: 6px;">Étape 1 : Réception &amp; Vérification technique du dossier</h3>
          <p style="color: #475569; font-size: 14px; margin: 0;">Dès l'envoi de votre formulaire, vos pièces jointes (CV, coordonnées, lettre de motivation) sont enregistrées de façon sécurisée (RGPD). Notre système contrôle la compatibilité ATS pour assurer une lisibilité parfaite des compétences clés.</p>
        </div>

        <div style="margin-bottom: 20px;">
          <h3 style="color: #0f172a; font-size: 17px; margin-bottom: 6px;">Étape 2 : Analyse du profil &amp; Matching des compétences</h3>
          <p style="color: #475569; font-size: 14px; margin: 0;">Nos chargés de recrutement examinent vos expériences professionnelles, diplômes, compétences techniques (hard skills) et qualités relationnelles (soft skills) par rapport aux exigences du poste ciblé (CDI, CDD, Stage, Alternance ou mission freelance).</p>
        </div>

        <div style="margin-bottom: 20px;">
          <h3 style="color: #059669; font-size: 17px; margin-bottom: 6px;">Étape 3 : Décision, Shortlist &amp; Entretien d'embauche</h3>
          <p style="color: #475569; font-size: 14px; margin: 0;">Lorsque votre profil correspond aux critères requis, votre candidature est transmise aux managers opérationnels et directeurs RH. Vous êtes ensuite contacté par courriel ou téléphone pour fixer un premier entretien de qualification.</p>
        </div>

        <div style="background: #fff7ed; border: 1px solid #ffedd5; padding: 15px; border-radius: 8px; margin-top: 20px;">
          <h3 style="color: #c2410c; font-size: 15px; margin: 0 0 6px 0;">Spécificités pour les Talents Freelances et Consultants Indépendants</h3>
          <p style="color: #7c2d12; font-size: 13px; margin: 0;">Pour les missions en freelance ou sous-traitance, la validation inclut également la confirmation de votre Tarif Journalier Moyen (TJM), vos références de projets et vos disponibilités opérationnelles.</p>
        </div>
      </section>

      <!-- Recommandations d'outils complémentaires en attendant la réponse -->
      <section style="margin-bottom: 35px;">
        <h2 style="color: #0f172a; font-size: 20px; margin-bottom: 15px;">Que faire en attendant la réponse du recruteur ?</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 15px;">
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px;">
            <h3 style="font-size: 15px; margin: 0 0 6px 0;"><a href="https://zonetalent.net/simulateur-entretien/" style="color: #ea580c; text-decoration: none;">Simulateur d'Entretien &rarr;</a></h3>
            <p style="font-size: 12px; color: #64748b; margin: 0;">Entraînez-vous aux 50 questions pièges des recruteurs avec la méthode STAR.</p>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px;">
            <h3 style="font-size: 15px; margin: 0 0 6px 0;"><a href="https://zonetalent.net/verificateur-cv-ats-gratuit/" style="color: #ea580c; text-decoration: none;">Testeur de CV ATS &rarr;</a></h3>
            <p style="font-size: 12px; color: #64748b; margin: 0;">Vérifiez gratuitement la lisibilité de votre CV par les logiciels de recrutement.</p>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px;">
            <h3 style="font-size: 15px; margin: 0 0 6px 0;"><a href="https://zonetalent.net/simulateur-salaire/" style="color: #ea580c; text-decoration: none;">Calculateur Brut en Net &rarr;</a></h3>
            <p style="font-size: 12px; color: #64748b; margin: 0;">Estimez votre salaire net mensuel selon vos cotisations et votre statut.</p>
          </div>
        </div>
      </section>

      <!-- ========================================================================= -->
      <!-- MONÉTISATION : ESPACE PUBLICITAIRE N°2 (EN BAS DE PAGE)                   -->
      <!-- Bloc <div> clairement identifié pour accueillir scripts Google AdSense    -->
      <!-- (Multiplex / Display) ou tags d'affichage Mediavine                       -->
      <!-- ========================================================================= -->
      <div id="adsense-confirmation-bottom" class="mediavine-ad ad-slot mv-ad-box" style="margin: 25px auto; padding: 20px; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; text-align: center; min-height: 250px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <!-- Commentaire : Placez ici votre script publicitaire bas de page Google AdSense ou Mediavine -->
        <span style="font-size: 10px; font-weight: bold; letter-spacing: 0.1em; color: #94a3b8; text-transform: uppercase; margin-bottom: 8px;">OFFRES DE NOS PARTENAIRES SÉLECTIONNÉS</span>
        <div style="font-size: 12px; color: #64748b; margin-top: 10px;">Espace Partenaire Google AdSense / Mediavine</div>
      </div>

      <!-- Actions de retour -->
      <div style="text-align: center; margin-top: 30px;">
        <a href="https://zonetalent.net/offres/" style="display: inline-block; background: #ea580c; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-right: 10px;">Explorer d'autres offres d'emploi</a>
        <a href="https://zonetalent.net/" style="display: inline-block; background: #ffffff; color: #334155; border: 1px solid #cbd5e1; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: 600;">Retour à l'accueil</a>
      </div>

      ${renderSiteHubDirectoryHtml()}

      <footer style="border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center; margin-top: 40px;">
        <p>© 2026 ZoneTalent.net - Confirmation de transmission de candidature.</p>
      </footer>
    </article>
  `;

  createPreRenderedPage('confirmation-candidature', confTitle, confDesc, confInnerHtml, [confBreadcrumbsSchema]);
  console.log(`[Pre-render] Statically pre-rendered confirmation-candidature page!`);

  // --- Process 6: Pre-render root home page directly inside dist/index.html ---
  const homeTitle = "ZoneTalent - Emploi et Recrutement en France";
  const homeDesc = "ZoneTalent : Trouvez votre emploi en France en CDI, CDD, stage ou alternance. Candidature en ligne simple et rapide sans inscription obligatoire.";
  
  const homeInnerHtml = `
    <div id="home-view" class="space-y-16 pb-16">
      <section class="relative bg-slate-950 text-white overflow-hidden py-16 lg:py-24 rounded-b-[2.5rem] shadow-xl">
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs sm:text-sm text-slate-300 font-medium">
            <span class="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span>La plateforme française de recrutement responsable &amp; efficace</span>
          </div>

          <div class="max-w-4xl mx-auto space-y-4">
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight">
              Offres d'Emploi en France 2026 : <span class="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">CDI</span>, <span class="underline decoration-orange-500/80 decoration-4 underline-offset-8">CDD</span>, Stage &amp; Alternance
            </h1>
            <p class="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto font-sans leading-relaxed pt-2">
              Consultez des milliers d'<strong>offres d'emploi en France</strong> en CDI, CDD, stage et alternance. Postulez facilement, rapidement et 100% gratuitement auprès des entreprises qui recrutent en 2026.
            </p>
          </div>

          <!-- DYNAMIC SEARCH BAR -->
          <div class="max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 p-3 sm:p-4 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-md">
            <form action="/offres" method="GET" class="flex flex-col lg:flex-row gap-3">
              <div class="flex-1 relative flex items-center">
                <label for="hero-search-keywords" class="sr-only">Rechercher par métier, mots-clés ou entreprise</label>
                <input
                  type="text"
                  name="q"
                  placeholder="Métier, mots-clés ou entreprise..."
                  class="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl py-3.5 pl-4 pr-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all"
                  id="hero-search-keywords"
                />
              </div>

              <div class="w-full lg:w-56 relative flex items-center">
                <label for="hero-search-city" class="sr-only">Filtrer par ville</label>
                <select
                  name="ville"
                  class="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl py-3.5 pl-4 pr-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all cursor-pointer"
                  id="hero-search-city"
                >
                  <option value="" class="bg-slate-900">Toute la France</option>
                  <option value="Paris" class="bg-slate-900">Paris</option>
                  <option value="Lyon" class="bg-slate-900">Lyon</option>
                  <option value="Marseille" class="bg-slate-900">Marseille</option>
                  <option value="Toulouse" class="bg-slate-900">Toulouse</option>
                  <option value="Bordeaux" class="bg-slate-900">Bordeaux</option>
                  <option value="Nantes" class="bg-slate-900">Nantes</option>
                  <option value="Lille" class="bg-slate-900">Lille</option>
                </select>
                <div class="absolute right-4 text-slate-400 pointer-events-none">▼</div>
              </div>

              <div class="w-full lg:w-56 relative flex items-center">
                <label for="hero-search-contract" class="sr-only">Filtrer par type de contrat</label>
                <select
                  name="typeContrat"
                  class="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl py-3.5 pl-4 pr-4 text-white appearance-none focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm transition-all cursor-pointer"
                  id="hero-search-contract"
                >
                  <option value="" class="bg-slate-900">Tous types de contrat</option>
                  <option value="CDI" class="bg-slate-900">CDI</option>
                  <option value="CDD" class="bg-slate-900">CDD</option>
                  <option value="Stage" class="bg-slate-900">Stage</option>
                  <option value="Alternance" class="bg-slate-900">Alternance</option>
                </select>
                <div class="absolute right-4 text-slate-400 pointer-events-none">▼</div>
              </div>

              <button
                type="submit"
                id="hero-search-submit-btn"
                class="w-full lg:w-auto bg-orange-700 hover:bg-orange-800 active:bg-orange-900 text-white py-3.5 px-8 rounded-xl font-bold text-sm transition-all duration-200 hover:shadow-xl hover:shadow-orange-700/20 flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
              >
                <span>Rechercher</span>
              </button>
            </form>
          </div>

          <div class="flex flex-wrap justify-center items-center gap-y-2 gap-x-6 text-xs text-slate-400 pt-2 font-mono" id="hero-quick-suggest">
            <span>Suggestions populaires :</span>
            <a href="/offres?q=React" class="text-orange-400 hover:underline">Développeur React</a>
            <span>•</span>
            <a href="/offres/alternance/" class="text-orange-400 hover:underline">Alternance Marketing</a>
            <span>•</span>
            <a href="/offres?ville=Paris" class="text-orange-400 hover:underline">Paris</a>
          </div>

          <div class="max-w-4xl mx-auto mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-slate-800 text-left space-y-4" id="platform-intent-box">
            <h2 class="text-xs sm:text-sm font-extrabold text-orange-500 uppercase tracking-widest font-mono">
              Plateforme d'Emploi ZoneTalent : Notre Mission de Recrutement en France
            </h2>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              <strong>ZoneTalent.net</strong> est un portail numérique d'emploi et de recrutement indépendant, conçu pour faciliter la mise en relation directe des candidats qualifiés avec les recruteurs régionaux et les entreprises majeures situées en France. Notre vocation est d'offrir une diffusion transparente, réactive et totalement gratuite de nos annonces de postes en CDI, CDD, Alternance et Stages de fin d'études.
            </p>
          </div>
        </div>
      </section>

      <!-- STATISTIQUES SECTION -->
      <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12" id="stats-section">
        <div class="bg-white rounded-3xl border border-slate-100 p-8 sm:p-10 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          <div class="text-center space-y-2 relative group">
            <div class="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">1 200+</div>
            <div class="text-xs sm:text-sm text-slate-500 font-medium">Offres d'emploi actives</div>
          </div>
          <div class="text-center space-y-2 relative group">
            <div class="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">98%</div>
            <div class="text-xs sm:text-sm text-slate-500 font-medium">Candidatures transmises directes</div>
          </div>
          <div class="text-center space-y-2 relative group">
            <div class="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">48h</div>
            <div class="text-xs sm:text-sm text-slate-500 font-medium">Délai moyen de réponse</div>
          </div>
          <div class="text-center space-y-2 relative group">
            <div class="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">100%</div>
            <div class="text-xs sm:text-sm text-slate-500 font-medium">Gratuit pour les candidats</div>
          </div>
        </div>
      </section>

      <div class="entry-content main-content" style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 20px; line-height: 1.6;">

      <main>
        <!-- Categories Section -->
        <section style="margin-bottom: 40px;">
          <h2 style="color: #0f172a; font-size: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 15px;">Explorez les Offres par Type de Contrat</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px;">
            <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; background: #fafafa;">
              <h3 style="margin: 0 0 5px 0;"><a href="https://zonetalent.net/offres/cdi/" style="color: #f97316; text-decoration: none;">Offres en CDI &rarr;</a></h3>
              <p style="margin: 0; font-size: 13px; color: #475569;">Contrat à Durée Indéterminée pour une stabilité de carrière totale.</p>
            </div>
            <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; background: #fafafa;">
              <h3 style="margin: 0 0 5px 0;"><a href="https://zonetalent.net/offres/cdd/" style="color: #f97316; text-decoration: none;">Offres en CDD &rarr;</a></h3>
              <p style="margin: 0; font-size: 13px; color: #475569;">Contrat à Durée Déterminée pour des missions spécifiques.</p>
            </div>
            <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; background: #fafafa;">
              <h3 style="margin: 0 0 5px 0;"><a href="https://zonetalent.net/offres/stage/" style="color: #f97316; text-decoration: none;">Offres de Stage &rarr;</a></h3>
              <p style="margin: 0; font-size: 13px; color: #475569;">Stages pratiques d'études de 1 à 6 mois en entreprise.</p>
            </div>
            <div style="border: 1px solid #e2e8f0; padding: 15px; border-radius: 8px; background: #fafafa;">
              <h3 style="margin: 0 0 5px 0;"><a href="https://zonetalent.net/offres/alternance/" style="color: #f97316; text-decoration: none;">Offres en Alternance &rarr;</a></h3>
              <p style="margin: 0; font-size: 13px; color: #475569;">Contrats d'apprentissage et de professionnalisation qualifiants.</p>
            </div>
          </div>
        </section>

        <!-- General Intro Text -->
        <section style="margin-bottom: 40px; background: #f8fafc; border: 1px solid #e2e8f0; padding: 25px; border-radius: 12px;">
          <h2 style="color: #0f172a; margin-top: 0; font-size: 22px;">Plateforme d'Emplois de Référence en France</h2>
          <p style="color: #334155;">ZoneTalent.net est une plateforme moderne qui centralise les meilleures opportunités professionnelles régionales à destination des ingénieurs d'affaires, techniciens, concepteurs, managers et développeurs. Avec un design épuré, sans fioritures publicitaires intrusives, nous garantissons aux candidats et recruteurs une mise en relation fluide, transparente et 100% conforme au RGPD européen.</p>
          <p style="color: #334155;">Que vous recherchiez une opportunité d'embauche en CDI à Paris, Lyon, Marseille, ou un stage innovant en province, nos filtres de recherche avancés et l'indexation sémantique vous permettent de postuler en seulement quelques clics sans inscription obligatoire préalable.</p>
        </section>

        <!-- Recent Offerings -->
        <section style="margin-bottom: 40px;">
          <h2 style="color: #0f172a; font-size: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 20px;">Dernières Opportunités Publiées</h2>
          <ul style="padding: 0; list-style: none;">
            ${[...ALL_DEFAULT_OFFRES].slice(0, 6).map(o => `
              <li style="border-bottom: 1px solid #f1f5f9; padding: 15px 0;">
                <h3 style="margin: 0 0 5px 0; font-size: 18px;"><a href="https://zonetalent.net/${getOfferSlug(o)}/" style="color: #ea580c; text-decoration: none;">${o.titre}</a></h3>
                <p style="margin: 0; font-size: 13px; color: #64748b;"><strong>${o.entreprise}</strong> — ${o.ville} | Contrat : ${o.type_contrat} | Salaire : ${o.salaire}</p>
              </li>
            `).join('')}
          </ul>
        </section>

        <!-- FAQs Section for SEO Word Count and Content Richness -->
        <section style="margin-bottom: 40px;">
          <h2 style="color: #0f172a; font-size: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin-bottom: 20px;">Foire Aux Questions : Carrière &amp; Droit du travail</h2>
          
          <div style="margin-bottom: 25px;">
            <h3 style="color: #0f172a; font-size: 16px; margin-bottom: 5px;">Comment fonctionne la gratification minimale de stage en France ?</h3>
            <p style="color: #475569; font-size: 14px; margin: 0;">En France, lorsque le stage dure plus de 2 mois consécutifs (soit au moins 44 jours de présence), l'employeur est légalement tenu de verser une gratification horaire minimale basée sur le plafond de la Sécurité sociale (environ 4,35 € par heure en 2026, soit ~650 € par mois à 35h). S'y ajoutent la prise en charge à 50% des transports collectifs et les titres-restaurant.</p>
          </div>

          <div style="margin-bottom: 25px;">
            <h3 style="color: #0f172a; font-size: 16px; margin-bottom: 5px;">Quelles sont les différences entre contrat d'apprentissage et contrat de professionnalisation ?</h3>
            <p style="color: #475569; font-size: 14px; margin: 0;">Le contrat d'apprentissage relève de la formation initiale scolaire (16 à 29 ans révolus), avec une rémunération progressive exonérée de cotisations dans la limite légale. Le contrat de professionnalisation relève de la formation continue (ouvert aussi aux plus de 26 ans demandeurs d'emploi), avec une rémunération minimale fixée en pourcentage du SMIC.</p>
          </div>

          <div style="margin-bottom: 25px;">
            <h3 style="color: #0f172a; font-size: 16px; margin-bottom: 5px;">Comment postuler à une offre sur ZoneTalent ?</h3>
            <p style="color: #475569; font-size: 14px; margin: 0;">Il suffit de sélectionner l'offre qui vous intéresse et de cliquer sur "Postuler". Remplissez vos coordonnées, téléchargez votre CV et rédigez un court message. Votre dossier est transmis instantanément au recruteur, sans intermédiaire ni frais.</p>
          </div>
        </section>
      </main>
    </div>
  `;

  let homeModifiedHtml = indexHtml;

  // Home page belongs to Group A (Reading, normal density, adhesion banner enabled, interstitial enabled)
  homeModifiedHtml = homeModifiedHtml.replace(
    /<body([^>]*)>/,
    `<body$1 data-ad-density="normal" data-page-group="group-a" data-adhesion="true" data-interstitial="enabled">`
  );

  homeModifiedHtml = homeModifiedHtml.replace(/<title>[^<]*<\/title>/, `<title>${homeTitle}</title>`);
  
  const homeCanonical = `<link rel="canonical" href="https://zonetalent.net/" />`;
  if (homeModifiedHtml.includes('rel="canonical"')) {
    homeModifiedHtml = homeModifiedHtml.replace(/<link[^>]*rel="canonical"[^>]*>/, homeCanonical);
  } else {
    homeModifiedHtml = homeModifiedHtml.replace('</head>', `  ${homeCanonical}\n</head>`);
  }

  homeModifiedHtml = homeModifiedHtml.replace(/<meta[^>]*name="description"[^>]*>/, `<meta name="description" content="${homeDesc}" />`);
  homeModifiedHtml = homeModifiedHtml.replace(/<meta[^>]*property="og:title"[^>]*>/g, `<meta property="og:title" content="${homeTitle}" />`);
  homeModifiedHtml = homeModifiedHtml.replace(/<meta[^>]*property="og:description"[^>]*>/g, `<meta property="og:description" content="${homeDesc}" />`);
  homeModifiedHtml = homeModifiedHtml.replace(/<meta[^>]*name="twitter:title"[^>]*>/g, `<meta name="twitter:title" content="${homeTitle}" />`);
  homeModifiedHtml = homeModifiedHtml.replace(/<meta[^>]*name="twitter:description"[^>]*>/g, `<meta name="twitter:description" content="${homeDesc}" />`);
  
  // Inject back to main index.html in dist
  const rootPlaceholder = '<div id="root"></div>';
  const preRenderedRoot = `<div id="root" data-ad-density="normal" data-page-group="group-a" data-adhesion="true" data-interstitial="enabled">${homeInnerHtml}</div>`;
  homeModifiedHtml = homeModifiedHtml.replace(rootPlaceholder, preRenderedRoot);
  
  fs.writeFileSync(indexHtmlPath, homeModifiedHtml, 'utf8');
  console.log(`[Pre-render] Successfully pre-rendered home page inside dist/index.html!`);

  console.log(`[Pre-render] All static pages and XML schemas compiled successfully!`);
} catch (error) {
  console.error("[Pre-render] Error in execution path:", error);
}
