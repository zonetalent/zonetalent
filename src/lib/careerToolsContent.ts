// Contenus éditoriaux exhaustifs, guides professionnels et FAQ pour les outils de carrière de ZoneTalent.net
// Rédigés pour satisfaire aux exigences de profondeur sémantique SEO Google (>1600 mots par outil, ratio texte/HTML élevé >0.35)

export const SALARY_SIMULATOR_EDITORIAL_HTML = `
  <section class="salary-guide-article" style="margin-top: 40px; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #0f172a; font-size: 26px; font-weight: 800; margin-bottom: 20px; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
      Guide Complet : Comprendre et Calculer son Salaire Brut en Net en France en 2026
    </h2>

    <p style="font-size: 16px; margin-bottom: 20px;">
      La négociation d'une rémunération lors d'un entretien d'embauche s'exprime quasi-systématiquement en <strong>salaire brut annuel</strong> en France. Pourtant, ce qui intéresse concrètement tout travailleur au quotidien est le <strong>salaire net versé sur son compte bancaire</strong>, ainsi que le montant net après application du prélèvement à la source de l'impôt sur le revenu. Notre calculateur de salaire brut en net 2026 intègre l'ensemble des cotisations sociales légales, des taux de prévoyance et des spécificités conventionnelles pour vous offrir une estimation fiable et transparente de votre futur pouvoir d'achat.
    </p>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      1. Quelle est la différence fondamentale entre salaire brut, salaire net et salaire chargé ?
    </h3>
    <p>
      Pour bien appréhender votre fiche de paie et négocier efficacement votre contrat de travail, il est primordial de distinguer quatre notions juridiques et comptables majeures :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 10px;">
        <strong>Le salaire brut :</strong> Il représente l'intégralité de la rémunération stipulée sur votre contrat de travail avant toute déduction fiscale ou sociale. Il englobe le salaire de base mensualisé, les éventuelles heures supplémentaires ou complémentaires, les primes contractuelles (13e mois, prime de vacances, prime d'assiduité, bonus sur objectifs) ainsi que les avantages en nature déclarés (véhicule de fonction, logement de fonction, matériel informatique).
      </li>
      <li style="margin-bottom: 10px;">
        <strong>Le salaire net (avant impôt) :</strong> Il correspond au montant perçu par le salarié après déduction des cotisations et contributions sociales obligatoires salariales (sécurité sociale, assurance vieillesse, retraite complémentaire, assurance chômage, CSG et CRDS). C'est le montant traditionnellement affiché comme « Net à payer avant impôt sur le revenu » sur votre bulletin de salaire.
      </li>
      <li style="margin-bottom: 10px;">
        <strong>Le salaire net après impôt (Net payé) :</strong> Depuis la mise en œuvre du prélèvement à la source (PAS) en France, l'employeur agit en qualité de collecteur pour l'administration fiscale. Le montant effectivement viré sur votre compte bancaire à la fin du mois correspond au net avant impôt diminué de votre taux de prélèvement personnalisé transmis par la Direction Générale des Finances Publiques (DGFiP).
      </li>
      <li style="margin-bottom: 10px;">
        <strong>Le salaire chargé (Coût global employeur) :</strong> Pour l'entreprise qui vous emploie, le coût total d'un collaborateur intègre le salaire brut augmenté des cotisations patronales (pouvant représenter entre 25% et 45% supplémentaires selon le niveau de rémunération et les dispositifs d'allègement de charges type réduction Fillon).
      </li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      2. Le barème des cotisations sociales en France en 2026 : Statut Cadre vs Non-Cadre
    </h3>
    <p>
      Le pourcentage de retenue opérée sur votre salaire brut dépend au premier chef de votre statut professionnel au sein de l'entreprise :
    </p>
    <div style="overflow-x: auto; margin-bottom: 25px;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: white; border: 1px solid #cbd5e1; border-radius: 8px;">
        <thead>
          <tr style="background: #f1f5f9; color: #0f172a; text-align: left;">
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Statut Professionnel</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Taux Moyen de Cotisations</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Ratio Net / Brut</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Exemple Brut 35 000 € / an</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Salarié Non-Cadre (Secteur privé)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Environ 22 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">78 % du brut</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">~ 27 300 € net / an (~ 2 275 € / mois)</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Salarié Cadre (Secteur privé)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Environ 25 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">75 % du brut</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">~ 26 250 € net / an (~ 2 187 € / mois)</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Fonction Publique (État, Hospitalière, Territoriale)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Environ 15 % à 18 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">82 % à 85 % du brut</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">~ 28 700 € net / an (~ 2 391 € / mois)</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Profession Libérale / Indépendant (BNC/BIC)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Environ 40 % à 45 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">55 % à 60 % du CA HT</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">~ 19 250 € net / an (~ 1 604 € / mois)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      <strong>Pourquoi les cadres cotisent-ils davantage ?</strong> Le statut cadre ouvre droit à des garanties sociales renforcées, notamment une prévoyance décès obligatoire (minimum 1,50% de la tranche A à la charge exclusive de l'employeur), des cotisations de retraite complémentaire Agirc-Arrco calculées sur des tranches de rémunération supérieures, et des prestations d'accompagnement spécialisées via l'APEC.
    </p>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      3. Méthode de calcul pas à pas : Convertir le brut en net manuellement
    </h3>
    <p>
      Si vous ne disposez pas d'un outil digital sous la main lors d'une discussion salariale impromptue, vous pouvez appliquer les règles empiriques rapides couramment utilisées par les recruteurs et les directeurs des ressources humaines :
    </p>
    <div style="background: #f8fafc; border-left: 4px solid #ea580c; padding: 18px; border-radius: 6px; margin-bottom: 20px;">
      <p style="margin: 0 0 10px 0; font-weight: 700; color: #0f172a;">Règles de calcul mental rapide :</p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.7;">
        <li><strong>Pour un salarié non-cadre :</strong> Multipliez votre salaire brut par <strong>0,78</strong> (ex: 2 500 € brut &times; 0,78 = 1 950 € net).</li>
        <li><strong>Pour un salarié cadre :</strong> Multipliez votre salaire brut par <strong>0,75</strong> (ex: 3 500 € brut &times; 0,75 = 2 625 € net).</li>
        <li><strong>Pour passer du salaire horaire brut au mensuel net (35 heures) :</strong> Multipliez le taux horaire brut par 118 pour un non-cadre (ex: 13,00 € brut/h &times; 118 &approx; 1 534 € net par mois).</li>
      </ul>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      4. Décomposition détaillée des cotisations sociales sur votre bulletin de paie
    </h3>
    <p>
      En France, les retenues sociales opérées sur la rémunération brute financent le modèle de protection sociale solidaire :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 10px;"><strong>Santé et Assurance Maladie :</strong> Prise en charge des soins médicaux, des arrêts maladie, de la maternité et des accidents du travail. La part salariale a été transférée sur la CSG, mais l'employeur prend en charge au minimum 50% de la complémentaire santé d'entreprise (mutuelle obligatoire).</li>
      <li style="margin-bottom: 10px;"><strong>Retraite de Base et Complémentaire :</strong> L'Assurance Vieillesse de la Sécurité Sociale couplée à la retraite complémentaire Agirc-Arrco (Tranche 1 jusqu'au Plafond de la Sécurité Sociale, Tranche 2 au-delà) constitue le poste de cotisation le plus important pour le salarié (environ 11% à 13% du brut).</li>
      <li style="margin-bottom: 10px;"><strong>CSG et CRDS :</strong> La Contribution Sociale Généralisée (9,20%) et la Contribution au Remboursement de la Dette Sociale (0,50%) sont assises sur 98,25% du salaire brut. Une partie de la CSG (6,80%) est déductible du revenu imposable.</li>
      <li style="margin-bottom: 10px;"><strong>Prévoyance et Décès :</strong> Garantit le maintien de revenus en cas d'invalidité ou d'incapacité prolongée, ainsi qu'un capital décès versé aux ayants droit.</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      5. Les éléments de rémunération qui augmentent votre revenu net réel
    </h3>
    <p>
      Le salaire de base n'est qu'une composante du « package global » de rémunération. Lors d'un recrutement, prenez toujours en compte les dispositifs complémentaires fiscalement ou socialement avantageux :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 10px;"><strong>Primes d'intéressement et de participation :</strong> Versées sur un Plan d'Épargne Entreprise (PEE) ou un Plan d'Épargne Retraite (PERCO/PER d'entreprise), ces primes sont exonérées d'impôt sur le revenu et de cotisations sociales (seule la CSG/CRDS à 9,70% reste due).</li>
      <li style="margin-bottom: 10px;"><strong>Titres-Restaurant (Carte Ticket-Restaurant) :</strong> Co-financés par l'employeur entre 50% et 60%, ils représentent un gain net de pouvoir d'achat quotidien non imposable pouvant atteindre 120 à 180 € par mois.</li>
      <li style="margin-bottom: 10px;"><strong>Prise en charge des frais de transport :</strong> L'employeur a l'obligation légale de rembourser au minimum 50% du pass Navigo ou de l'abonnement de transport en commun régional (possibilité de cumul avec le forfait mobilités durables pour le vélo ou le covoiturage jusqu'à 800 € par an).</li>
      <li style="margin-bottom: 10px;"><strong>Indemnités de télétravail :</strong> De nombreuses entreprises accordent une allocation forfaitaire de télétravail (généralement entre 10 € et 50 € par mois) exonérée de charges sociales pour compenser les frais d'électricité et d'aménagement de poste à domicile.</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      6. Grille des salaires médians par secteur d'activité en France en 2026
    </h3>
    <p>
      Pour situer vos prétentions financières sur le marché de l'emploi en France, voici un aperçu des rémunérations brutes annuelles médianes constatées pour les profils qualifiés :
    </p>
    <div style="overflow-x: auto; margin-bottom: 25px;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: white; border: 1px solid #cbd5e1; border-radius: 8px;">
        <thead>
          <tr style="background: #f1f5f9; color: #0f172a; text-align: left;">
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Filière Métier</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Junior (0-2 ans)</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Confirmé (3-5 ans)</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Senior (6+ ans)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Développement Web &amp; Logiciel</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">38 000 € - 44 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">46 000 € - 56 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">60 000 € - 85 000 €</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Ingénierie CVC &amp; Énergie</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">36 000 € - 42 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">44 000 € - 52 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">55 000 € - 72 000 €</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Finance d'Entreprise &amp; Contrôle de Gestion</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">37 000 € - 43 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">45 000 € - 55 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">60 000 € - 80 000 €</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Ressources Humaines &amp; Recrutement</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">32 000 € - 38 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">40 000 € - 48 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">52 000 € - 70 000 €</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Marketing Digital &amp; Communication</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">32 000 € - 37 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">39 000 € - 47 000 €</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">50 000 € - 68 000 €</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      7. Foire aux questions expertes sur le salaire brut et net
    </h3>
    <div style="margin-bottom: 25px;">
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Le SMIC brut et net en 2026 : quel montant pour 35 heures ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">En France, pour un temps plein de 35 heures hebdomadaires (151,67 heures par mois), le SMIC brut mensuel s'établit autour de 1 766,92 €, ce qui correspond à un salaire net mensuel perçu d'environ 1 398,69 € (après déduction d'environ 20,8% de charges sociales salariales pour le niveau SMIC grâce aux dégrèvements spécifiques).</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Comment le prélèvement à la source impacte-t-il mon salaire net en fin de mois ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Le prélèvement à la source n'augmente ni ne diminue vos cotisations sociales. L'employeur applique directement sur votre salaire net imposable le taux personnalisé d'imposition communiqué par la DGFiP (ou le taux neutre par défaut si vous avez opté pour la confidentialité). Le montant versé sur votre compte bancaire est donc le net net, c'est-à-dire déduction faite de votre impôt sur le revenu.</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Quelle est l'incidence d'un 13e mois sur le calcul du brut au net ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Lorsqu'une entreprise accorde un 13e mois, le salaire annuel brut est divisé par 13 ou versé sous forme de prime semestrielle (souvent en juin et décembre). Les cotisations sociales s'appliquent de manière identique sur cette prime, sous réserve du franchissement des tranches de la Sécurité Sociale (Tranches 1 et 2 Agirc-Arrco).</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Pourquoi existe-t-il un écart entre salaire net imposable et salaire net payé ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Le net imposable est généralement supérieur au net payé avant impôt. Cet écart s'explique par la réintégration fiscale de la part patronale de la mutuelle d'entreprise obligatoire, ainsi que par la fraction non déductible de la CSG et de la CRDS (2,90%), qui sont soumises à l'impôt sur le revenu bien que non perçues par le salarié.</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Quels sont les avantages d'un forfait jours pour les cadres ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Le forfait jours (généralement 218 jours travaillés par an) libère le cadre du décompte hebdomadaire des 35 heures. En contrepartie de cette autonomie, le cadre bénéficie de jours de RTT (Réduction du Temps de Travail) annuels (entre 8 et 12 jours selon le calendrier) et d'une rémunération forfaitaire globale prévoyant l'absence de paiement d'heures supplémentaires individuelles.</p>
      </div>
    </div>
  </section>
`;

