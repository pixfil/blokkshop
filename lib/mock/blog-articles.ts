// ============================================================
// MOCK BLOG ARTICLES — À supprimer une fois Shopify connecté
// ============================================================

import type { Article } from "lib/shopify/types";

export const MOCK_ARTICLES: Article[] = [
  {
    id: "mock-1",
    handle: "guide-choisir-elingues-textile",
    title: "Guide : comment choisir ses élingues textiles",
    excerpt:
      "CMU, facteur de mode, angles d'élingage… Tout ce qu'il faut savoir pour sélectionner l'élingue textile adaptée à votre chantier.",
    excerptHtml:
      "<p>CMU, facteur de mode, angles d'élingage… Tout ce qu'il faut savoir pour sélectionner l'élingue textile adaptée à votre chantier.</p>",
    content: "",
    contentHtml: `
      <h2>Comprendre la CMU</h2>
      <p>La Charge Maximale d'Utilisation (CMU) est la charge maximale qu'une élingue peut supporter en utilisation normale. Elle est toujours indiquée sur l'étiquette du produit et dépend du mode d'élingage utilisé.</p>
      <h2>Les facteurs de mode d'élingage</h2>
      <p>Selon la configuration de levage, la capacité de l'élingue varie :</p>
      <ul>
        <li><strong>Levage droit</strong> — facteur 1 : la CMU nominale s'applique</li>
        <li><strong>Panier (choke)</strong> — facteur 0,8 : la CMU est réduite de 20%</li>
        <li><strong>Deux brins à 90°</strong> — facteur 1,4 : la charge est répartie</li>
      </ul>
      <h2>Code couleur normalisé</h2>
      <p>Les élingues textiles suivent un code couleur européen normé (EN 1492-1) pour identifier rapidement la CMU :</p>
      <ul>
        <li><strong>Violet</strong> — 1 tonne</li>
        <li><strong>Vert</strong> — 2 tonnes</li>
        <li><strong>Jaune</strong> — 3 tonnes</li>
        <li><strong>Gris</strong> — 4 tonnes</li>
        <li><strong>Rouge</strong> — 5 tonnes</li>
        <li><strong>Marron</strong> — 6 tonnes</li>
        <li><strong>Bleu</strong> — 8 tonnes</li>
        <li><strong>Orange</strong> — 10 tonnes et plus</li>
      </ul>
      <h2>Critères de choix</h2>
      <p>Pour choisir la bonne élingue, prenez en compte : le poids de la charge, l'angle d'élingage, l'environnement (température, produits chimiques), et la fréquence d'utilisation. En cas de doute, notre équipe technique est disponible pour vous conseiller.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1200&q=80",
      altText: "Élingues textiles colorées sur un chantier",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Guide : comment choisir ses élingues textiles | Rigging Shop",
      description:
        "CMU, facteur de mode, code couleur… Le guide complet pour bien choisir vos élingues textiles de levage.",
    },
    publishedAt: "2025-12-10T09:00:00Z",
    category: "Guides techniques",
    tags: ["élingues", "textile", "CMU", "levage"],
  },
  {
    id: "mock-2",
    handle: "normes-levage-ce-en-2025",
    title: "Normes de levage CE & EN : ce qui change en 2025",
    excerpt:
      "Tour d'horizon des évolutions réglementaires européennes pour le matériel de levage et de rigging en 2025.",
    excerptHtml:
      "<p>Tour d'horizon des évolutions réglementaires européennes pour le matériel de levage et de rigging en 2025.</p>",
    content: "",
    contentHtml: `
      <h2>Un cadre réglementaire en constante évolution</h2>
      <p>Les normes européennes encadrant le matériel de levage sont régulièrement mises à jour pour intégrer les retours d'expérience du terrain et les avancées technologiques. 2025 apporte son lot de modifications qu'il est essentiel de connaître.</p>
      <h2>EN 1492 — Élingues textiles</h2>
      <p>La norme EN 1492 a été révisée pour renforcer les exigences de traçabilité. Chaque élingue doit désormais porter une étiquette RFID ou un QR code permettant d'accéder à l'historique complet : date de fabrication, essais de charge, inspections périodiques.</p>
      <h2>EN 818 — Chaînes de levage</h2>
      <p>Les tolérances dimensionnelles ont été resserrées et un nouveau grade (Grade 120) fait son apparition, offrant un rapport résistance/poids encore meilleur que le Grade 100 actuel.</p>
      <h2>Marquage CE — Nouvelles obligations</h2>
      <p>Le marquage CE intègre désormais une déclaration de performance environnementale. Les fabricants doivent communiquer l'empreinte carbone de leurs produits, un pas vers une industrie du levage plus responsable.</p>
      <h2>Ce que ça change pour vous</h2>
      <p>En tant que professionnel, assurez-vous que votre matériel porte bien les nouvelles mentions obligatoires lors de vos prochains achats. Chez Rigging Shop, l'ensemble de notre catalogue est déjà conforme aux dernières révisions.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=80",
      altText: "Équipement de levage industriel certifié",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Normes de levage CE & EN 2025 | Rigging Shop",
      description:
        "Découvrez les évolutions des normes EN 1492, EN 818 et du marquage CE pour le matériel de levage en 2025.",
    },
    publishedAt: "2025-11-22T10:30:00Z",
    category: "Normes & Certifications",
    tags: ["normes", "CE", "EN 1492", "EN 818", "réglementation"],
  },
  {
    id: "mock-3",
    handle: "securite-accroche-structures-spectacle",
    title: "Sécurité des accroches sur structures de spectacle",
    excerpt:
      "Points d'ancrage, inspection visuelle, calcul de charges : les bonnes pratiques pour des accroches sûres sur vos structures scéniques.",
    excerptHtml:
      "<p>Points d'ancrage, inspection visuelle, calcul de charges : les bonnes pratiques pour des accroches sûres sur vos structures scéniques.</p>",
    content: "",
    contentHtml: `
      <h2>L'accroche : un maillon critique</h2>
      <p>Dans le spectacle vivant, chaque point d'accroche supporte des charges suspendues au-dessus du public. Une défaillance peut avoir des conséquences dramatiques. La rigueur dans le choix et l'inspection du matériel est non négociable.</p>
      <h2>Inspection visuelle avant chaque utilisation</h2>
      <p>Avant chaque montage, inspectez systématiquement :</p>
      <ul>
        <li>L'état des manilles : pas de déformation, goupille en place</li>
        <li>Les élingues : pas de coupure, d'abrasion excessive ou de brûlure</li>
        <li>Les connecteurs : fonctionnement correct du verrouillage</li>
        <li>Les points d'ancrage de la structure : pas de corrosion ni de fissure</li>
      </ul>
      <h2>Calcul de charge</h2>
      <p>Toujours appliquer un coefficient de sécurité minimum de 8:1 pour les charges suspendues au-dessus du public (recommandation ESTA/PLASA). Ne jamais se fier à une estimation visuelle du poids.</p>
      <h2>Documentation</h2>
      <p>Chaque installation doit faire l'objet d'un plan de rigging documenté : position des points, charges par point, matériel utilisé avec ses numéros de série. Ce document est votre assurance en cas de contrôle ou d'incident.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80",
      altText: "Structure de scène avec points d'accroche",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Sécurité des accroches spectacle | Rigging Shop",
      description:
        "Bonnes pratiques pour sécuriser vos accroches sur structures de spectacle : inspection, calcul de charges, documentation.",
    },
    publishedAt: "2025-10-15T14:00:00Z",
    category: "Sécurité",
    tags: ["sécurité", "spectacle", "accroche", "inspection"],
  },
  {
    id: "mock-4",
    handle: "entretien-manilles-lyre-droite",
    title: "Entretien des manilles : lyre vs droite, quel choix ?",
    excerpt:
      "Manille lyre ou manille droite ? Comparatif, cas d'usage et conseils d'entretien pour prolonger la durée de vie de vos accessoires de levage.",
    excerptHtml:
      "<p>Manille lyre ou manille droite ? Comparatif, cas d'usage et conseils d'entretien pour prolonger la durée de vie de vos accessoires de levage.</p>",
    content: "",
    contentHtml: `
      <h2>Manille lyre vs manille droite</h2>
      <p>Le choix entre manille lyre et manille droite dépend de votre application :</p>
      <ul>
        <li><strong>Manille droite (Dee shackle)</strong> — Idéale pour les efforts en ligne. Son corps étroit passe facilement dans les mailles de chaîne. Usage privilégié : connexion chaîne-à-chaîne.</li>
        <li><strong>Manille lyre (Bow shackle)</strong> — Son corps plus large accepte plusieurs élingues ou un effort multi-directionnel. Usage privilégié : connexion de plusieurs brins, accroche sur structure.</li>
      </ul>
      <h2>Axes à vis vs axes boulonnés</h2>
      <p>L'axe à vis (manille de gréement) convient aux applications temporaires avec montage/démontage fréquent. L'axe boulonné avec goupille est obligatoire pour les installations permanentes ou critiques : il empêche tout dévissage accidentel.</p>
      <h2>Conseils d'entretien</h2>
      <p>Pour prolonger la durée de vie de vos manilles :</p>
      <ul>
        <li>Nettoyez après chaque utilisation en extérieur (sel, sable, humidité)</li>
        <li>Graissez le filetage de l'axe régulièrement</li>
        <li>Stockez dans un endroit sec, à l'abri des intempéries</li>
        <li>Remplacez immédiatement toute manille présentant une déformation, même légère</li>
      </ul>
      <h2>Quand remplacer ?</h2>
      <p>Une manille doit être mise au rebut si l'ouverture de la gorge a augmenté de plus de 10% par rapport à la cote nominale, si l'axe présente un jeu excessif, ou si des signes de corrosion profonde sont visibles.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1200&q=80",
      altText: "Manilles de levage professionnelles",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Entretien des manilles lyre et droite | Rigging Shop",
      description:
        "Manille lyre ou droite ? Guide comparatif et conseils d'entretien pour vos accessoires de levage.",
    },
    publishedAt: "2025-09-28T08:15:00Z",
    category: "Matériel",
    tags: ["manilles", "entretien", "accessoires", "levage"],
  },
  {
    id: "mock-5",
    handle: "moteurs-levage-spectacle-guide-achat",
    title: "Moteurs de levage pour le spectacle : guide d'achat",
    excerpt:
      "Chain hoists, capacités, vitesses, normes D8+ : tout comprendre pour bien choisir son moteur de levage scénique.",
    excerptHtml:
      "<p>Chain hoists, capacités, vitesses, normes D8+ : tout comprendre pour bien choisir son moteur de levage scénique.</p>",
    content: "",
    contentHtml: `
      <h2>Pourquoi un moteur « spectacle » ?</h2>
      <p>Les moteurs de levage pour le spectacle (chain hoists) se distinguent des palans industriels classiques par plusieurs caractéristiques essentielles : un frein de sécurité secondaire, une vitesse de levage adaptée (souvent 4 m/min), et une conception pensée pour les charges suspendues au-dessus des personnes.</p>
      <h2>La norme D8+</h2>
      <p>La norme D8+ (anciennement BGV-D8+) définit les exigences spécifiques aux appareils de levage utilisés dans le spectacle. Elle impose notamment un double frein indépendant, un coefficient de sécurité renforcé et des inspections périodiques par un organisme agréé.</p>
      <h2>Critères de sélection</h2>
      <ul>
        <li><strong>Capacité</strong> — De 250 kg à 2 tonnes selon les besoins. Prévoyez toujours une marge : un moteur 1T pour une charge de 500 kg travaillera en sécurité et durera plus longtemps.</li>
        <li><strong>Vitesse</strong> — Simple ou double vitesse. La double vitesse permet un positionnement précis à basse vitesse.</li>
        <li><strong>Course de chaîne</strong> — Adaptez la longueur de chaîne à la hauteur de votre lieu : 12 m, 18 m, 24 m standards.</li>
        <li><strong>Alimentation</strong> — 400V triphasé en standard. Vérifiez la disponibilité de l'alimentation sur vos lieux de prestation.</li>
      </ul>
      <h2>Notre sélection</h2>
      <p>Rigging Shop propose des moteurs de levage des principales marques du secteur, tous conformes D8+ et livrés avec leur certificat de conformité. N'hésitez pas à nous consulter pour un devis adapté à votre parc.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1200&q=80",
      altText: "Moteur de levage scénique en action",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Guide d'achat moteurs de levage spectacle | Rigging Shop",
      description:
        "Chain hoists pour le spectacle : capacités, norme D8+, critères de choix. Le guide complet par Rigging Shop.",
    },
    publishedAt: "2025-09-05T11:00:00Z",
    category: "Guides techniques",
    tags: ["moteurs", "chain hoist", "spectacle", "D8+"],
  },
  {
    id: "mock-6",
    handle: "checklist-inspection-materiel-levage",
    title: "Checklist : inspection périodique du matériel de levage",
    excerpt:
      "Fréquence, points de contrôle, documentation : la checklist complète pour vos inspections périodiques obligatoires.",
    excerptHtml:
      "<p>Fréquence, points de contrôle, documentation : la checklist complète pour vos inspections périodiques obligatoires.</p>",
    content: "",
    contentHtml: `
      <h2>Pourquoi inspecter régulièrement ?</h2>
      <p>L'inspection périodique du matériel de levage est une obligation légale (directive machines 2006/42/CE) et une nécessité de sécurité. Un matériel défectueux non détecté peut entraîner des accidents graves.</p>
      <h2>Fréquences recommandées</h2>
      <ul>
        <li><strong>Avant chaque utilisation</strong> — Inspection visuelle rapide par l'utilisateur</li>
        <li><strong>Tous les 3 mois</strong> — Inspection approfondie par une personne compétente</li>
        <li><strong>Tous les 12 mois</strong> — Vérification générale périodique (VGP) par un organisme agréé</li>
      </ul>
      <h2>Points de contrôle — Élingues</h2>
      <ul>
        <li>Étiquette lisible avec CMU et n° de série</li>
        <li>Pas de coupure, brûlure, abrasion ou déformation</li>
        <li>Coutures intactes (élingues textiles)</li>
        <li>Pas de corrosion (élingues câble/chaîne)</li>
      </ul>
      <h2>Points de contrôle — Manilles & connecteurs</h2>
      <ul>
        <li>Pas de déformation visible</li>
        <li>Axe non usé, filetage en bon état</li>
        <li>Goupille présente et intacte (axes boulonnés)</li>
        <li>Marquage CMU lisible</li>
      </ul>
      <h2>Documentation</h2>
      <p>Chaque inspection doit être consignée dans un registre : date, matériel inspecté (avec n° de série), résultat, nom de l'inspecteur. Ce registre doit être conservé et présenté en cas de contrôle.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80",
      altText: "Inspection de matériel de levage",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Checklist inspection matériel de levage | Rigging Shop",
      description:
        "Checklist complète pour l'inspection périodique de votre matériel de levage : élingues, manilles, connecteurs.",
    },
    publishedAt: "2025-08-18T07:30:00Z",
    category: "Sécurité",
    tags: ["inspection", "sécurité", "VGP", "maintenance"],
  },
  {
    id: "mock-7",
    handle: "cables-acier-composition-et-usure",
    title: "Câbles acier : comprendre leur composition et détecter l'usure",
    excerpt:
      "Âme textile ou métallique, torons, pas de câblage… Décryptage de la structure d'un câble acier et des signes d'usure à surveiller.",
    excerptHtml:
      "<p>Âme textile ou métallique, torons, pas de câblage… Décryptage de la structure d'un câble acier et des signes d'usure à surveiller.</p>",
    content: "",
    contentHtml: `
      <h2>Anatomie d'un câble acier</h2>
      <p>Un câble acier de levage se compose de fils élémentaires torsadés en torons, eux-mêmes enroulés autour d'une âme centrale. L'âme peut être textile (plus souple) ou métallique (plus résistante à l'écrasement).</p>
      <h2>Types de construction courantes</h2>
      <ul>
        <li><strong>6×19</strong> — Bon compromis flexibilité/résistance, usage général</li>
        <li><strong>6×36</strong> — Très flexible, idéal pour les palans et treuils</li>
        <li><strong>6×7</strong> — Rigide, résiste bien à l'abrasion, haubans et suspentes</li>
      </ul>
      <h2>Signes d'usure à surveiller</h2>
      <p>Un câble acier doit être remplacé dès que l'un de ces critères est atteint :</p>
      <ul>
        <li>Fils cassés visibles (nombre max par pas de câblage selon norme)</li>
        <li>Réduction de diamètre supérieure à 10%</li>
        <li>Déformation (coude, nœud, aplatissement)</li>
        <li>Corrosion importante ou piqûres profondes</li>
        <li>Dommage thermique (changement de couleur, fusion)</li>
      </ul>
      <h2>Stockage et manipulation</h2>
      <p>Évitez les pliages à faible rayon, graissez régulièrement, et stockez à l'abri de l'humidité. Un câble bien entretenu dure significativement plus longtemps qu'un câble négligé.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1200&q=80",
      altText: "Câbles acier de levage en gros plan",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Câbles acier : composition et usure | Rigging Shop",
      description:
        "Comprendre la structure d'un câble acier et détecter les signes d'usure pour garantir la sécurité de vos opérations de levage.",
    },
    publishedAt: "2025-08-02T09:00:00Z",
    category: "Guides techniques",
    tags: ["câbles", "acier", "usure", "maintenance"],
  },
  {
    id: "mock-8",
    handle: "reglementation-travail-en-hauteur-2025",
    title: "Réglementation travail en hauteur : les obligations 2025",
    excerpt:
      "EPI, formation, plan de prévention : rappel des obligations légales pour le travail en hauteur en France.",
    excerptHtml:
      "<p>EPI, formation, plan de prévention : rappel des obligations légales pour le travail en hauteur en France.</p>",
    content: "",
    contentHtml: `
      <h2>Cadre légal</h2>
      <p>Le travail en hauteur est l'une des premières causes d'accidents graves et mortels sur les chantiers. La réglementation française impose des mesures strictes pour protéger les travailleurs.</p>
      <h2>Obligations de l'employeur</h2>
      <ul>
        <li><strong>Évaluation des risques</strong> — Intégrer le risque de chute dans le Document Unique</li>
        <li><strong>Protection collective prioritaire</strong> — Garde-corps, filets, échafaudages avant tout EPI</li>
        <li><strong>Formation</strong> — Former les salariés à l'utilisation des équipements et aux gestes de sécurité</li>
        <li><strong>Vérification du matériel</strong> — Contrôle annuel obligatoire des EPI antichute</li>
      </ul>
      <h2>Les EPI antichute</h2>
      <p>Quand la protection collective est impossible, les EPI antichute prennent le relais : harnais (EN 361), longes (EN 354/355), antichutes à rappel automatique (EN 360), et points d'ancrage (EN 795).</p>
      <h2>Durée de vie des EPI textiles</h2>
      <p>Les fabricants recommandent généralement une durée de vie de 10 ans maximum pour les EPI textiles, avec une mise en service dans les 5 ans suivant la fabrication. Après une chute, le matériel doit être immédiatement retiré du service.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
      altText: "Travailleur en hauteur avec harnais de sécurité",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Réglementation travail en hauteur 2025 | Rigging Shop",
      description:
        "Les obligations légales 2025 pour le travail en hauteur : EPI, formation, plan de prévention.",
    },
    publishedAt: "2025-07-15T08:00:00Z",
    category: "Normes & Certifications",
    tags: ["hauteur", "EPI", "réglementation", "harnais"],
  },
  {
    id: "mock-9",
    handle: "palans-manuels-vs-electriques",
    title: "Palans manuels vs électriques : lequel choisir ?",
    excerpt:
      "Palan à chaîne manuel ou électrique ? Comparatif détaillé pour faire le bon choix selon vos besoins de levage.",
    excerptHtml:
      "<p>Palan à chaîne manuel ou électrique ? Comparatif détaillé pour faire le bon choix selon vos besoins de levage.</p>",
    content: "",
    contentHtml: `
      <h2>Palan manuel à chaîne</h2>
      <p>Le palan manuel est la solution la plus économique et la plus polyvalente pour les levages occasionnels. Aucune alimentation électrique requise, il peut être utilisé n'importe où, y compris dans des environnements ATEX.</p>
      <h2>Palan électrique à chaîne</h2>
      <p>Le palan électrique s'impose dès que les levages sont fréquents ou que les charges sont importantes. Il réduit la fatigue de l'opérateur et augmente considérablement la productivité.</p>
      <h2>Tableau comparatif</h2>
      <ul>
        <li><strong>Coût</strong> — Manuel : €€ | Électrique : €€€€</li>
        <li><strong>Capacité</strong> — Manuel : 0,5 à 10 T | Électrique : 0,125 à 50 T</li>
        <li><strong>Vitesse</strong> — Manuel : lente | Électrique : jusqu'à 8 m/min</li>
        <li><strong>Maintenance</strong> — Manuel : minimale | Électrique : périodique</li>
        <li><strong>Environnement</strong> — Manuel : universel | Électrique : nécessite alimentation</li>
      </ul>
      <h2>Notre recommandation</h2>
      <p>Pour un atelier avec usage quotidien, le palan électrique est un investissement rapidement rentabilisé. Pour les interventions ponctuelles sur chantier, le palan manuel reste le choix pragmatique.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=1200&q=80",
      altText: "Palan à chaîne dans un atelier industriel",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Palans manuels vs électriques | Rigging Shop",
      description:
        "Comparatif palans manuels et électriques : coût, capacité, vitesse. Guide pour choisir le bon palan.",
    },
    publishedAt: "2025-07-01T10:00:00Z",
    category: "Matériel",
    tags: ["palans", "électrique", "manuel", "comparatif"],
  },
  {
    id: "mock-10",
    handle: "rigging-shop-partenaire-salon-prolight-2025",
    title: "Rigging Shop partenaire du salon Prolight+Sound 2025",
    excerpt:
      "Retrouvez Rigging Shop au salon Prolight+Sound de Francfort : démonstrations, nouveautés et rencontres avec notre équipe technique.",
    excerptHtml:
      "<p>Retrouvez Rigging Shop au salon Prolight+Sound de Francfort : démonstrations, nouveautés et rencontres avec notre équipe technique.</p>",
    content: "",
    contentHtml: `
      <h2>Prolight+Sound 2025</h2>
      <p>Le salon international Prolight+Sound se tient du 25 au 28 mars 2025 à Francfort. C'est le rendez-vous incontournable de l'industrie du spectacle, de l'événementiel et de l'installation.</p>
      <h2>Notre présence</h2>
      <p>Cette année, Rigging Shop est partenaire officiel de l'espace Rigging & Trussing. Venez découvrir nos dernières références et échanger avec notre équipe technique sur le stand B42, Hall 12.0.</p>
      <h2>Au programme</h2>
      <ul>
        <li>Démonstrations live de nos solutions de levage</li>
        <li>Présentation des nouveautés catalogue 2025</li>
        <li>Ateliers pratiques : inspection et maintenance du matériel</li>
        <li>Offres spéciales salon réservées aux visiteurs</li>
      </ul>
      <h2>Prenez rendez-vous</h2>
      <p>Pour planifier votre visite et bénéficier d'un créneau dédié avec nos techniciens, contactez-nous par email ou téléphone. Nous avons hâte de vous retrouver à Francfort !</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
      altText: "Salon professionnel Prolight+Sound",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Rigging Shop au salon Prolight+Sound 2025 | Rigging Shop",
      description:
        "Retrouvez Rigging Shop au salon Prolight+Sound de Francfort : démonstrations, nouveautés catalogue et rencontres.",
    },
    publishedAt: "2025-06-20T12:00:00Z",
    category: "Actualités",
    tags: ["salon", "Prolight+Sound", "événement", "2025"],
  },
  {
    id: "mock-11",
    handle: "protection-contre-aretes-vives-elingage",
    title: "Protection contre les arêtes vives lors de l'élingage",
    excerpt:
      "Protège-angles, manchons, gaines : les solutions pour protéger vos élingues des arêtes vives et prolonger leur durée de vie.",
    excerptHtml:
      "<p>Protège-angles, manchons, gaines : les solutions pour protéger vos élingues des arêtes vives et prolonger leur durée de vie.</p>",
    content: "",
    contentHtml: `
      <h2>Le danger des arêtes vives</h2>
      <p>Lors d'opérations de levage, les arêtes vives de la charge sont l'ennemi numéro un des élingues. Un contact direct peut couper une élingue textile en quelques secondes sous tension, avec des conséquences potentiellement catastrophiques.</p>
      <h2>Les solutions de protection</h2>
      <ul>
        <li><strong>Protège-angles</strong> — En polyuréthane ou acier, ils se positionnent entre l'élingue et l'arête. Solution la plus courante et la plus efficace.</li>
        <li><strong>Manchons de protection</strong> — Gaines en PVC ou polyester qui enveloppent l'élingue sur toute sa longueur. Idéal pour les élingues utilisées régulièrement sur des charges abrasives.</li>
        <li><strong>Élingues à protection intégrée</strong> — Certaines élingues intègrent un renfort sur la zone de contact. Plus coûteuses mais très pratiques pour les usages intensifs.</li>
      </ul>
      <h2>Bonnes pratiques</h2>
      <p>Vérifiez systématiquement la présence de protections avant chaque levage. Un protège-angle oublié peut coûter bien plus cher que le prix de l'accessoire lui-même.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1590846083693-f23fdede3a7e?w=1200&q=80",
      altText: "Protection d'élingue contre arête vive",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Protection contre les arêtes vives en élingage | Rigging Shop",
      description:
        "Protège-angles, manchons, gaines : protégez vos élingues des arêtes vives et prolongez leur durée de vie.",
    },
    publishedAt: "2025-06-05T09:30:00Z",
    category: "Sécurité",
    tags: ["élingues", "protection", "arêtes vives", "sécurité"],
  },
  {
    id: "mock-12",
    handle: "nouveautes-catalogue-printemps-2025",
    title: "Nouveautés catalogue printemps 2025",
    excerpt:
      "Découvrez les derniers produits ajoutés à notre catalogue : manilles haute résistance, élingues nouvelle génération et accessoires innovants.",
    excerptHtml:
      "<p>Découvrez les derniers produits ajoutés à notre catalogue : manilles haute résistance, élingues nouvelle génération et accessoires innovants.</p>",
    content: "",
    contentHtml: `
      <h2>Manilles Grade 100 forgées</h2>
      <p>Notre nouvelle gamme de manilles Grade 100 forgées à chaud offre un rapport CMU/poids exceptionnel. Disponibles de 1,5 T à 31,5 T, elles sont livrées avec certificat matière individuel et marquage laser.</p>
      <h2>Élingues textiles haute performance</h2>
      <p>Nos élingues textiles nouvelle génération intègrent un fil traceur RFID permettant une traçabilité complète via notre application mobile. Conformes EN 1492-1 et EN 1492-2, elles existent en version plate ou ronde.</p>
      <h2>Palans compacts</h2>
      <p>Nouvelle série de palans électriques à chaîne ultra-compacts : 30% plus légers que la génération précédente, ils s'intègrent parfaitement dans les espaces restreints tout en conservant des capacités de 250 kg à 2 tonnes.</p>
      <h2>Disponibilité</h2>
      <p>Toutes ces nouveautés sont disponibles sur commande avec un délai de livraison de 48h pour les produits en stock. Contactez notre équipe commerciale pour les tarifs et les disponibilités.</p>
    `,
    image: {
      url: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
      altText: "Nouveaux produits de levage et rigging",
      width: 1200,
      height: 675,
    },
    seo: {
      title: "Nouveautés catalogue printemps 2025 | Rigging Shop",
      description:
        "Manilles Grade 100, élingues RFID, palans compacts : découvrez les nouveautés Rigging Shop printemps 2025.",
    },
    publishedAt: "2025-05-12T10:00:00Z",
    category: "Actualités",
    tags: ["nouveautés", "catalogue", "2025", "produits"],
  },
];
