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
    'Logiciel sur mesure en Alsace, hors Strasbourg : outils métier pour les PME de Mulhouse, Colmar ou Haguenau, documents bilingues, cadrage dans vos locaux.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel construit des logiciels métier sur mesure pour les PME industrielles, les négoces et les entreprises familiales d’Alsace, dans le Haut-Rhin comme dans le Bas-Rhin hors de Strasbourg.',
            'Mulhouse, Colmar, Haguenau, Sélestat, Saverne, Guebwiller : nous venons chez vous, en ville, dans les vallées ou dans les zones d’activité qui les relient. Pour un projet dans l’Eurométropole, voyez notre page [logiciel sur mesure à Strasbourg](/logiciel-sur-mesure/strasbourg).',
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
            'Le reste avance à distance. Une PME de Colmar ou de Saverne n’a pas besoin d’un développeur dans ses murs pour voir son outil progresser. Elle échange chaque jour avec le fondateur qui suit son compte, teste les livraisons quand elles arrivent, et fait deux points par mois pour réordonner les demandes. La passation de l’outil à l’équipe d’atelier peut aussi se faire sur place.',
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
        'La Française du Logiciel propose un abonnement à 2 000 € HT par mois, avec des demandes illimitées traitées une à une et sans engagement. Un projet au forfait commence à 5 000 € HT, prix ferme fixé après cadrage, et un audit de l’existant dès 500 € HT. Les déplacements en Alsace pour le cadrage ne changent pas ces tarifs.',
    },
    {
      question: 'Vous déplacez-vous à Mulhouse, Colmar ou Haguenau ?',
      answer:
        'Oui. Le cadrage d’un projet et la restitution d’un audit se font dans vos locaux, partout en Alsace. Le développement avance ensuite à distance, avec des échanges quotidiens et deux points par mois.',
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