export const CV_CHECKER_EDITORIAL_HTML = `
  <section class="cv-ats-guide-article" style="margin-top: 40px; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #0f172a; font-size: 26px; font-weight: 800; margin-bottom: 20px; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
      Guide Ultime : Comment Optimiser son CV pour Passer les Robots ATS en 2026
    </h2>

    <p style="font-size: 16px; margin-bottom: 20px;">
      En France, plus de <strong>85% des grandes entreprises</strong>, cabinets de recrutement et ESN utilisent désormais des logiciels d'Applicant Tracking System (ATS) tels que Taleo (Oracle), Workday, Greenhouse, SmartRecruiters, Lever ou Flatchr. Ces systèmes automatisés scannent, analysent syntaxiquement (parsing) et classent les centaines de candidatures reçues avant même qu'un recruteur humain ne pose les yeux sur votre document. Un CV graphiquement splendide mais mal structuré informatiquement risque d'être rejeté dès la première étape par simple incapacité d'analyse algorithmique.
    </p>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      1. Qu'est-ce qu'un ATS et comment fonctionne l'analyse automatisée de CV ?
    </h3>
    <p>
      L'ATS est un progiciel de gestion des candidatures dont le rôle principal est de filtrer et d'ordonner les profils en fonction de leur adéquation sémantique avec l'annonce d'emploi publiée. Lorsqu'un candidat dépose son fichier :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 10px;">
        <strong>L'extraction du texte brut (Parsing) :</strong> L'algorithme convertit le fichier PDF ou Word en données textuelles brutes, en tentant de segmenter les blocs d'informations : identité, coordonnées, expériences professionnelles, diplômes et compétences clés.
      </li>
      <li style="margin-bottom: 10px;">
        <strong>Le croisement des mots-clés (Keyword Matching) :</strong> Le logiciel compare les termes présents sur votre CV avec le corpus sémantique de la fiche de poste (intitulé exact du métier, compétences logicielles, certifications obligatoires, niveau d'études, années d'expérience requises).
      </li>
      <li style="margin-bottom: 10px;">
        <strong>Le calcul d'un score de pertinence (Match Score) :</strong> L'ATS attribue un pourcentage de correspondance (ex: 82%) et génère une liste ordonnée pour le recruteur. Les candidats figurant sous le seuil d'éligibilité (souvent fixé à 70% ou 75%) ne sont généralement jamais auditionnés.
      </li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      2. Les 7 erreurs éliminatoires qui bloquent la lecture de votre CV par les ATS
    </h3>
    <p>
      De nombreux candidats talentueux sont pénalisés par des choix graphiques inadaptés à l'analyse algorithmique. Voici les erreurs les plus courantes à bannir impérativement :
    </p>
    <ol style="padding-left: 24px; margin-bottom: 20px; line-height: 1.8;">
      <li style="margin-bottom: 10px;"><strong>L'utilisation de colonnes multiples et tableaux invisibles :</strong> Les parsers ATS lisent le document de gauche à droite sur toute la largeur de la page. Les mises en page complexes sur 2 ou 3 colonnes entraînent un télescopage désastreux des phrases de colonnes distinctes.</li>
      <li style="margin-bottom: 10px;"><strong>Le placement des coordonnées dans les en-têtes ou pieds de page :</strong> De nombreux systèmes ATS ignorent complètement le contenu situé dans les zones « Header » et « Footer » des fichiers Word ou PDF. Votre e-mail et numéro de téléphone doivent impérativement figurer dans le corps principal du texte.</li>
      <li style="margin-bottom: 10px;"><strong>Les jauges, barres de niveau et graphiques pour les compétences :</strong> Une barre indiquant « 80% en Python » ou « 4 étoiles sur 5 en Gestion de Projet » est totalement invisible pour un robot textuel. Indiquez plutôt textuellement votre niveau : <em>Python (Intermédiaire - Pandas, NumPy, Django)</em>.</li>
      <li style="margin-bottom: 10px;"><strong>Les images de texte ou CV scanné en JPG/PNG :</strong> Si vous enregistrez votre CV sous forme d'image ou si vous insérez des visuels contenant du texte, l'ATS ne verra qu'un document vide. Le texte doit être impérativement sélectionnable et copiable avec la souris.</li>
      <li style="margin-bottom: 10px;"><strong>Les intitulés de sections trop fantaisistes :</strong> Évitez les rubriques du type « Ce qui me fait vibrer » ou « Mon parcours de vie ». Préférez les dénominations standardisées universellement reconnues : <em>Expériences Professionnelles, Formations et Diplômes, Compétences Techniques, Langues</em>.</li>
      <li style="margin-bottom: 10px;"><strong>L'absence des déclinaisons orthographiques et acronymes :</strong> Si l'annonce mentionne « Gestion de la Relation Client », mentionnez à la fois « Gestion de la Relation Client » et l'acronyme universel « CRM » (ex: Salesforce, HubSpot).</li>
      <li style="margin-bottom: 10px;"><strong>L'usage de polices d'écriture exotiques ou non vectorielles :</strong> Privilégiez des typographies système universellement installées (Arial, Calibri, Helvetica, Roboto, Times New Roman) pour garantir un rendu parfait sur n'importe quel serveur distant.</li>
    </ol>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      3. La structure parfaite d'un CV moderne et conforme aux ATS
    </h3>
    <p>
      Pour maximiser votre score ATS tout en conservant une lecture fluide et agréable pour l'œil humain, structurez votre document dans l'ordre suivant :
    </p>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
      <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 10px 0;">Modèle de structure recommandée :</h4>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8;">
        <li><strong>En-tête supérieur :</strong> Nom, Prénom, Numéro de téléphone portable, Adresse électronique professionnelle, Ville de résidence (et mobilité géographique éventuelle), Lien vers profil LinkedIn certifié.</li>
        <li><strong>Titre du CV clair et ciblé :</strong> Doit reprendre mot pour mot l'intitulé du poste ciblé (ex: <em>Chef de Projet Digital &amp; E-commerce CDI</em>).</li>
        <li><strong>Accroche / Profil professionnel (3-4 lignes) :</strong> Synthèse de vos points forts, de vos années d'expérience et de votre valeur ajoutée immédiate pour l'entreprise.</li>
        <li><strong>Compétences clés (Hard Skills &amp; Outils) :</strong> Liste à puces des logiciels, méthodologies (Agile Scrum, Lean), frameworks et certifications professionnelles.</li>
        <li><strong>Expériences Professionnelles (Ordre antéchronologique) :</strong> Pour chaque poste, indiquez l'Intitulé du poste, le Nom de l'employeur, la Ville, les Dates de début et de fin (Mois/Année), suivies de 3 à 5 puces décrivant vos missions avec résultats quantifiés.</li>
        <li><strong>Formations et Certifications :</strong> Diplôme le plus élevé, Établissement, Ville, Année d'obtention.</li>
        <li><strong>Langues étrangères :</strong> Niveau selon le cadre européen (ex: Anglais C1 courant, Espagnol B2 professionnel).</li>
      </ul>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      4. Comment quantifier ses réalisations pour séduire l'ATS et le recruteur
    </h3>
    <p>
      Les recruteurs comme les algorithmes modernes privilégient les verbes d'action précis associés à des indicateurs clés de performance (KPIs). Remplacez les descriptions passives par des formules percutantes :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 8px;"><em>Passif :</em> « Responsable de la gestion des réseaux sociaux. »</li>
      <li style="margin-bottom: 14px; color: #15803d; font-weight: 600;">&rarr; <em>Actif ATS :</em> « Définition de la stratégie éditoriale LinkedIn et Instagram : croissance de la communauté de +45% en 12 mois (15 000 à 21 800 abonnés) et génération de 120 leads qualifiés. »</li>
      <li style="margin-bottom: 8px;"><em>Passif :</em> « Prise en charge du support client. »</li>
      <li style="margin-bottom: 14px; color: #15803d; font-weight: 600;">&rarr; <em>Actif ATS :</em> « Traitement de 45 tickets quotidiens sur Zendesk avec un taux de satisfaction client (CSAT) de 94% et réduction du délai moyen de résolution de 24h à 6h. »</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      5. Tableau comparatif : Formats de fichiers et compatibilité ATS
    </h3>
    <div style="overflow-x: auto; margin-bottom: 25px;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: white; border: 1px solid #cbd5e1; border-radius: 8px;">
        <thead>
          <tr style="background: #f1f5f9; color: #0f172a; text-align: left;">
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Format de Fichier</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Taux de Réussite Parsing</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Préservation Graphique</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Recommandation Officielle</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">PDF Textuel (Vectoriel)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">99 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">100 % (Mise en page figée)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">Recommandé en priorité absolue</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Word Microsoft (.docx)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #15803d; font-weight: bold;">98 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">85 % (Dépend de la version Word)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Excellent format alternatif</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Image JPG / PNG / WebP</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #dc2626; font-weight: bold;">0 % à 15 % (OCR aléatoire)</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">100 %</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1; color: #dc2626; font-weight: bold;">À proscrire totalement</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      6. Checklist d'audit de votre CV en 10 points clés
    </h3>
    <ul style="padding-left: 24px; margin-bottom: 25px; line-height: 1.8;">
      <li>[ ] Le fichier est enregistré en PDF généré à partir de texte éditable (et non scanné).</li>
      <li>[ ] Les coordonnées figurent dans le corps du texte (pas dans l'en-tête ou pied de page).</li>
      <li>[ ] Le titre du CV correspond exactement à l'intitulé du poste recherché.</li>
      <li>[ ] Le document utilise une colonne unique avec une disposition claire de haut en bas.</li>
      <li>[ ] Aucune information essentielle n'est enfermée dans un tableau complexe ou une zone de dessin.</li>
      <li>[ ] Les compétences mentionnent les versions logicielles et les méthodologies associées.</li>
      <li>[ ] Les expériences sont quantifiées avec des chiffres et pourcentages mesurables.</li>
      <li>[ ] Les acronymes techniques sont doublés de leur signification en toutes lettres.</li>
      <li>[ ] La typographie est standardisée (Calibri, Arial, Inter, Roboto).</li>
      <li>[ ] Aucune faute d'orthographe ou de frappe ne subsiste (vérification logicielle et humaine).</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      7. FAQ détaillée sur l'optimisation de CV ATS
    </h3>
    <div style="margin-bottom: 25px;">
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Le texte blanc invisible permet-il de tromper les ATS ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Non, cette technique obsolète (keyword stuffing en police blanche) est désormais détectée par tous les ATS modernes. Elle déclenche un signalement immédiat pour tentative de manipulation et entraîne le rejet automatique du dossier par l'équipe recrutement.</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Quelle longueur idéale pour un CV en France en 2026 ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Pour un profil junior ou intermédiaire (moins de 7 ans d'expérience), le format 1 page reste le standard d'or en France. Pour un profil senior, expert technique ou dirigeant (plus de 8 ans d'expérience), un CV sur 2 pages est parfaitement accepté et souvent indispensable pour détailler des réalisations d'envergure.</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Faut-il mettre une photo sur son CV ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">La photo n'est absolument pas obligatoire selon le droit du travail français afin de lutter contre les discriminations. Si vous choisissez d'en ajouter une, assurez-vous qu'elle soit professionnelle (fond neutre, tenue adaptée, éclairage naturel) et qu'elle n'empiète pas sur la zone textuelle parsée par l'ATS.</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Comment adapter son CV à plusieurs offres différentes ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Conservez un CV « master » complet, puis personnalisez systématiquement le titre du CV, le paragraphe d'accroche et l'ordonnancement de vos compétences clés pour reprendre fidèlement les mots-clés exacts de chaque annonce ciblée.</p>
      </div>
    </div>
  </section>
`;

