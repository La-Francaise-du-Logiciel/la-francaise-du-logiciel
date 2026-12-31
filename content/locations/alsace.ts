import { formatPrice, monthlyRatesFr, OFFER } from '@/lib/offer'
import type { Location } from '@/lib/locations'

export const alsace: Location = {
  slug: 'alsace',
  locale: 'fr',
  name: 'Alsace',
  inPlace: 'en Alsace',
  areaType: 'AdministrativeArea',
  metaTitle: 'Développement de logiciel sur mesure en Alsace',
  title: 'Développement de logiciel sur mesure en Alsace.',
  description:
    'Logiciel sur mesure en Alsace : outils métier pour les PME de Mulhouse, Colmar, Haguenau et Strasbourg, prix mensuel affiché, cadrage dans vos locaux.',
  published: '2026-09-06',
  updated: '2026-12-31',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel construit des logiciels métier sur mesure pour les PME industrielles, les négoces et les entreprises familiales d’Alsace, dans le Bas-Rhin comme dans le Haut-Rhin.',
            'Mulhouse, Colmar, Haguenau, Sélestat, Saverne, Guebwiller : nous venons chez vous, en ville, dans les vallées ou dans les zones d’activité qui les relient. Pour un projet dans l’Eurométropole, voyez notre page [logiciel sur mesure à Strasbourg](/logiciel-sur-mesure/strasbourg).',
          ],
        },
      ],
    },
    {
      title: 'Les outils que nous développons pour les PME alsaciennes',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Suivi de production',
              desc: 'Les ordres de fabrication, les temps et les rebuts saisis au poste, et l’avancement de chaque commande visible depuis le bureau.',
            },
            {
              title: 'Chiffrage et devis',
              desc: 'Vos gammes, vos coûts matière et vos remises dans un même calcul, avec un devis en français ou en allemand à la sortie.',
            },
            {
              title: 'Stocks et commandes',
              desc: 'Les quantités par dépôt, les réservations et un portail où vos clients commandent à leurs tarifs.',
            },
            {
              title: 'Chantiers et tournées',
              desc: 'Le planning des équipes, les bons signés sur téléphone et les photos, pour les entreprises du bâtiment et les services de maintenance.',
            },
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'Nous détaillons ces outils par métier : [industrie](/logiciel-metier/industrie), [négoce et distribution](/logiciel-metier/negoce-distribution), [bâtiment](/logiciel-metier/btp).',
          ],
        },
      ],
    },
    {
      title: 'Comment démarre un projet',
      blocks: [
        {
          kind: 'bullets',
          items: [
            'Un premier appel gratuit, d’une demi-heure en général. Vous décrivez le problème et nous vous disons si un logiciel sur mesure est la bonne réponse.',
            'Une visite dans vos locaux. Nous regardons le travail se faire et nous listons les fichiers et les logiciels à reprendre ou à relier.',
            'Une première version limitée à un seul usage, par exemple la saisie des temps sur une ligne. Votre équipe s’en sert et nous dit ce qui gêne.',
            'La suite, demande par demande, dans l’ordre que vous fixez. Un second développeur relit chaque livraison.',
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'Vous hésitez avec une embauche ? Nous avons comparé l’abonnement et le [recrutement d’un développeur](/comparer/recruter-un-developpeur).',
          ],
        },
      ],
    },
    {
      title: 'Nous venons à Mulhouse, Colmar ou Haguenau',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le cadrage d’un projet et la restitution d’un audit se font chez vous. Un processus industriel se comprend mieux devant la machine ou le quai de chargement qu’en réunion vidéo, alors nous nous déplaçons jusqu’à l’usine, au dépôt ou au bureau.',
            'Nous poursuivons le développement à distance. Vous testez les livraisons à mesure qu’elles arrivent et vous pouvez modifier l’ordre des demandes à tout moment. La passation de l’outil à l’équipe d’atelier peut aussi se faire sur place.',
          ],
        },
      ],
    },
    {
      title: 'L’atelier, le négoce et l’entreprise familiale',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Beaucoup d’entreprises alsaciennes sont des PME industrielles ou des maisons familiales, souvent sous-traitantes, qui ont grandi avec leurs propres outils. Le planning d’atelier tient dans un tableur. Les devis sortent d’un modèle Word. Le logiciel de gestion a été écrit par un prestataire qui ne répond plus, ou par un proche de la famille.',
            'Un progiciel standard leur demande de changer leur façon de travailler. Nous faisons l’inverse : un [logiciel métier pour l’industrie](/logiciel-metier/industrie) qui reprend vos règles de gestion, vos gammes et vos tarifs négociés, et qui se branche sur le logiciel comptable que vous gardez.',
            'Quand un existant est en jeu, l’[audit](/audit) vient d’abord : l’état du code et des données, ce qui va casser, le coût d’une reprise et celui d’une refonte. C’est aussi un bon moment pour une entreprise familiale qui prépare une transmission et veut savoir sur quoi repose son outil.',
          ],
        },
      ],
    },
    {
      title: 'Travailler avec l’Allemagne et la Suisse',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'L’Alsace est frontalière de l’Allemagne à l’est et au nord, et de la Suisse au sud, autour de Bâle. Pour beaucoup d’entreprises d’ici, une partie des clients, des fournisseurs ou des salariés vit de l’autre côté de la frontière.',
            'Concrètement, cela donne des devis, des bons de livraison et des factures en français et en allemand, des fiches articles avec les deux désignations, des contacts germanophones qui reçoivent leurs documents dans leur langue. Avec la Suisse, hors de l’Union européenne, s’ajoutent le franc suisse et les formalités douanières. Avec l’Allemagne, ce sont les numéros de TVA intracommunautaire et les mentions qui vont avec.',
            'Les logiciels standards gèrent mal ces cas, ou les facturent en option. Nous construisons l’outil pour qu’il gère les deux langues et les deux devises dès le départ. Les libellés allemands, c’est vous ou votre traducteur qui les validez, parce que c’est votre vocabulaire métier.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel sur mesure pour une PME alsacienne ?',
      answer:
        `${monthlyRatesFr} Six mois avec Essentiel reviennent à ${formatPrice(OFFER.essentiel * 6, 'fr')} HT, hors hébergement et licences. Vous arrêtez quand vous voulez, le mois commencé est dû. Nous pouvons aussi travailler au forfait si votre projet s’y prête mieux.`,
    },
    {
      question: 'Vous déplacez-vous à Mulhouse, Colmar ou Haguenau ?',
      answer:
        'Oui. Le cadrage d’un projet et la restitution d’un audit se font dans vos locaux, partout en Alsace. Le développement se poursuit ensuite à distance.',
    },
    {
      question: 'Travaillez-vous avec des entreprises qui ont des clients allemands ou suisses ?',
      answer:
        'Oui, nous construisons des outils qui produisent leurs documents en français et en allemand et gèrent l’euro comme le franc suisse. Si votre société est elle-même établie en Allemagne ou en Suisse, parlons-en au premier appel, qui est gratuit.',
    },
    {
      question: 'Pouvez-vous relier l’outil à notre logiciel de gestion, Sage, Cegid ou EBP ?',
      answer:
        'Si le logiciel expose une API ou permet un export de ses données, l’outil sur mesure peut lire et écrire dedans. L’audit ou le cadrage vérifie ce que votre version permet avant qu’on s’engage sur une intégration.',
    },
    {
      question: 'Pouvez-vous reprendre un logiciel écrit par un ancien prestataire ?',
      answer:
        'Oui, la reprise de code existant fait partie de l’abonnement. Nous commençons souvent par un audit, qui chiffre la reprise et la refonte côte à côte, et le code repris reste dans un dépôt à votre nom.',
    },
  ],
}
