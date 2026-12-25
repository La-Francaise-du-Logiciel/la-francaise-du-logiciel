import { monthlyRatesFr } from '@/lib/offer'
import type { Sector } from '@/lib/sectors'

export const industrie: Sector = {
  slug: 'industrie',
  locale: 'fr',
  name: 'Industrie',
  forSector: 'pour l’industrie',
  metaTitle: 'Logiciel industriel sur mesure : production, traçabilité',
  title: 'Logiciel industriel sur mesure : production, traçabilité.',
  description:
    'Logiciel industriel sur mesure : ordres de fabrication au poste, traçabilité lot et série, qualité et maintenance, relié à l’ERP en place sans le remplacer.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel, studio de développement basé à Strasbourg, construit des logiciels sur mesure pour les PME industrielles : suivi de production en atelier, traçabilité, qualité et maintenance, branchés sur l’ERP que vous avez déjà.',
            'Même avec un ERP pour les commandes et la comptabilité, certains ateliers impriment les ordres de fabrication, recopient les temps de travail le soir et consignent les contrôles qualité dans un classeur. Nous développons un [outil métier](/conseil) pour gérer ces tâches en complément de votre ERP.',
          ],
        },
      ],
    },
    {
      title: 'Les ordres de fabrication, suivis au poste',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une GPAO ou un MES du commerce apporte un modèle complet, et le projet de déploiement qui va avec. Beaucoup d’ateliers n’en utilisent qu’une partie : voir les OF lancés, les pointer au poste, savoir où en est chaque commande. Nous construisons cette partie-là, à l’échelle de votre atelier.',
            'L’opérateur saisit sur une tablette fixée au poste : début et fin d’opération, quantités bonnes et rebutées, cause d’arrêt. Deux ou trois gestes suffisent. Le chef d’atelier voit l’avancement en direct, et le TRS (OEE en anglais) se calcule à partir de ces saisies au lieu d’être estimé en fin de mois.',
            'Quand une machine expose ses données, compteurs, états ou alarmes, par un protocole standard ou un fichier, l’outil peut les lire. Cela s’étudie machine par machine : nous ne programmons pas d’automates, et nous cadrons ce point avec vous et votre automaticien avant de le promettre.',
          ],
        },
      ],
    },
    {
      title: 'Traçabilité lot et série, non-conformités',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La traçabilité se construit pendant la production, pas après. Chaque lot de matière consommé est rattaché à l’OF, chaque lot ou numéro de série produit garde son historique. Retrouver les produits finis où est parti un lot fournisseur douteux tient en une recherche au lieu d’une journée dans les archives.',
            'Les non-conformités se déclarent au poste, photo à l’appui, puis suivent leur circuit : analyse, action corrective, clôture. Si vous êtes certifiés ISO 9001, ou fournisseur automobile sous IATF 16949, l’outil conserve les enregistrements dans la forme que votre système qualité a définie. La certification reste l’affaire de votre responsable qualité ; l’outil lui épargne la ressaisie.',
          ],
        },
      ],
    },
    {
      title: 'Une GMAO à la taille de l’atelier',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Les plans de maintenance préventive vivent souvent dans un tableur que seul le technicien sait lire. Une GMAO sur mesure tient l’inventaire des équipements, déclenche les interventions au calendrier ou aux heures de fonctionnement, enregistre les pannes et les pièces changées. Comme les arrêts déclarés en production arrivent dans la même base, on voit enfin quelle machine coûte le plus en disponibilité.',
          ],
        },
      ],
    },
    {
      title: 'Avec l’ERP en place, pas à sa place',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Sage X3, SAP Business One, Divalto, Silex ou un autre : nous ne remplaçons pas votre ERP. L’outil d’atelier en récupère les OF, les gammes et les nomenclatures, et y renvoie les temps, les consommations et les quantités produites, s’il expose une API ou des exports. Ce que votre installation permet se vérifie dès le cadrage, premier temps de [notre méthode](/methode).',
            'Dans beaucoup d’usines tourne aussi une application Access ou un vieux client lourd que plus personne ne sait modifier, et qui porte des règles écrites nulle part ailleurs. L’[audit](/audit) commence par lister ce qu’il fait réellement, avant de décider ce qu’on en garde.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel de suivi de production sur mesure ?',
      answer:
        `${monthlyRatesFr} Pour un premier atelier, commencez par exemple par la saisie des temps sur une ligne. Nous privilégions l’abonnement, mais nous pouvons aussi travailler au forfait si votre projet s’y prête mieux.`,
    },
    {
      question:
        'Votre outil peut-il se connecter à notre ERP (Sage X3, SAP Business One, Divalto, Silex…) ?',
      answer:
        'Oui, si votre ERP dispose d’une API ou permet d’exporter les données nécessaires. Nous le vérifions avec vous avant de commencer le développement.',
    },
    {
      question: 'Récupérez-vous les données des machines et des automates ?',
      answer:
        'Quand une machine expose ses données, par un protocole standard, un fichier ou une base, l’outil peut les lire. Nous ne programmons pas d’automates : ce point se cadre machine par machine, avec vous et, si besoin, votre automaticien ou le constructeur.',
    },
    {
      question: 'Un outil sur mesure aide-t-il à passer un audit ISO 9001 ?',
      answer:
        'Il tient la traçabilité, les non-conformités et les actions correctives dans la forme que votre système qualité a définie, et sort les enregistrements à la demande. Il ne garantit aucune certification : elle dépend de votre organisation et de votre organisme certificateur.',
    },
    {
      question: 'Combien de temps pour équiper un premier atelier ?',
      answer:
        'Cela dépend de l’ERP, du nombre de postes et de ce qui existe déjà. Vous pouvez commencer par une ligne ou un îlot et étendre ensuite.',
    },
    {
      question: 'Où sont hébergées nos données de production, et à qui appartient le logiciel ?',
      answer:
        'Nous choisissons l’hébergeur avec vous, en Europe si vous le souhaitez. Les comptes sont à votre nom et le code est livré dans un dépôt qui vous appartient. Si vous arrêtez, tout reste chez vous, sans frais de sortie.',
    },
  ],
}