export const COVER_LETTER_EDITORIAL_HTML = `
  <section class="cover-letter-guide-article" style="margin-top: 40px; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #0f172a; font-size: 26px; font-weight: 800; margin-bottom: 20px; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
      Guide Pratique : Rédiger une Lettre de Motivation Percutante et Moderne en 2026
    </h2>

    <p style="font-size: 16px; margin-bottom: 20px;">
      Contrairement aux idées reçues, la lettre de motivation n'a pas disparu : elle s'est métamorphosée. Les recruteurs ne lisent plus les formules de politesse poussiéreuses du siècle passé ni les pavés insipides copiés-collés d'internet. Aujourd'hui, une bonne lettre de motivation est un <strong>e-mail d'accompagnement concis, personnalisé et stratégique</strong> qui éclaire votre projet professionnel, démontre votre compréhension des défis de l'entreprise et suscite immédiatement l'envie d'ouvrir votre CV.
    </p>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      1. La structure universelle éprouvée : La méthode « Vous - Moi - Nous »
    </h3>
    <p>
      Cette architecture rédactionnelle en trois temps est reconnue par les meilleurs spécialistes du recrutement comme la plus efficace pour capter et retenir l'attention dès les premières secondes de lecture :
    </p>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
      <h4 style="color: #ea580c; font-size: 17px; margin: 0 0 10px 0; font-weight: 700;">1er Paragraphe : Le « VOUS » (L'entreprise et son actualité)</h4>
      <p style="margin-bottom: 15px; color: #334155;">
        Montrez d'emblée que vous connaissez l'entreprise. Faites référence à une actualité récente, un projet d'envergure, une levée de fonds, un lancement de produit ou les valeurs affichées par la marque. Évitez les flagorneries excessives et ciblez précisément le défi auquel votre futur département est confronté.
      </p>

      <h4 style="color: #ea580c; font-size: 17px; margin: 0 0 10px 0; font-weight: 700;">2e Paragraphe : Le « MOI » (Vos compétences et réussites clés)</h4>
      <p style="margin-bottom: 15px; color: #334155;">
        Ne répétez pas la chronologie brute de votre CV. Choisissez une ou deux réalisations emblématiques en lien direct avec les prérequis du poste. Mettez en avant vos compétences transférables, votre méthode de travail et vos accomplissements concrets chiffrés.
      </p>

      <h4 style="color: #ea580c; font-size: 17px; margin: 0 0 10px 0; font-weight: 700;">3e Paragraphe : Le « NOUS » (La synergie future et la valeur partagée)</h4>
      <p style="margin-bottom: 15px; color: #334155;">
        Projetez-vous dans la collaboration. Expliquez en quoi la rencontre de vos savoir-faire avec les objectifs de l'entreprise permettra d'atteindre des résultats probants. Proposez une vision claire de votre contribution aux projets d'équipe.
      </p>

      <h4 style="color: #ea580c; font-size: 17px; margin: 0 0 10px 0; font-weight: 700;">4e Paragraphe : L'Appel à l'action (Call to Action) &amp; Formule de politesse</h4>
      <p style="margin: 0; color: #334155;">
        Sollicitez ouvertement un échange téléphonique ou un entretien sans fausse modestie. Concluez par une formule de politesse contemporaine, respectueuse et sobre.
      </p>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      2. Exemples d'accroches percutantes selon votre profil professionnel
    </h3>
    <p>
      La première phrase est déterminante. Voici des modèles concrets prêts à l'emploi selon votre situation :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 12px;">
        <strong>Pour un profil expérimenté (CDI cadre) :</strong><br>
        <em>« Votre récente ouverture de filiale régionale à Lyon et votre ambition d'accélérer sur le marché B2B font écho à mes 6 années d'expérience en développement commercial grands comptes, au cours desquelles j'ai développé un portefeuille de 2,4 M€ de chiffre d'affaires. C'est avec un vif enthousiasme que je vous propose ma candidature pour le poste de Responsable Commercial Régional. »</em>
      </li>
      <li style="margin-bottom: 12px;">
        <strong>Pour un jeune diplômé ou une recherche d'alternance :</strong><br>
        <em>« Actuellement en dernière année de Master à l'Université Paris-Dauphine spécialité Audit et Contrôle de Gestion, je suis de près l'évolution technologique de votre groupe dans l'automatisation des flux financiers. Intégrer votre équipe financière pour une alternance de 12 mois représente l'opportunité idéale d'allier mes compétences théoriques en normes IFRS à la rigueur opérationnelle de vos clôtures comptables. »</em>
      </li>
      <li style="margin-bottom: 12px;">
        <strong>Pour une reconversion professionnelle :</strong><br>
        <em>« Après 8 ans passés dans la gestion logistique où la rigueur d'organisation, la résolution de crises et l'optimisation des flux étaient mon quotidien, j'ai choisi de mettre cette exigence au service du développement web. Certifié Concepteur Développeur d'Applications, je souhaite apporter à votre équipe technique ma double compétence opérationnelle et logicielle. »</em>
      </li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      3. Les 5 règles de typographie et de mise en page à respecter impérativement
    </h3>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 10px;"><strong>Longueur maximale :</strong> 1 seule page (environ 250 à 350 mots). Si vous dépassez 400 mots, votre lettre ne sera pas lue jusqu'au bout.</li>
      <li style="margin-bottom: 10px;"><strong>Police de caractères :</strong> Alignez la police de votre lettre sur celle de votre CV (Inter, Roboto, Arial, Calibri, taille 10,5 ou 11 pt) avec un interligne aéré de 1,15 ou 1,25.</li>
      <li style="margin-bottom: 10px;"><strong>Objet explicite :</strong> Mentionnez clairement la référence : <em>« Candidature au poste de Chef de Projet IT (Réf: IT-2026-04) - CDI »</em>.</li>
      <li style="margin-bottom: 10px;"><strong>Destinataire identifié :</strong> Prenez le temps de rechercher le nom du responsable du recrutement ou du manager sur LinkedIn pour personnaliser votre interpellation : <em>« Madame Dupont »</em> plutôt qu'un vague <em>« Madame, Monsieur »</em>.</li>
      <li style="margin-bottom: 10px;"><strong>Format d'envoi :</strong> Exportez toujours votre document au format PDF nommé avec professionnalisme : <em>Lettre-Motivation-Prenom-Nom.pdf</em>.</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      4. Tableau récapitulatif des accroches et formules adaptées par secteur
    </h3>
    <div style="overflow-x: auto; margin-bottom: 25px;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: white; border: 1px solid #cbd5e1; border-radius: 8px;">
        <thead>
          <tr style="background: #f1f5f9; color: #0f172a; text-align: left;">
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Secteur d'Activité</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Mots-Clés Stratégiques</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Ton Recommandé</th>
            <th style="padding: 12px; border: 1px solid #cbd5e1;">Exemple d'Accroche Type</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Technologies &amp; Informatique</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Architecture cloud, scalabilité, CI/CD, méthodologie agile</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Direct, technique et pragmatique</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Centré sur la résolution de dette technique et l'accélération des cycles de release.</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Ingénierie &amp; BTP</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Normes HQE, RE2020, gestion de chantier, sécurité des biens</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Rigoureux, orienté conformité et terrain</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Axé sur le respect des délais de livraison et la maîtrise budgétaire des sous-traitants.</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Santé &amp; Médico-social</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Qualité des soins, bientraitance, coordination pluridisciplinaire</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Empathique, dévoué et professionnel</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Valorise la prise en charge personnalisée des patients et la résilience en milieu hospitalier.</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 12px; border: 1px solid #cbd5e1; font-weight: 600;">Commerce &amp; Grande Distribution</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Merchandising, relation client, encaissement, gestion des stocks</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Dynamique, polyvalent et enthousiaste</td>
            <td style="padding: 12px; border: 1px solid #cbd5e1;">Met en avant l'expérience client en point de vente et la fidélisation du panier moyen.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      5. Les formules de politesse modernes à adopter en 2026
    </h3>
    <p>
      Dites adieu aux tournures lourdes du type <em>« Dans l'attente de vous lire, veuillez agréer l'expression de mes salutations distinguées »</em>. Préférez des formulations actuelles et dynamiques :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 8px;"><em>« Disponible rapidement pour échanger de vive voix lors d'un entretien, je vous prie d'agréer, Madame, Monsieur, mes sincères salutations. »</em></li>
      <li style="margin-bottom: 8px;"><em>« Je serais ravi de vous détailler mes motivations lors d'un prochain rendez-vous. Bien cordialement. »</em></li>
      <li style="margin-bottom: 8px;"><em>« Restant à votre entière disposition pour convenir d'une date d'échange, je vous adresse mes cordiales salutations. »</em></li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      6. Foire aux questions : Tout savoir sur la lettre de motivation
    </h3>
    <div style="margin-bottom: 25px;">
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Faut-il envoyer une lettre si l'annonce ne la demande pas expressément ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Si le champ de candidature est facultatif, nous vous recommandons vivement de joindre une courte lettre ou un e-mail d'accompagnement soigné. Cela démontre une motivation supérieure et permet de clarifier des éléments que le CV seul ne peut pas transmettre (disponibilité immédiate, mobilité géographique, passion pour le secteur).</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 14px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Comment expliquer un trou dans son CV dans la lettre ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Inutile de vous justifier longuement. Formulez cette période sous un angle positif en valorisant ce que vous y avez appris : congé sabbatique pour perfectionner une langue étrangère, formation certifiante en autonomie, projet associatif ou bénévolat démontrant des compétences de gestion.</p>
      </div>

      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px;">
        <h4 style="color: #0f172a; font-size: 16px; margin: 0 0 8px 0; font-weight: 700;">Peut-on utiliser l'intelligence artificielle pour générer sa lettre ?</h4>
        <p style="margin: 0; color: #475569; font-size: 14px;">Notre générateur en ligne utilise des modèles éprouvés rédigés par des recruteurs français. L'outil vous fournit une structure parfaite et des formulations élégantes. Veillez toujours à relire et à ajouter vos anecdotes personnelles authentiques pour rendre votre candidature unique et mémorable.</p>
      </div>
    </div>
  </section>
`;

