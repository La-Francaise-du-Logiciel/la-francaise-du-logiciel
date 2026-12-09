import type { Sector } from '@/lib/sectors'

export const btp: Sector = {
  slug: 'btp',
  locale: 'fr',
  name: 'BTP',
  forSector: 'pour le BTP et les artisans',
  metaTitle: 'Logiciel BTP sur mesure : devis, chantiers, situations',
  title: 'Logiciel BTP sur mesure : devis, chantiers, situations.',
  description:
    'Logiciel BTP sur mesure : devis et métrés, situations de travaux, sous-traitance, suivi de chantier sur tablette, construit autour de votre entreprise.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel, studio de développement basé à Strasbourg, construit des logiciels sur mesure pour les entreprises du bâtiment et des travaux publics : devis et métrés, situations de travaux, sous-traitance et suivi de chantier, reliés entre eux.',
            'Sur beaucoup de chantiers, le logiciel s’appelle encore Excel, WhatsApp et un classeur dans la camionnette. Les métrés se retapent du plan au devis, puis du devis à la situation, et la facturation attend que quelqu’un ait une soirée à y consacrer.',
            'Batappli, Onaya, EBP Bâtiment, Obat : les logiciels BTP du marché couvrent le devis et la facture de la plupart des entreprises. Quand votre façon de chiffrer ou de suivre un chantier ne rentre pas dans leurs cases, nous construisons [la partie qui manque](/conseil), ou le lien entre ces outils et le reste, s’ils exposent une API ou des exports.',
          ],
        },
      ],
    },
    {
      title: 'Du devis à la situation de travaux',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Tout part du chiffrage. Le devis se construit à partir de vos métrés, de votre bibliothèque d’ouvrages et de vos prix, et il sert ensuite de base à tout le reste. Pour un appel d’offres, la DPGF ou le DQE du maître d’ouvrage se remplit depuis vos ouvrages au lieu d’être recopié ligne à ligne.',
            'Une fois le marché signé, le devis devient le référentiel du chantier. Les situations mensuelles se calculent sur l’avancement déclaré, les avenants s’ajoutent sans effacer l’historique, la retenue de garantie est suivie jusqu’à sa libération. Le décompte final ne se reconstitue plus à partir de trois versions du même tableur.',
          ],
        },
      ],
    },
    {
      title: 'La sous-traitance, suivie au chantier',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Faire intervenir un sous-traitant, c’est une déclaration de sous-traitance, l’agrément de ses conditions de paiement par le maître d’ouvrage, puis des factures en autoliquidation de TVA à contrôler. Quand ces étapes vivent dans des e-mails, l’une d’elles finit par manquer.',
            'L’outil les rattache au chantier : le dossier de chaque sous-traitant et son statut, le montant engagé face au marché, les factures reçues et ce qu’il reste à payer. Le conducteur de travaux sait qui a été agréé avant que l’équipe arrive sur place.',
          ],
        },
      ],
    },
    {
      title: 'Sur le chantier, depuis une tablette',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le planning et l’affectation des équipes se consultent sur téléphone. Les bons d’intervention et les attachements se signent sur place, les photos se rangent d’elles-mêmes au bon lot et à la bonne date. Si le réseau saute au sous-sol, la saisie attend son retour au lieu de se perdre.',
            'En fin de chantier, les réserves relevées en photo alimentent le PV de réception, leur levée se suit point par point, et le DOE se compose à partir des documents classés pendant les travaux. Personne ne passe sa dernière semaine à chercher des PDF. Nous dessinons ces écrans avec ceux qui les utiliseront, comme le décrit [notre méthode](/methode).',
          ],
        },
      ],
    },
    {
      title: 'Facturation électronique',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir ses factures fournisseurs au format électronique. Les PME et micro-entreprises du bâtiment devront émettre les leurs au 1er septembre 2027, via une plateforme agréée. Si vos situations sortent aujourd’hui d’un tableur, c’est le moment de les produire depuis le suivi de chantier, au bon format et avec les mentions du bâtiment, autoliquidation en sous-traitance et retenue de garantie comprises.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel BTP sur mesure ?',
      answer:
        'Trois formules. L’abonnement, à 2 000 € HT par mois sans engagement, fait avancer vos demandes une à une dans l’ordre que vous fixez ; le projet au forfait, dès 5 000 € HT, donne un prix ferme après cadrage pour un périmètre fermé ; l’audit de votre outil actuel commence à 500 € HT.',
    },
    {
      question:
        'Pouvez-vous relier notre logiciel de devis (Batappli, Onaya, EBP Bâtiment, Obat…) à nos autres outils ?',
      answer:
        'Oui, si le logiciel expose une API ou des exports exploitables : c’est la première chose que nous vérifions, avant de chiffrer. Nous travaillons avec ce que l’outil met à disposition.',
    },
    {
      question: 'L’application de chantier fonctionne-t-elle sans réseau ?',
      answer:
        'Elle peut être conçue pour : les saisies, les photos et les signatures restent sur la tablette et partent au retour de la connexion. Le choix se fait au cadrage, parce qu’il pèse sur toute la conception.',
    },
    {
      question: 'Le logiciel gère-t-il la sous-traitance, l’autoliquidation et la retenue de garantie ?',
      answer:
        'Il gère les règles que vous lui donnez : déclarations de sous-traitance, factures en autoliquidation de TVA, retenue de garantie et sa libération. Ces règles sont validées avec votre expert-comptable avant d’être programmées.',
    },
    {
      question: 'Combien de temps avant d’utiliser un premier outil sur les chantiers ?',
      answer:
        'Cela dépend de ce qui existe déjà et de la demande choisie en premier. En abonnement, nous commençons par celle que vous jugez la plus utile et vous l’utilisez dès sa livraison ; au forfait, le délai est fixé avec le prix, après le cadrage.',
    },
    {
      question: 'Les données de chantier et le code nous appartiennent-ils ?',
      answer:
        'Oui. Les données sont hébergées en Europe par défaut, sur des comptes à votre nom, et le code est livré dans un dépôt à votre nom avec sa documentation. Si vous arrêtez l’abonnement, tout reste chez vous, sans frais de sortie.',
    },
  ],
}
