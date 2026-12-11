import { ARTICLES_BASE } from '@/lib/articles'
import { COMPANY } from '@/lib/company'
import { ANCHORS, anchorPath, path } from '@/lib/routes'
import { TENSEL_URL } from '@/lib/site'

/**
 * French message catalogue. Every user-visible string on the site lives
 * here, including alt text, aria labels and metadata, so a new locale
 * is a sibling file plus an entry in lib/i18n.ts.
 *
 * Links resolve through lib/routes so a slug is renamed in one place.
 *
 * ` ` is the narrow no-break space French typography puts before
 * `:` `;` `!` `?`; ` ` is the regular no-break space.
 */
export const fr = {
  metadata: {
    title: 'La Française du Logiciel · Logiciels métier, applications web et audit',
    /** {price} is the monthly subscription, filled in from lib/offer. */
    description:
      'L’équipe de développement de votre entreprise pour {price} HT par mois, avec des demandes illimitées et sans engagement.',
    /** Appended to every page title except the home page. */
    titleSuffix: ' · La Française du Logiciel',
  },

  brand: {
    name: 'La Française du Logiciel',
    homeLabel: 'Accueil, La Française du Logiciel',
    /* The wordmark sets the name on two lines; a proper noun, so a new
       locale almost certainly repeats it verbatim. */
    wordmark: { top: 'La Française', bottom: 'du Logiciel' },
    /** The founders' job title in the Organization's JSON-LD. */
    founderTitle: 'Cofondateur',
  },

  nav: {
    primaryLabel: 'Navigation principale',
    mobileLabel: 'Navigation mobile',
    openMenu: 'Ouvrir le menu',
    skip: 'Aller au contenu',
    closeMenu: 'Fermer le menu',
    cta: 'Réserver un appel',
    language: {
      /** Names the FR/EN control for screen readers. */
      label: 'Langue',
      /** {language} is replaced by the target language's own name. */
      switchTo: 'Afficher le site en {language}',
    },
    /* As sparse as the home page: the offer and its questions are sections
       of the home page, the method is the one page worth a header link.
       Every other page is in the footer. */
    items: [
      { key: 'offer', label: 'L’offre', href: anchorPath('home', 'fr', ANCHORS.offer) },
      { key: 'methode', label: 'Méthode', href: path('methode', 'fr') },
      { key: 'questions', label: 'Questions', href: anchorPath('home', 'fr', ANCHORS.questions) },
    ],
  },

  /**
   * The home page. One-sentence headlines addressed to « vous », ending with a
   * period. Prices are not written here: `{price}` is filled from
   * lib/offer.ts, so a price change is one edit.
   */
  home: {
    hero: {
      /* Two display lines, one heading. */
      headline: ['L’équipe de développement de votre entreprise.'],
      /* The flag sits between the two halves of the sentence. */
      lede: {
        before: 'Une équipe française',
        after: ' construit et fait évoluer vos outils métier, vos automatisations et vos intégrations. Le code est à vous.',
      },
      flag: 'drapeau français',
      per: 'HT par mois',
      terms: 'Demandes illimitées et sans engagement.',
      cta: 'Réserver un appel',
      more: 'Le détail de l’offre',
    },

    /**
     * The stage: a painting, and on it the request queue of a fictional
     * client, then the feature it delivered. Product UI, so it may carry
     * its own small labels. Amounts are numbers, formatted per locale.
     */
    stage: {
      label: 'Exemple : la file de demandes d’une menuiserie',
      description:
        'Démonstration animée, client fictif. La file de demandes de la Menuiserie Morel : la cliente ajoute une demande et en remonte une autre en tête de file ; une demande terminée passe dans « Livré, à valider », la suivante démarre. Puis la fonction livrée s’ouvre dans son outil de commandes : à la création d’un devis, le bois est vérifié et réservé dans le stock.',
      bar: {
        queueTitle: 'Menuiserie Morel',
        queueUrl: 'francaisedulogiciel.fr/demandes',
        appTitle: 'Commandes',
        appUrl: 'commandes.menuiserie-morel.fr',
        client: 'Claire Morel',
        clientInitials: 'CM',
      },
      queue: {
        title: 'Vos demandes',
        subtitle: 'Un créneau · une demande en cours à la fois',
        meeting: 'Prochain point jeudi 11 déc.',
        founderInitials: 'VW',
        todo: 'À faire',
        doing: 'En cours',
        doingNote: '1 créneau',
        done: 'Livré, à valider',
        add: '+ Ajouter une demande',
        export: { title: 'Export comptable mensuel', meta: 'Ajoutée le 2 déc.' },
        sms: { title: 'Rappel SMS la veille d’une pose', meta: 'Ajoutée le 3 déc.' },
        planning: {
          title: 'Corriger l’affichage du planning sur tablette',
          meta: 'Ajoutée hier',
          next: 'Vincent · en cours',
        },
        stock: {
          title: 'Relier les devis au stock bois',
          meta: 'Vincent · en relecture',
          next: 'Livrée aujourd’hui',
          open: 'Voir',
        },
        delivered: [
          { title: 'Bon de livraison signé sur tablette', meta: 'Livrée le 4 déc.' },
          { title: 'Import des clients depuis l’ancien tableur', meta: 'Livrée le 28 nov.' },
        ],
        /* Typed into the queue by the animation. */
        added: { title: 'Suivi des heures par chantier', meta: 'Ajoutée à l’instant' },
      },
      orders: {
        brand: 'Menuiserie Morel',
        brandInitials: 'MM',
        nav: ['Tableau de bord', 'Commandes', 'Devis', 'Clients', 'Planning atelier', 'Stock bois'],
        hosted: 'Hébergé en France',
        owned: 'Code et données à la menuiserie',
        title: 'Commandes',
        subtitle: 'Semaine 50 · 24 en cours',
        filter: 'Filtrer',
        create: '+ Nouvelle commande',
        noticeTag: 'Nouveau',
        notice: 'Chaque devis vérifie et réserve le bois en stock.',
        pipeline: { devis: 'Devis', validee: 'Validées', fab: 'En fabrication', pose: 'Pose', livree: 'Livrées' },
        columns: ['N°', 'Client', 'Ouvrage', 'Essence', 'Montant HT', 'Statut'],
        status: { devis: 'Devis', fab: 'En fabrication', pose: 'Pose', livree: 'Livrée', sent: 'Devis envoyé' },
        rows: [
          { ref: 'CM-2412', client: 'Mme Lefèvre', work: 'Escalier quart tournant', wood: 'Chêne', amount: 8940, status: 'fab' },
          { ref: 'CM-2411', client: 'SCI Les Tilleuls', work: '12 fenêtres oscillo-battantes', wood: 'Mélèze', amount: 21380, status: 'fab' },
          { ref: 'CM-2410', client: 'Boulangerie Kessler', work: 'Agencement du comptoir', wood: 'Hêtre', amount: 6120, status: 'pose' },
          { ref: 'CM-2409', client: 'M. Haag', work: 'Bibliothèque sur mesure', wood: 'Noyer', amount: 4750, status: 'fab' },
          { ref: 'CM-2408', client: 'Mairie de Rosheim', work: 'Portes de la salle des fêtes', wood: 'Chêne', amount: 14200, status: 'devis' },
          { ref: 'CM-2407', client: 'M. et Mme Roth', work: 'Parquet point de Hongrie', wood: 'Chêne', amount: 5380, status: 'livree' },
        ],
        sheet: {
          title: 'Commande depuis un devis',
          ref: 'Devis D-0412 · CM-2413',
          clientLabel: 'Client',
          client: 'M. et Mme Schaller',
          workLabel: 'Ouvrage',
          work: 'Cuisine sur mesure, façades massives',
          woodLabel: 'Essence',
          wood: 'Chêne massif',
          amountLabel: 'Montant HT',
          amount: 12480,
          stock: 'Chêne massif : 3,4 m³ en stock',
          reserved: '1,1 m³ réservé pour cette commande',
          cancel: 'Annuler',
          submit: 'Créer et envoyer le devis',
        },
        toast: 'Devis envoyé, bois réservé',
        toastNote: 'M. et Mme Schaller · CM-2413',
        /* The row the new order adds to the table. */
        added: { ref: 'CM-2413', client: 'M. et Mme Schaller', work: 'Cuisine sur mesure', wood: 'Chêne', amount: 12480 },
      },
    },

    offer: {
      name: 'L’abonnement',
      scope:
        'Développement, design d’interface, automatisation et IA, intégrations. Reprise de l’existant comprise.',
      cta: 'Réserver un appel',
      foot: 'Deux sujets en parallèle ? Un second créneau, au même prix.',
      facts: [
        {
          title: 'Illimité',
          desc: 'Autant de demandes que vous voulez. Nous les livrons une à une, dans votre ordre.',
        },
        { title: 'Sans engagement', desc: 'Au mois. Vous arrêtez quand vous voulez, sans préavis ni frais.' },
        {
          title: 'Le code est à vous',
          desc: 'Dépôt, documentation et accès à votre nom, dès la première livraison.',
        },
        { title: 'Relu par un ingénieur', desc: 'L’IA accélère. Un ingénieur valide chaque livraison.' },
        { title: 'En direct', desc: 'Vous parlez à ceux qui écrivent votre code, 7 jours sur 7.' },
      ],
      alternatives: {
        title: 'Un besoin bien fermé ?',
        /** {price} is the floor, formatted for the locale. */
        from: 'dès {price}',
        tax: 'HT',
        project: {
          title: 'Outil métier au forfait',
          desc: 'Un processus de votre entreprise développé de bout en bout à prix ferme.',
          href: path('conseil', 'fr'),
        },
        audit: {
          title: 'Audit de l’existant',
          desc: 'Un rapport écrit sur votre code et vos données, et deux chiffrages : reprendre ou refaire.',
          href: path('audit', 'fr'),
        },
      },
    },

    ownership: {
      title: 'Tout ce que nous écrivons vous appartient.',
      /* `key` ties each sentence to the moment the repository shows it. */
      keys: [
        { key: 'code', text: 'Le code vit dans un dépôt à votre nom.' },
        { key: 'docs', text: 'La documentation explique chaque choix.' },
        { key: 'access', text: 'Maquettes, données et accès sont à vous.' },
        { key: 'leave', text: 'Vous partez quand vous voulez, avec tout.' },
      ],
      repo: {
        description:
          'Le dépôt de code d’un client fictif, Menuiserie Morel : arborescence avec README, documentation et code, historique des modifications, et propriétaire du dépôt : Menuiserie Morel.',
        owner: 'menuiserie-morel',
        name: 'commandes',
        /* `group` ties each line to the commits that touch it. */
        tree: [
          { line: 'menuiserie-morel/', group: 'root', dir: true },
          { line: '├─ README.md', group: 'readme', dir: false },
          { line: '├─ docs/', group: 'docs', dir: true },
          { line: '│  ├─ installation.md', group: 'docs', dir: false },
          { line: '│  ├─ exploitation.md', group: 'docs', dir: false },
          { line: '│  └─ decisions.md', group: 'docs', dir: false },
          { line: '├─ src/', group: 'src', dir: true },
          { line: '│  ├─ commandes/', group: 'src', dir: false },
          { line: '│  ├─ devis/', group: 'src', dir: false },
          { line: '│  └─ stock/', group: 'src', dir: false },
          { line: '├─ infra/', group: 'infra', dir: true },
          { line: '│  └─ sauvegardes.md', group: 'infra', dir: false },
          { line: '└─ ACCES.md', group: 'access', dir: false },
        ],
        log: [
          { hash: 'a1f03c2', message: 'Commandes et clients' },
          { hash: '7be41d9', message: 'Devis PDF au nom de la menuiserie' },
          { hash: 'e44b8f1', message: 'Import des clients depuis l’ancien tableur' },
          { hash: 'c90e2aa', message: 'Bon de livraison signé sur tablette' },
          { hash: '5d21f7e', message: 'Devis reliés au stock bois' },
          { hash: '19d7a35', message: 'Docs : exploitation et sauvegardes' },
        ],
        remote: 'origin  forge.menuiserie-morel.fr/commandes',
        ownerLabel: 'Propriétaire',
        from: 'La Française du Logiciel',
        to: 'Menuiserie Morel',
        done: '✓ droits cédés',
      },
      replay: 'Rejouer',
    },

    founders: {
      title: 'Vous parlez à ceux qui construisent.',
      lede: 'Une ligne directe avec vos ingénieurs, 7 jours sur 7. L’IA accélère la production. Elle ne livre jamais sans leur relecture.',
      /* `portrait` is a path under public/, or '' for the card without a
         photograph. */
      /** Alt text of a portrait; {name} is the founder's name. */
      portraitAlt: 'Portrait de {name}',
      people: [
        { name: 'Vincent Wendling', city: 'Paris', portrait: '/images/founders/vincent-wendling.webp' },
        { name: 'Filipe Augusto', city: 'Strasbourg', portrait: '/images/founders/filipe-augusto.webp' },
      ],
    },

    /* The terms of the subscription, as questions. {price} is the monthly
       price of a créneau. The page, its markdown and its FAQPage node all
       read this list. */
    faq: {
      title: 'Les conditions.',
      aside: 'Une autre question ?',
      write: 'Écrivez-nous',
      items: [
        {
          question: 'Qu’est-ce que je peux demander ?',
          answer:
            'Tout ce qui touche à vos logiciels : une fonction, une correction, une intégration, une automatisation, un nouvel outil. Vous ajoutez vos demandes sans limite et vous les classez. Nous prenons la première, nous la livrons, puis nous passons à la suivante.',
        },
        {
          question: 'Combien de demandes passent en un mois ?',
          answer:
            'Cela dépend de leur taille. Une correction se compte en heures, un module en semaines. Avant chaque demande, nous fixons avec vous son périmètre et ses étapes.',
        },
        {
          question: 'Et si deux sujets pressent en même temps ?',
          answer:
            'Vous prenez un second créneau, au même prix, {price} HT par mois. Vous l’arrêtez quand le pic est passé.',
        },
        {
          question: 'Comment vous joindre ?',
          answer:
            'En direct, sans ticket ni intermédiaire. Vous écrivez ou vous appelez les ingénieurs qui travaillent sur votre logiciel, 7 jours sur 7. Seul un délai d’intervention garanti par contrat se convient à part.',
        },
        {
          question: 'L’IA travaille-t-elle sur mon logiciel ?',
          answer:
            'Oui, et c’est ce qui rend ce prix possible. Elle rédige, nos ingénieurs conçoivent, relisent et testent. Aucune livraison ne part sans la validation d’un ingénieur.',
        },
        {
          question: 'Nous avons déjà un logiciel. Vous le reprenez ?',
          answer:
            'Oui. Nous lisons votre code pendant le premier appel et nous vous disons si nous le reprenons tel quel. Quand il faut trancher entre reprendre et refaire, l’audit répond par écrit, avec les deux chiffrages.',
        },
        {
          question: 'Qu’est-ce qui reste à ma charge ?',
          answer:
            'Les frais de tiers : hébergement, noms de domaine, licences, API. Les fournisseurs vous les facturent directement, à votre nom.',
        },
        {
          question: 'Comment arrêter, ou faire une pause ?',
          answer:
            'Vous arrêtez quand vous voulez, sans préavis ni frais, et vous reprenez de la même façon. Le mois commencé reste dû. Avec plusieurs créneaux, vous pouvez en suspendre un pour un mois.',
        },
        {
          question: 'Et si je veux partir avec mon logiciel ?',
          answer:
            'Vous l’avez déjà. Le dépôt est à votre nom depuis la première livraison, avec la documentation et les accès. Une autre équipe peut prendre la suite sans nous demander quoi que ce soit.',
        },
        {
          question: 'Abonnement ou forfait ?',
          answer:
            'L’abonnement, quand votre logiciel doit évoluer en continu. Le forfait, quand le besoin tient en un processus et que vous voulez un prix ferme avant de commencer.',
        },
      ],
    },

    /* The seal on its construction drawing: decoration, hidden from
       assistive technology. The ring is read twice round. */
    seal: {
      motto: 'LE CODE EST À VOUS · FAIT EN FRANCE · LE CODE EST À VOUS · FAIT EN FRANCE · ',
      scale: 'ÉCH. 1:20',
    },
  },

  approach: {
    title: 'Comment nous travaillons.',
    intro:
      'Une file de demandes, une livraison après l’autre. Vous voyez votre logiciel avancer en continu et vous décidez de l’ordre.',
    steps: [
      {
        num: '01',
        title: 'Vous demandez',
        desc: 'Quelques lignes suffisent. Nous revenons vers vous avec les questions qui manquent, puis avec un périmètre et des étapes. Il arrive que nous vous déconseillions la moitié de ce que vous aviez imaginé.',
      },
      {
        num: '02',
        title: 'Vous classez',
        desc: 'La file est la vôtre. Nous traitons la demande qui est en tête. Quand vos priorités changent, vous changez l’ordre, sans rien renégocier.',
      },
      {
        num: '03',
        title: 'Nous livrons',
        desc: 'Une demande à la fois, jusqu’au bout : conçue, écrite, relue par un ingénieur, testée, mise en ligne. Vous validez, et la suivante démarre.',
      },
      {
        num: '04',
        title: 'Tout reste chez vous',
        desc: 'Chaque livraison arrive dans votre dépôt, avec sa documentation. Si vous voulez continuer sans nous, nous vous transférons le contrôle complet des comptes techniques et organisons la passation.',
      },
    ],
  },

  manifesto: {
    /* Set as one sentence, in one colour: the page states it, it does not
       light it up. */
    quote: [
      {
        text: 'Pendant vingt ans, choisir un fournisseur américain était le choix raisonnable : meilleur, moins cher, mieux intégré.',
      },
      { text: 'Ce n’est plus vrai partout,' },
      { text: 'et le risque juridique, lui,' },
      { text: 'n’a fait que grandir.' },
    ],
    values: [
      {
        title: 'Utile avant tout',
        desc: 'Nous préférons un outil simple que vos équipes utilisent à un outil complet qu’elles évitent. Quitte à vous déconseiller des fonctionnalités en cours de route.',
      },
      {
        title: 'Européen par préférence',
        desc: 'À niveau de service comparable, nous préférons les fournisseurs européens. Le choix reste expliqué et adapté à votre contexte.',
      },
      {
        title: 'Réversible',
        desc: 'Vous devez pouvoir partir. Le code, les données et la documentation vous sont livrés, et le contrôle des comptes techniques vous est transféré sur demande.',
      },
    ],
  },

  contact: {
    title: 'Dites-nous ce qui vous amène.',
    intro:
      'Un projet précis, une idée encore floue, ou un existant sur lequel vous voulez un avis extérieur. Le premier échange ne vous engage à rien, et vous parlez directement à ceux qui construisent.',
    email: 'contact@francaisedulogiciel.fr',
    write: 'Nous écrire',
    responseTime: 'Réponse sous 24 heures, 7 jours sur 7',
    /* The close of the home page and of every page that ends on a call:
       the thin capitals fill the column. */
    closing: {
      title: 'Parlons-en.',
      lead: 'Une heure offerte avec Vincent, au téléphone ou en visio.',
      cta: 'Réserver un appel',
    },
  },

  pages: {
    conseil: {
      metaTitle: 'Développement de logiciel sur mesure',
      metaDescription:
        'Logiciels métier, applications web et automatisations sur mesure, à prix ferme : un processus de bout en bout, livré avec le code et la documentation.',
      title: 'Nous construisons l’outil qui manque à votre équipe.',
      intro:
        'Un logiciel métier sur mesure n’est utile que si vos équipes l’ouvrent tous les matins sans y penser. C’est le seul critère qui nous intéresse.',
      build: {
        title: 'Ce que nous construisons',
        items: [
          {
            title: 'Sites et applications web',
            desc: 'Site public, espace client, back-office, outil interne. Nous nous occupons aussi des performances et du référencement : un site lent vous coûte des clients avant même qu’ils ne vous lisent.',
          },
          {
            title: 'Logiciels métier',
            desc: 'L’outil qui remplace le tableur partagé, les relances par e-mail et les doubles saisies. Il suit vos règles de gestion, pas celles d’un éditeur qui vend le même produit à tout le monde.',
          },
          {
            title: 'Automatisation et intelligence artificielle',
            desc: 'Des scripts, des intégrations entre vos outils existants, parfois un modèle de langage. Nous vous dirons aussi quand l’IA n’apporte rien à votre problème, ce qui arrive souvent.',
          },
          {
            title: 'Reprise d’existant',
            desc: 'Un outil développé par un prestataire qui ne répond plus, un logiciel que personne n’ose toucher : nous reprenons le code, nous le stabilisons, puis nous le faisons évoluer.',
          },
        ],
      },
      how: {
        title: 'Le forfait',
        items: [
          {
            title: 'Un processus, de bout en bout',
            desc: 'Le forfait couvre un processus de votre entreprise, du premier geste au dernier : du devis à la facture, ou de la commande à la livraison. Il comprend ses écrans, vos règles de gestion et la reprise de vos données, tableur compris.',
          },
          {
            title: 'Un prix ferme, écrit avant de commencer',
            desc: 'Après une heure d’échange, offerte, vous recevez une proposition : périmètre, date, prix. Et la liste de ce que nous laissons de côté pour la première version. Un projet qui échoue est presque toujours un projet dont personne n’a osé réduire le périmètre.',
          },
          {
            title: 'Des livraisons régulières',
            desc: 'Vous testez une version utilisable très tôt, puis toutes les deux semaines. Ce qui ne sert pas est abandonné en cours de route.',
          },
          {
            title: 'Après la mise en service',
            desc: 'Vous continuez seul, avec une autre équipe, ou avec notre abonnement pour faire évoluer l’outil. Dans les trois cas, le code est chez vous.',
          },
        ],
      },
      deliver: {
        title: 'Ce que vous récupérez',
        intro: 'À la fin d’un projet, tout est chez vous. Ce n’est pas une option payante.',
        items: [
          { title: 'Le code source', desc: 'Dans votre dépôt, à votre nom, avec l’historique complet.' },
          {
            title: 'La documentation',
            desc: 'Installation, exploitation, décisions techniques et leurs raisons.',
          },
          {
            title: 'La maîtrise des accès',
            desc: 'Nous pouvons administrer les comptes techniques pendant la mission. À votre demande, nous vous en transférons le contrôle complet, avec les droits d’administration et les moyens de récupération.',
          },
          {
            title: 'Une passation',
            desc: 'Si vous reprenez la main en interne, nous formons la personne qui prend la suite.',
          },
        ],
      },
      areas: {
        title: 'Où nous intervenons',
        intro:
          'Une équipe à Strasbourg et en région parisienne, qui travaille à distance avec toute la France. Nous nous déplaçons là où le projet le demande.',
      },
      sectors: {
        title: 'Pour quels métiers',
        intro:
          'Le sur mesure prend tout son sens là où les logiciels du marché imposent leurs cases. Quelques métiers où nous savons quoi construire :',
      },
    },

    audit: {
      metaTitle: 'Audit applicatif et reprise d’existant',
      metaDescription:
        'Audit applicatif du code, du déploiement et des données : risques, coûts de maintenance, plan de remise à niveau et comparaison entre reprendre et refaire.',
      title: 'Avant de reprendre ou de refaire, il faut savoir ce qui existe vraiment.',
      intro:
        'Nous examinons votre application et son environnement technique sans présumer de la conclusion. Le but n’est pas de trouver des fautes : c’est de vous donner les éléments techniques et financiers pour décider de la suite.',
      scope: {
        title: 'Ce que nous examinons',
        items: [
          {
            title: 'Le code',
            desc: 'Architecture, lisibilité, dépendances, tests, sécurité et capacité d’une nouvelle équipe à reprendre le projet sans repartir de zéro.',
          },
          {
            title: 'L’environnement technique',
            desc: 'Déploiements, sauvegardes, supervision, environnements et accès qui font fonctionner l’application. Nous vérifions surtout ce qui peut interrompre le service.',
          },
          {
            title: 'Les données',
            desc: 'Structure, qualité, doublons, droits d’accès, flux et migrations à prévoir. Une refonte réussie commence souvent par comprendre ce qui doit survivre.',
          },
          {
            title: 'Les coûts cachés',
            desc: 'Licences, factures d’infrastructure, opérations manuelles et temps passé à contourner l’outil. Le coût réel ne se lit pas seulement dans le code.',
          },
        ],
      },
      perimeter: {
        title: 'Un périmètre clair avant de commencer',
        paragraphs: [
          'Nous auditons l’application et ce qui la fait fonctionner : son code, son architecture, son déploiement, sa base de données et ses flux. Nous ne présentons pas cet examen comme un audit complet de votre système d’information.',
          'Si le diagnostic doit couvrir la sécurité offensive, les réseaux, une infrastructure complexe ou la conformité réglementaire, nous réunissons les spécialistes nécessaires avant de vous proposer un périmètre et un prix.',
        ],
      },
      deliver: {
        title: 'Ce que vous récupérez',
        intro:
          'Pas un document réservé aux développeurs : une base de décision que la direction, les équipes métier et l’équipe technique peuvent lire ensemble.',
        items: [
          {
            title: 'Un rapport lisible',
            desc: 'Les constats sont expliqués en langage clair, illustrés par des faits et classés par niveau de risque.',
          },
          {
            title: 'Un plan d’action',
            desc: 'Ce qu’il faut sécuriser maintenant, remettre à niveau ensuite, et ce qui peut raisonnablement attendre.',
          },
          {
            title: 'Une estimation chiffrée',
            desc: 'Le coût et le délai de la remise à niveau, avec les hypothèses et les éléments laissés hors périmètre.',
          },
          {
            title: 'Un choix argumenté',
            desc: 'Reprendre ou refaire, comparés sur le coût, le délai, le risque et la durée de vie attendue.',
          },
        ],
      },
      process: {
        title: 'Comment se déroule un audit',
        items: [
          {
            title: 'Cadrage',
            desc: 'Nous échangeons avec les personnes qui utilisent, maintiennent et financent l’outil pour comprendre les symptômes autant que le contexte.',
          },
          {
            title: 'Analyse',
            desc: 'Nous parcourons le code, les données, la documentation et la production avec des accès adaptés. Chaque constat important est vérifié.',
          },
          {
            title: 'Restitution',
            desc: 'Nous présentons les conclusions, répondons aux questions et vous remettons les documents. Vous pouvez les utiliser avec nous ou avec une autre équipe.',
          },
        ],
      },
      decision: {
        title: 'Un audit n’est pas un prétexte pour tout refaire',
        paragraphs: [
          'Une base de code imparfaite peut encore être saine, rentable à conserver et tout à fait reprenable. Nous distinguons les défauts gênants des risques qui menacent l’activité.',
          'Si l’existant peut être stabilisé, nous proposons un chemin pour le reprendre par étapes. Si repartir coûte moins cher ou présente moins de risques à moyen terme, nous l’expliquons avec les mêmes chiffres.',
        ],
        pull: 'La conclusion doit rester valable même si vous confiez la suite à quelqu’un d’autre.',
      },
    },

    methode: {
      metaTitle: 'Notre méthode de développement logiciel',
      metaDescription:
        'Comment une demande devient une livraison : votre file, votre ordre, une demande à la fois, et un logiciel que vous pouvez reprendre à tout moment.',
      title: 'Comment nous travaillons.',
      intro:
        'Une file de demandes, une livraison après l’autre. Vous voyez votre logiciel avancer en continu et vous décidez de l’ordre.',
      stepsTitle: 'Le parcours d’une demande',
      refusals: {
        title: 'Ce que nous ne faisons pas',
        items: [
          {
            title: 'Un forfait sur un périmètre inconnu',
            desc: 'Annoncer un prix ferme sur un besoin que personne n’a encore exploré, c’est se tromper ou se protéger. Nous cadrons d’abord, nous chiffrons ensuite.',
          },
          {
            title: 'Du code que vous ne pourriez pas reprendre',
            desc: 'Pas de framework maison, pas de dépendance à une personne. Une autre équipe doit pouvoir prendre la suite en lisant le dépôt.',
          },
          {
            title: 'Une dépendance impossible à quitter',
            desc: 'Nous pouvons administrer les comptes techniques pendant la mission. Si vous reprenez la main, nous vous en transférons le contrôle complet avec la documentation nécessaire, sans interruption de service.',
          },
        ],
      },
    },

    convictions: {
      metaTitle: 'Convictions',
      metaDescription:
        'Pourquoi nous concevons des logiciels utiles, réversibles et fondés sur des dépendances choisies plutôt que subies.',
      title: 'Rendre la dépendance choisie, plutôt que subie.',
      intro: 'Ce que nous pensons, et ce que cela change concrètement dans nos projets.',
      valuesTitle: 'Ce que cela change, concrètement',
      paragraphs: [
        'Nous ne pensons pas que les outils américains soient mauvais. La plupart sont excellents, et nous les avons utilisés pendant des années. Le problème n’est pas leur qualité, c’est la position dans laquelle ils placent celui qui en dépend : un changement de tarif, de conditions ou de politique, et vous n’avez aucun recours.',
        'Une entreprise qui ne maîtrise ni son code, ni ses données, ni sa capacité à récupérer les comptes qui font fonctionner son logiciel ne possède pas vraiment son outil de travail. Elle le loue, à des conditions qu’elle ne négocie pas.',
        'Notre métier est de rendre cette dépendance choisie plutôt que subie : standards ouverts, exports documentés, contrôle des comptes transférable et choix de fournisseurs expliqué. Nous préférons une solution européenne quand elle répond au besoin, sans en faire une promesse déconnectée de votre contexte.',
        'C’est ce que nous entendons par souveraineté numérique : la capacité de choisir ses dépendances et d’en sortir. Ce n’est pas une prestation d’hébergement, mais un critère de conception pour chaque logiciel et notre cap de long terme.',
      ],
      sovereigntyLink: 'La souveraineté numérique, en pratique',
    },

    souverainete: {
      metaTitle: 'Souveraineté numérique',
      metaDescription:
        'Ce que la souveraineté numérique change pour une PME : logiciels réversibles, données maîtrisées et fournisseurs européens choisis plutôt que subis.',
      title: 'La souveraineté numérique est une capacité, pas un label.',
      intro:
        'Pouvoir choisir ses dépendances, et pouvoir en sortir. Voici ce que cela signifie pour vos logiciels, vos données et vos fournisseurs.',
      definition: {
        paragraphs: [
          'On parle beaucoup de souveraineté numérique, souvent comme d’un label ou d’une offre d’hébergement. Notre définition est plus terre à terre : une entreprise est souveraine sur son outil informatique quand elle peut choisir ses dépendances et en sortir sans mettre son activité en danger.',
          'Le test est simple. Si votre éditeur double ses tarifs, si votre prestataire cesse de répondre, si un fournisseur change ses conditions du jour au lendemain : que se passe-t-il ? Si la réponse est « nous n’avons pas le choix », vous ne possédez pas votre outil de travail. Vous le louez, à des conditions que vous ne négociez pas.',
          'La souveraineté ne se décrète pas, elle se construit projet par projet : dans le choix des standards, l’endroit où sont hébergées les données, la propriété du code et le contrôle des comptes techniques.',
        ],
      },
      practice: {
        title: 'Ce que cela change dans nos projets',
        items: [
          {
            title: 'Des standards ouverts',
            desc: 'Formats de données documentés, briques techniques répandues, pas de framework maison. Ce que nous construisons peut être repris par n’importe quelle équipe compétente.',
          },
          {
            title: 'Le code et les données chez vous',
            desc: 'Le dépôt est à votre nom avec son historique, les exports sont documentés, et la base de données vous appartient, structure comprise.',
          },
          {
            title: 'Le contrôle des comptes transférable',
            desc: 'Hébergement, domaines, e-mails : nous pouvons les administrer pendant la mission, et nous vous en transférons le contrôle complet sur demande.',
          },
          {
            title: 'Des fournisseurs européens par préférence',
            desc: 'À service comparable, nous choisissons un fournisseur soumis au droit européen. Et quand l’alternative sérieuse n’existe pas, nous vous le disons.',
          },
        ],
      },
      europe: {
        title: 'Où l’Europe tient la comparaison',
        paragraphs: [
          'L’hébergement est le cas le plus net. Plusieurs hébergeurs français tiennent la comparaison pour la plupart des applications, et nous construisons Tensel pour rendre ce choix aussi simple qu’un déploiement chez un géant américain.',
          'Sur d’autres segments, l’écart existe encore. Nous ne vous recommanderons jamais un outil moins bon au seul motif qu’il est européen : le choix est comparé, expliqué et adapté à votre contexte.',
        ],
        link: 'Découvrir Tensel',
      },
      faq: {
        title: 'Questions fréquentes',
        items: [
          {
            title: 'Qu’est-ce qu’un logiciel souverain ?',
            desc: 'Un logiciel dont vous maîtrisez le code, les données et les comptes techniques qui le font fonctionner. Vous pouvez le confier à l’équipe de votre choix, l’héberger où vous voulez et en sortir avec vos données : la souveraineté se mesure au coût du départ, pas au drapeau sur la plaquette.',
          },
          {
            title: 'Souveraineté et hébergement en Europe, est-ce la même chose ?',
            desc: 'Non. Héberger en Europe protège vos données du droit extra-européen, mais un logiciel hébergé à Paris dont vous ne possédez ni le code ni les exports reste une location. L’hébergement est un élément de la réponse ; la réversibilité est le critère.',
          },
          {
            title: 'Faut-il remplacer tous ses outils américains ?',
            desc: 'Non, et nous ne le conseillons pas. Beaucoup sont excellents et certains n’ont pas d’équivalent sérieux. Notre règle : à service comparable, préférer un fournisseur européen ; sinon, choisir en connaissance de cause et garder une porte de sortie documentée.',
          },
          {
            title: 'Comment garantir la réversibilité d’un logiciel sur mesure ?',
            desc: 'Par des choix vérifiables : le code dans un dépôt à votre nom, des standards répandus plutôt qu’un framework maison, une documentation d’exploitation, des exports de données documentés et le transfert du contrôle des comptes techniques sur simple demande.',
          },
          {
            title: 'Par où commencer, concrètement ?',
            desc: 'Par un état des lieux : qui détient vos comptes, vos noms de domaine, votre code, vos données ? Un audit de l’existant révèle souvent que la dépendance la plus risquée n’est pas celle qu’on croyait. Et c’est un point de départ bien moins coûteux qu’une migration à marche forcée.',
          },
        ],
      },
    },

    contact: {
      metaTitle: 'Contact',
      metaDescription:
        'Écrivez-nous pour parler de votre projet, d’un logiciel existant ou simplement poser une question. Réponse sous 24 heures, 7 jours sur 7.',
      helpTitle: 'Ce qu’il est utile de nous dire',
      helpItems: [
        'Ce que fait votre entreprise, en une phrase.',
        'Le problème que vous voulez régler, ou la tâche qui vous prend trop de temps.',
        'Si vous avez déjà un outil en place, et lequel.',
        'Votre échéance, si vous en avez une.',
      ],
      helpNote:
        'Rien de tout cela n’est obligatoire. Un message de trois lignes suffit pour commencer.',
      form: {
        nameLabel: 'Votre nom ou votre entreprise',
        namePlaceholder: 'Facultatif',
        emailLabel: 'Votre adresse e-mail',
        emailPlaceholder: 'Pour pouvoir vous répondre',
        messageLabel: 'Votre message',
        messagePlaceholder: 'Ce que vous faites, ce qui vous coince, ce que vous voulez construire.',
        submit: 'Envoyer le message',
        sending: 'Envoi en cours…',
        success: 'Message envoyé. Nous vous répondons sous 24 heures, 7 jours sur 7.',
        error: 'L’envoi a échoué. Écrivez-nous directement à l’adresse ci-dessous.',
        hint: 'Votre message est utilisé uniquement pour vous répondre.',
        directLabel: 'Ou écrivez-nous directement',
        copy: 'Copier',
        copied: 'Copiée',
      },
    },

    mentionsLegales: {
      metaTitle: 'Mentions légales',
      metaDescription:
        'Éditeur, hébergeur et propriété intellectuelle du site de La Française du Logiciel.',
      title: 'Mentions légales',
      intro: 'Les informations exigées par l’article 6 de la loi pour la confiance dans l’économie numérique.',
      publisher: {
        title: 'Éditeur du site',
        entries: [
          { label: 'Éditeur', value: `${COMPANY.legalName}, entrepreneur individuel (EI)` },
          { label: 'Nom commercial', value: COMPANY.tradingName },
          { label: 'Siège', value: COMPANY.address.oneLine },
          { label: 'SIREN', value: COMPANY.siren },
          { label: 'SIRET (siège)', value: COMPANY.siret },
          { label: 'Code APE', value: `${COMPANY.apeCode} — Édition de logiciels applicatifs` },
          { label: 'Immatriculation', value: 'Registre national des entreprises (RNE)' },
          { label: 'Directeur de la publication', value: COMPANY.founder },
          { label: 'Contact', value: COMPANY.email },
        ],
      },
      host: {
        title: 'Hébergeur',
        entries: [
          { label: 'Hébergeur', value: 'Vercel Inc.' },
          { label: 'Adresse', value: '440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis' },
          { label: 'Contact', value: 'privacy@vercel.com' },
          { label: 'Site', value: 'vercel.com' },
        ],
      },
      ip: {
        title: 'Propriété intellectuelle',
        paragraphs: [
          'Les textes, la charte graphique et le code de ce site sont la propriété de Vincent Wendling, sauf mention contraire. Leur reproduction sur un autre support, sans autorisation écrite préalable, n’est pas autorisée.',
          'Les logiciels que nous développons pour nos clients ne relèvent pas de cette clause : leurs droits sont cédés au client dans les conditions prévues au contrat.',
        ],
      },
    },

    confidentialite: {
      metaTitle: 'Confidentialité',
      metaDescription:
        'Ce site ne mesure pas son audience et ne charge aucun service tiers. Ce que nous faisons des données que vous nous envoyez.',
      title: 'Ce site ne collecte rien sur vous.',
      intro:
        'La page la plus courte du site, et nous aimerions qu’elle le reste. Voici précisément ce qui se passe quand vous la consultez.',
      sections: [
        {
          title: 'Aucun suivi, aucune mesure d’audience',
          paragraphs: [
            'Ce site ne mesure pas son audience et ne charge aucune ressource depuis un serveur tiers. Les polices de caractères sont servies depuis notre propre domaine plutôt que depuis un service extérieur.',
            'Le seul cookie de ce site enregistre la langue que vous choisissez vous-même dans le menu. Il ne contient que « fr » ou « en », reste sur votre appareil, et ne sert à rien d’autre qu’à vous réafficher le site dans la bonne langue. Tant que vous ne changez pas de langue, aucun cookie n’est déposé.',
            'Vous pouvez le vérifier : ouvrez l’onglet réseau de votre navigateur et regardez la liste des domaines contactés. Il n’y en a qu’un.',
          ],
        },
        {
          title: 'Ce que nous recevons si vous nous écrivez',
          paragraphs: [
            'Si vous nous écrivez, par le formulaire du site ou par e-mail, nous recevons votre adresse, votre message et ce que vous avez choisi d’y mettre. Nous nous en servons pour vous répondre et, le cas échéant, pour préparer une proposition. Rien de tout cela n’est revendu, cédé ou utilisé pour de la prospection.',
            'Nous conservons ces échanges le temps de la relation commerciale, puis trois ans à compter du dernier contact. Les documents comptables liés à un projet suivent les durées légales.',
          ],
        },
        {
          title: 'Où sont hébergées ces données',
          paragraphs: [
            'Le site est hébergé par Vercel Inc., une société américaine, et ses pages sont servies depuis Paris. Comme tout hébergeur, Vercel reçoit votre adresse IP pour vous répondre et tient des journaux techniques. Ces données peuvent être traitées aux États-Unis. Vercel adhère au cadre de protection des données conclu entre l’Union européenne et les États-Unis, et s’engage par des clauses contractuelles types.',
            'Les messages du formulaire nous parviennent par le relais e-mail de Scaleway, en France. Nos e-mails sont hébergés en Europe, chez un prestataire soumis au droit européen.',
          ],
        },
        {
          title: 'Vos droits',
          paragraphs: [
            'Vous pouvez demander l’accès, la rectification ou l’effacement des données vous concernant, ainsi que vous opposer à leur traitement. Une demande à contact@francaisedulogiciel.fr suffit, et nous y répondons sous un mois.',
            'Si notre réponse ne vous convient pas, vous pouvez saisir la Commission nationale de l’informatique et des libertés (CNIL), 3 place de Fontenoy, 75007 Paris.',
          ],
        },
      ],
    },
  },

  /**
   * The chrome around the location pages, whose copy lives in
   * content/locations/ for the same reason the articles live outside the
   * catalogues: a place is addressed in its own language.
   */
  locations: {
    also: 'Nous intervenons aussi',
    /** {place} is the location's `inPlace`: `à Paris`, `en Alsace`. */
    link: 'Logiciel sur mesure {place}',
    /** The index at the base path, which lists every place. */
    index: {
      metaTitle: 'Logiciel sur mesure en Alsace et en Île-de-France',
      title: 'Où nous intervenons.',
      description:
        'Développement de logiciel sur mesure à Strasbourg, en Alsace, à Paris et en Île-de-France. À distance partout en France, sur place dans ces régions.',
      intro:
        'Notre siège est à Strasbourg et nous travaillons à distance avec toute la France. Dans ces régions, nous venons aussi chez vous pour le cadrage d’un projet ou la restitution d’un audit.',
    },
  },

  /**
   * What every landing page (place or métier) adds around its own copy:
   * the facts block above the body, and the FAQ heading below it. Prices
   * come from lib/offer.ts through {price}.
   */
  landing: {
    factsTitle: 'En bref',
    facts: {
      who: { label: 'Qui', value: '{company}, studio de développement logiciel basé à {city}.' },
      subscription: {
        label: 'L’abonnement',
        value: '{price} HT par mois. Demandes illimitées, traitées une à une, sans engagement.',
      },
      project: {
        label: 'Outil métier au forfait',
        value: 'Dès {price} HT. Un processus de bout en bout, prix ferme écrit avant de commencer.',
      },
      audit: { label: 'Audit de l’existant', value: 'Dès {price} HT.' },
      code: { label: 'Le code', value: 'À vous, dans un dépôt à votre nom, documentation comprise.' },
    },
    faqTitle: 'Questions fréquentes',
  },

  /** Chrome around the industry pages of content/sectors/, same regime. */
  sectors: {
    also: 'Voir aussi',
    /** {sector} is the sector's `forSector`: `pour le BTP et les artisans`. */
    link: 'Logiciel {sector}',
    /** The index at the base path, which lists every métier. */
    index: {
      metaTitle: 'Logiciel métier sur mesure, secteur par secteur',
      title: 'Logiciel métier sur mesure.',
      description:
        'Logiciel métier sur mesure pour le BTP, l’industrie, le négoce, la formation, les cabinets comptables et juridiques, l’immobilier. Code et documentation livrés.',
      intro:
        'Les métiers pour lesquels nous construisons le plus souvent. Le vôtre n’y figure pas ? La méthode ne change pas : nous partons de votre façon de travailler.',
    },
  },

  /**
   * Chrome around the comparison pages of content/comparisons/: the
   * subscription set against one other way of getting software built.
   */
  comparisons: {
    also: 'Comparer aussi',
    index: {
      metaTitle: 'Agence, freelance, ESN ou recrutement : comparer avec l’abonnement',
      title: 'Comparer.',
      description:
        'L’abonnement de développement comparé à une agence web, un freelance, une ESN en régie et un recrutement : prix, délais, engagement, propriété du code.',
      intro:
        'Vous avez d’autres moyens de faire développer un logiciel. Nous les connaissons, et certains vous conviendront mieux que nous. Voici quand.',
    },
  },

  /**
   * The chrome around the articles: index header, bylines, labels. The
   * articles themselves live in content/articles/, outside the catalogues,
   * because they exist only in the language they were written in.
   */
  articles: {
    metaTitle: 'Articles',
    metaDescription:
      'Nos articles sur le logiciel sur mesure, la reprise d’existant et la souveraineté numérique.',
    title: 'Articles.',
    intro:
      'Ce que nous apprenons en construisant des logiciels que leurs utilisateurs possèdent : sur mesure, reprise d’existant, souveraineté numérique.',
    /** {date} is replaced by the article's own date, already localised. */
    published: 'Publié le {date}',
    updated: 'Mis à jour le {date}',
    /** {name} is the author's name. */
    by: 'Par {name}',
    read: 'Lire l’article',
    all: 'Tous les articles',
    feed: 'Flux RSS',
  },

  /**
   * The markdown rendering of the site, served to clients that ask for
   * text/markdown. Only the wrapper around the page's own copy lives here;
   * the body is the same catalogue entries the HTML renders.
   */
  markdown: {
    seeAlso: 'Voir aussi',
    /** {language} is replaced by the other language's own name. */
    otherLanguage: 'Cette page en {language}',
    home: 'Accueil',
    allPages: 'Toutes les pages',
    notFoundTitle: 'Page introuvable',
    notFoundIntro:
      'Cette adresse ne correspond à aucune page. Voici les pages du site, ainsi que le plan et les instructions pour les agents.',
  },

  footer: {
    tagline: 'L’équipe de développement de votre entreprise.',
    madeIn: 'Fait en France',
    flag: 'drapeau français',
    columns: [
      {
        key: 'offre',
        title: 'Ce que nous faisons',
        links: [
          { label: 'L’abonnement', href: anchorPath('home', 'fr', ANCHORS.offer) },
          { label: 'Développement sur mesure', href: path('conseil', 'fr') },
          { label: 'Audit de l’existant', href: path('audit', 'fr') },
          { label: 'Méthode', href: path('methode', 'fr') },
          { label: 'Questions', href: anchorPath('home', 'fr', ANCHORS.questions) },
        ],
      },
      {
        key: 'entreprise',
        title: 'L’entreprise',
        links: [
          { label: 'Convictions', href: path('convictions', 'fr') },
          { label: 'Souveraineté numérique', href: path('souverainete', 'fr') },
          { label: 'Articles', href: ARTICLES_BASE.fr },
          { label: 'Tensel, notre hébergement', href: TENSEL_URL },
        ],
      },
      {
        key: 'contact',
        title: 'Contact',
        links: [
          { label: 'Réserver un appel', href: path('contact', 'fr') },
          { label: 'contact@francaisedulogiciel.fr', href: 'mailto:contact@francaisedulogiciel.fr' },
        ],
      },
    ],
    /** Headings of the landing-page lists; each links to its index. */
    byRegion: 'Par région',
    byTrade: 'Par métier',
    byAlternative: 'Comparer',
    /** {year} is replaced at render time. */
    copyright: '© {year} La Française du Logiciel. Tous droits réservés.',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    /** Names the row of legal links for screen readers. */
    legalLabel: 'Informations légales',
  },
} as const