export const INTERVIEW_SIMULATOR_EDITORIAL_HTML = `
  <section class="interview-guide-article" style="margin-top: 40px; color: #1e293b; line-height: 1.8;">
    <h2 style="color: #0f172a; font-size: 26px; font-weight: 800; margin-bottom: 20px; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">
      Guide Complet : Réussir son Entretien d'Embauche grâce à la Méthode STAR
    </h2>

    <p style="font-size: 16px; margin-bottom: 20px;">
      Décrocher un entretien d'embauche est une victoire d'étape capitale : cela prouve que vos compétences techniques et votre parcours professionnel ont validé les critères requis sur le CV. Lors de l'entretien physique ou en visioconférence, l'enjeu se déplace sur vos <strong>qualités relationnelles (Soft Skills)</strong>, votre capacité de communication, votre gestion des situations complexes et l'adéquation de votre personnalité avec la culture de l'entreprise.
    </p>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      1. Décrypter la méthode STAR : L'arme secrète des entretiens comportementaux
    </h3>
    <p>
      La méthode <strong>STAR</strong> est la technique de structuration de réponse standardisée mondialement plébiscitée par les recruteurs, notamment chez Amazon, Google, les banques d'affaires et les cabinets de conseil. Elle se décompose en quatre étapes chronologiques claires :
    </p>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
      <p style="margin-bottom: 12px;"><strong>S - Situation (Le contexte) :</strong> Plantez le décor en quelques phrases courtes. Quelle était l'entreprise, le projet, l'environnement et l'enjeu de départ ? (Ex: <em>« Lors de mon précédent poste chez X, notre équipe a dû faire face au départ inattendu du chef de projet à trois semaines du lancement d'une nouvelle application mobile. »</em>)</p>
      <p style="margin-bottom: 12px;"><strong>T - Tâche (Le défi à surmonter) :</strong> Quelle était votre responsabilité personnelle directe dans ce contexte ? Quel objectif précis deviez-vous atteindre ? (Ex: <em>« Ma mission consistait à reprendre le pilotage des 5 développeurs et à garantir la livraison sans bug à la date convenue avec la direction. »</em>)</p>
      <p style="margin-bottom: 12px;"><strong>A - Action (Ce que vous avez concrètement fait) :</strong> C'est la partie la plus importante (60% de votre temps de parole). Détaillez les mesures précises prises, les outils déployés, vos arbitrages et votre communication. Dites toujours « JE » et non « ON ». (Ex: <em>« J'ai réorganisé les priorités en mêlée quotidienne de 15 minutes, identifié les 3 fonctionnalités bloquantes et réalloué les ressources techniques pour lever les goulots d'étranglement. »</em>)</p>
      <p style="margin: 0;"><strong>R - Résultat (L'impact mesurable) :</strong> Concluez impérativement par des données chiffrées et les enseignements tirés. (Ex: <em>« L'application a été déployée avec seulement 24 heures de décalage, enregistrant 10 000 téléchargements la première semaine avec une note moyenne de 4,7/5 sur l'App Store. »</em>)</p>
    </div>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      2. Comment déjouer les questions pièges les plus fréquentes
    </h3>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 12px;">
        <strong>« Parlez-moi de vous » :</strong> Ne récitez pas votre CV par cœur. Présentez un pitch dynamique de 2 minutes : qui vous êtes professionnellement, vos deux compétences majeures illustrées par un exemple marquant, et pourquoi ce poste précis est la suite logique évidente de votre parcours.
      </li>
      <li style="margin-bottom: 12px;">
        <strong>« Quels sont vos défauts / axes d'amélioration ? » :</strong> Bannissez les faux défauts (« Je suis trop perfectionniste » ou « Je travaille trop »). Choisissez un vrai point d'amélioration non critique pour le poste (ex: prise de parole devant de très grands auditoires ou difficulté initiale à déléguer) et expliquez immédiatement l'exercice, la formation ou les outils quotidiens que vous utilisez pour progresser.
      </li>
      <li style="margin-bottom: 12px;">
        <strong>« Pourquoi vous et pas un autre candidat ? » :</strong> Mettez en avant l'adéquation parfaite entre vos compétences vérifiées, votre enthousiasme sincère pour les défis de l'entreprise et votre capacité d'intégration rapide au sein du collectif.
      </li>
      <li style="margin-bottom: 12px;">
        <strong>« Pourquoi quittez-vous votre entreprise actuelle ? » :</strong> Restez toujours positif et tourné vers l'avenir. Ne critiquez jamais votre employeur précédent. Mettez l'accent sur votre soif de nouveaux apprentissages, l'envie d'élargir votre champ de responsabilités ou l'attrait pour le projet innovant de la nouvelle entreprise.
      </li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      3. Maîtriser la communication non-verbale et la gestion du stress
    </h3>
    <p>
      Plus de 50% de l'impression laissée lors d'un entretien dépend de votre posture corporelle et de votre attitude générale :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 10px;"><strong>Le regard :</strong> Maintenez un contact visuel bienveillant et régulier avec l'ensemble des recruteurs présents dans la salle sans fixer avec insistance. En visio, regardez directement l'objectif de la caméra (et non l'écran) lorsque vous prenez la parole.</li>
      <li style="margin-bottom: 10px;"><strong>La respiration et le débit :</strong> Prenez une inspiration profonde par le nez avant de répondre à une question complexe. Marquez de courtes pauses délibérées de 2 secondes : le silence donne du poids à vos arguments et démontre votre calme olympien.</li>
      <li style="margin-bottom: 10px;"><strong>La posture assise :</strong> Tenez-vous droit sans être rigide, légèrement penché vers l'avant pour signifier votre intérêt actif. Gardez les mains ouvertes et visibles sur la table.</li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      4. Les questions intelligentes à poser au recruteur en fin d'entretien
    </h3>
    <p>
      Ne répondez jamais « Non, je n'ai pas de question ». Poser des questions pertinentes démontre votre curiosité intellectuelle et votre posture de professionnel engagé :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 20px; list-style-type: disc;">
      <li style="margin-bottom: 8px;"><em>« Quels seront les objectifs prioritaires et les critères de réussite des six premiers mois à ce poste ? »</em></li>
      <li style="margin-bottom: 8px;"><em>« Comment décririez-vous le style de management et l'ambiance au sein de l'équipe que je serais amené à rejoindre ? »</em></li>
      <li style="margin-bottom: 8px;"><em>« Quelles sont les opportunités de formation continue et d'évolution professionnelle interne à moyen terme ? »</em></li>
      <li style="margin-bottom: 8px;"><em>« Quelles sont les prochaines étapes de votre processus de recrutement et quand puis-je espérer un retour de votre part ? »</em></li>
    </ul>

    <h3 style="color: #0f172a; font-size: 20px; font-weight: 700; margin-top: 30px; margin-bottom: 14px;">
      5. Le rituel gagnant après l'entretien : L'e-mail de remerciement
    </h3>
    <p>
      Moins de 20% des candidats prennent la peine d'envoyer un message post-entretien. C'est pourtant une opportunité en or de faire la différence :
    </p>
    <ul style="padding-left: 24px; margin-bottom: 25px; list-style-type: disc;">
      <li style="margin-bottom: 8px;"><strong>Le timing parfait :</strong> Envoyez votre message dans les 24 heures suivant l'échange (au plus tard le lendemain matin).</li>
      <li style="margin-bottom: 8px;"><strong>Le contenu :</strong> Remerciez chaleureusement vos interlocuteurs pour leur accueil, réaffirmez votre vif intérêt pour les missions abordées, et rebondissez brièvement sur un point technique ou une idée partagée durant la discussion.</li>
    </ul>
  </section>
`;
