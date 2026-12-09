import type { Sector } from '@/lib/sectors'

export const negoceDistribution: Sector = {
  slug: 'negoce-distribution',
  locale: 'fr',
  name: 'Négoce et distribution',
  forSector: 'pour le négoce et la distribution',
  metaTitle: 'Logiciel négoce sur mesure : portail B2B, tarifs, stocks',
  title: 'Logiciel négoce sur mesure : portail B2B, tarifs, stocks.',
  description:
    'Logiciel négoce sur mesure : portail de commande B2B aux tarifs de chaque client, stocks multi-dépôts, EDI et facture électronique, relié à votre ERP.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel, studio de développement basé à Strasbourg, construit des logiciels sur mesure pour les négociants et distributeurs B2B : portail de commande, tarifs clients, stocks et EDI, reliés à la gestion commerciale qui tient déjà vos comptes.',
            'Dans beaucoup de négoces, la commande arrive par e-mail, le tarif du client vit dans un fichier, le stock dans un autre, et quelqu’un ressaisit le tout dans l’outil de gestion. Chaque ressaisie est une erreur en attente.',
          ],
        },
      ],
    },
    {
      title: 'Un portail de commande B2B aux conditions de chaque client',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Vos clients se connectent et commandent au prix qui est le leur : tarif négocié, remise par famille ou par quantité, prix nets sur certaines références, franco de port calculé au panier. Ils retrouvent leur historique, leurs factures et leurs reliquats, et recommandent en deux clics ce qu’ils achètent chaque mois.',
            'Un logiciel générique ignore ces conditions négociées, ou les facture en développement spécifique. Dans un outil [sur mesure](/conseil), elles sont le point de départ, exceptions connues des seuls commerciaux comprises. Et si votre portail actuel repose sur un module e-commerce qui ne sait pas gérer les prix nets, l’[audit](/audit) dit ce qu’on peut en garder.',
          ],
        },
      ],
    },
    {
      title: 'Stocks multi-dépôts et préparation de commandes',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le stock affiché au client doit être le vrai, dépôt par dépôt. L’outil lit les quantités disponibles, réserve à la commande, propose le dépôt qui peut livrer et crée le reliquat quand la quantité manque, avec sa date prévue.',
            'En entrepôt, la préparation se fait sur terminal ou sur tablette : liste de prélèvement triée par emplacement, scan des articles, écarts signalés au moment où ils se produisent. Le bon de livraison part de ce qui a été préparé, pas de ce qui a été commandé.',
          ],
        },
      ],
    },
    {
      title: 'Un catalogue produits, une seule saisie',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un portail ne vaut que ce que vaut son catalogue. Désignations, conditionnements, photos, fiches techniques, articles de substitution : quand ces données sont dispersées, nous construisons le référentiel produit, un PIM à votre mesure, qui alimente le portail, les fiches commerciales et les fichiers envoyés à vos clients.',
            'Articles, clients et tarifs restent tenus dans votre ERP ou votre gestion commerciale. L’outil s’y synchronise, si elle expose une API ou des exports, au lieu de vous faire saisir deux fois la même référence.',
          ],
        },
      ],
    },
    {
      title: 'EDI et facturation électronique',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Certains donneurs d’ordre n’acceptent que l’EDI : commandes en ORDERS, avis d’expédition en DESADV, factures en INVOIC. Nous ne remplaçons pas votre prestataire EDI ; nous branchons votre outil sur lui, pour qu’une commande EDI suive le même circuit qu’une commande du portail et que l’avis d’expédition parte de la préparation réelle.',
            'Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques. Les grandes entreprises et les ETI les émettent déjà ; les PME suivront au 1er septembre 2027, via une plateforme agréée. Pour un négoce, la facture est le bout de la chaîne : quand la commande arrive structurée, la facture sort structurée. Nous raccordons votre gestion et votre portail à la plateforme agréée de votre choix.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un portail de commande B2B sur mesure ?',
      answer:
        'Il se construit soit en abonnement, à 2 000 € HT par mois sans engagement, demande après demande, soit au forfait, dès 5 000 € HT, à prix ferme fixé après cadrage. Si un portail ou un outil maison existe déjà, son audit commence à 500 € HT.',
    },
    {
      question:
        'Le portail peut-il se connecter à notre ERP ou gestion commerciale (Sage 100, Divalto, EBP…) ?',
      answer:
        'Oui, si elle expose une API ou des exports réguliers : articles, clients, tarifs et stocks en descendent, les commandes y remontent. Nous le vérifions au cadrage, avant de fixer un prix.',
    },
    {
      question: 'Gérez-vous l’EDI avec nos clients grands comptes ?',
      answer:
        'Nous branchons votre outil sur votre prestataire EDI pour traiter les messages ORDERS, DESADV et INVOIC dans le même circuit que vos autres commandes. Le prestataire reste votre interlocuteur pour les échanges avec vos partenaires.',
    },
    {
      question: 'Le portail peut-il afficher un tarif différent pour chaque client ?',
      answer:
        'Oui, c’est son point de départ : tarif négocié, remises par famille ou par volume, prix nets, francos. Les règles sont reprises de votre gestion commerciale quand elles y existent, et ajoutées dans l’outil quand elles ne vivent que dans la tête de vos commerciaux.',
    },
    {
      question: 'Combien de temps pour mettre en ligne un portail B2B ?',
      answer:
        'Cela dépend surtout de l’état de vos données articles et tarifs, et de ce que votre ERP laisse lire. Au forfait, le délai est fixé avec le prix après cadrage ; en abonnement, une première version peut ouvrir à quelques clients avant d’être étendue aux autres.',
    },
    {
      question: 'Où sont hébergées nos données clients et tarifaires ?',
      answer:
        'En Europe par défaut, sur des comptes à votre nom. Chaque client ne voit que ses propres tarifs, et le code du portail vous appartient, livré dans un dépôt à votre nom.',
    },
  ],
}
