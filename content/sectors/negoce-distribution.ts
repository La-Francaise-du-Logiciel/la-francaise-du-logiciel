import { monthlyRatesFr } from '@/lib/offer'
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
            'Dans beaucoup d’entreprises de négoce, les commandes arrivent par e-mail. Les tarifs clients et les stocks sont dans des fichiers séparés. Il faut ensuite tout ressaisir dans le logiciel de gestion, avec le risque de se tromper.',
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
            'Désignations, conditionnements, photos, fiches techniques, articles de substitution : quand ces données sont dispersées, nous construisons le référentiel produit, un PIM à votre mesure, qui alimente le portail, les fiches commerciales et les fichiers envoyés à vos clients.',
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
        `${monthlyRatesFr} Intensif permet de travailler sur les tarifs par client et la synchronisation avec votre ERP en parallèle. Nous privilégions l’abonnement, mais nous pouvons aussi travailler au forfait si votre projet s’y prête mieux.`,
    },
    {
      question:
        'Le portail peut-il se connecter à notre ERP ou gestion commerciale (Sage 100, Divalto, EBP…) ?',
      answer:
        'Oui, si votre logiciel dispose d’une API ou permet des exports réguliers. Le portail peut ainsi récupérer les articles, les clients, les tarifs et les stocks. Nous vérifions aussi comment lui transmettre les commandes avant de commencer le développement.',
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
        'Cela dépend de vos données articles et tarifs, et de ce que votre ERP laisse lire. Vous pouvez ouvrir le portail à quelques clients avant de l’étendre aux autres.',
    },
    {
      question: 'Où sont hébergées nos données clients et tarifaires ?',
      answer:
        'Nous choisissons l’hébergeur avec vous et les comptes sont à votre nom. Nous pouvons prévoir un hébergement en Europe. Chaque client ne voit que ses propres tarifs. Le code du portail vous appartient et se trouve dans un dépôt à votre nom.',
    },
  ],
}
