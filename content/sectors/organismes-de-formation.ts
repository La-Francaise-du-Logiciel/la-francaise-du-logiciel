import { monthlyRatesFr } from '@/lib/offer'
import type { Sector } from '@/lib/sectors'

export const organismesDeFormation: Sector = {
  slug: 'organismes-de-formation',
  locale: 'fr',
  name: 'Organismes de formation',
  forSector: 'pour les organismes de formation',
  metaTitle: 'Logiciel sur mesure pour les organismes de formation',
  title: 'Logiciel sur mesure pour les organismes de formation.',
  description:
    'Logiciel sur mesure pour organisme de formation : émargements, évaluations, preuves Qualiopi, BPF, EDOF et OPCO, autour de votre outil de gestion.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel, studio de développement basé à Strasbourg, construit pour les organismes de formation un logiciel sur mesure qui tient les sessions, les émargements, les financements et les preuves Qualiopi, en complément de leur outil de gestion ou à sa place quand il ne suit plus.',
            'Digiforma, Dendreo et leurs concurrents couvrent bien le cas général. Les difficultés arrivent avec ce qui vous est propre : formateurs indépendants nombreux, plusieurs sites, formations en situation de travail, catalogue inter et intra mêlé, financeurs qui demandent chacun leurs pièces. Ce qui déborde finit dans des tableurs, et c’est là que nous intervenons.',
          ],
        },
      ],
    },
    {
      title: 'De la convention à l’évaluation à froid',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une session saisie une fois produit sa convention, ses convocations, ses feuilles d’émargement par demi-journée ou par séance, son certificat de réalisation et ses attestations. Le formateur fait signer sur tablette ou sur téléphone ; l’administration n’a plus à courir après les feuilles.',
            'L’évaluation à chaud part en fin de session. L’évaluation à froid part seule, quelques mois plus tard, au délai que vous fixez par formation. Les résultats se lisent par formation et par formateur, ce qui sert le pilotage autant que l’audit.',
          ],
        },
      ],
    },
    {
      title: 'Qualiopi : des preuves tenues au fil de l’eau',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le référentiel national qualité compte 7 critères et 32 indicateurs. La plupart se prouvent par des documents que l’organisme produit déjà : analyse du besoin, positionnement, adaptation du parcours, évaluations, traitement des réclamations, veille. L’outil rattache chaque pièce à l’indicateur qu’elle sert, au moment où elle est créée.',
            'Le jour de l’audit de surveillance ou de renouvellement, vous montrez vos données au lieu de les reconstituer. L’outil ne certifie rien : la décision revient à l’organisme certificateur. Ces preuves vous appartiennent et restent exportables, quel que soit le logiciel de demain.',
          ],
        },
      ],
    },
    {
      title: 'Financements : CPF, EDOF, OPCO',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une formation financée par le CPF se suit dans EDOF, l’espace des organismes sur Mon Compte Formation : entrée en formation, sortie, service fait. Une prise en charge OPCO demande ses propres pièces sur le portail de chaque OPCO. L’outil dit, dossier par dossier, ce qui reste à déclarer et quels justificatifs joindre, et prépare la facture au financeur.',
            'Si le service donne accès à son API à votre organisme, nous y raccordons votre logiciel. Sinon, vous saisissez les déclarations à la main à partir de la liste des informations et des justificatifs préparée par l’outil.',
          ],
        },
      ],
    },
    {
      title: 'Le bilan pédagogique et financier, chaque année',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le BPF se dépose chaque année : stagiaires, heures, produits ventilés par origine du financement. Si chaque session porte déjà ses stagiaires, ses heures réalisées et son financeur, les tableaux sortent des données au lieu d’être recomptés. Les formulaires changent d’une année sur l’autre ; l’outil change avec eux, par petites livraisons, comme le prévoit [notre méthode](/methode).',
            'Un outil maison écrit pour une autre époque de l’organisme ? L’[audit](/audit) dit ce qu’il en reste de fiable et compare, coûts à l’appui, sa reprise et un [développement neuf](/conseil).',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel sur mesure pour un organisme de formation ?',
      answer:
        `${monthlyRatesFr} Un organisme peut commencer par les émargements, puis automatiser les enquêtes de fin de session.`,
    },
    {
      question: 'Faut-il quitter Digiforma ou Dendreo pour travailler avec vous ?',
      answer:
        'Non. Si votre outil de gestion expose une API ou un export, nous construisons autour de lui ce qui vous manque. S’il ne suit plus, nous pouvons le remplacer et reprendre vos données ; nous n’avons de partenariat avec aucun éditeur.',
    },
    {
      question: 'Un logiciel sur mesure garantit-il la certification Qualiopi ?',
      answer:
        'Non. La certification est délivrée par un organisme certificateur après audit. L’outil tient les preuves des 32 indicateurs au fil de l’eau, ce qui rend l’audit plus simple à préparer.',
    },
    {
      question: 'Pouvez-vous automatiser les déclarations EDOF et les demandes de prise en charge OPCO ?',
      answer:
        'Quand le service ouvre une API à votre organisme, oui. Sinon, l’outil prépare la liste de ce qu’il faut déclarer et les justificatifs à joindre, et la saisie sur le portail reste à faire à la main.',
    },
    {
      question: 'Où sont hébergées les données des stagiaires ?',
      answer:
        'Nous choisissons l’hébergeur avec vous et les comptes sont ouverts au nom de votre organisme. Si vous le souhaitez, les données peuvent être hébergées en Europe, chez un hébergeur soumis au droit européen. Le code et la documentation sont dans un dépôt à votre nom ; si vous arrêtez, tout reste chez vous, sans frais de sortie.',
    },
  ],
}
