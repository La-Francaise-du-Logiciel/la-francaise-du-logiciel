import type { Location } from '@/lib/locations'

export const paris: Location = {
  slug: 'paris',
  locale: 'fr',
  name: 'Paris',
  inPlace: 'à Paris',
  areaType: 'City',
  metaTitle: 'Développement de logiciel sur mesure à Paris',
  title: 'Développement de logiciel sur mesure à Paris.',
  description:
    'Logiciel sur mesure à Paris pour PME et associations : un abonnement plutôt qu’un freelance ou un recrutement, et un fondateur en région parisienne.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel développe des [logiciels métier et des applications web sur mesure](/conseil) pour les PME et les associations parisiennes, en abonnement mensuel ou au forfait.',
            'L’un des fondateurs vit en région parisienne. Un cadrage dans vos locaux, une restitution d’audit, un point d’étape autour d’une vraie table : à Paris, cela s’organise en quelques jours. Et une partie de notre infrastructure tourne déjà ici : Tensel, notre plateforme d’hébergement d’applications, opère ses serveurs à Paris.',
          ],
        },
      ],
    },
    {
      title: 'Développeur freelance ou agence à Paris ?',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'C’est souvent la première question. Un développeur freelance parle directement avec vous et va vite sur un besoin précis. Mais il est seul : s’il tombe malade, prend une mission plus longue ailleurs ou change de métier, votre outil s’arrête avec lui, et personne n’a relu son code.',
            'Une agence apporte une équipe, et avec elle des intermédiaires. Un chef de projet se place entre vous et le développeur, le devis couvre la structure, et le dépôt reste parfois au nom de l’agence.',
            'Nous sommes entre les deux. Vous parlez chaque jour avec un fondateur, qui cadre chaque demande et relit chaque livraison. Le code est dans un dépôt à votre nom. Et comme nous travaillons entièrement à distance, sans bureaux, aucun loyer parisien ne se retrouve dans nos prix.',
          ],
        },
      ],
    },
    {
      title: 'Un abonnement plutôt qu’un développeur salarié',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Recruter un développeur, c’est une annonce, des entretiens, une période d’essai, puis quelqu’un à encadrer et à remplacer s’il part. Pour une PME parisienne sans équipe technique, cela devient un deuxième métier.',
            'L’abonnement remplace ce poste par une file de demandes. Vous y mettez ce dont vous avez besoin, dans l’ordre que vous choisissez, et nous les traitons une à une. Le mois suivant, vous continuez, vous arrêtez, ou vous ouvrez un second créneau pour faire avancer deux demandes en parallèle.',
            'Ce n’est pas une équipe interne pour autant. Il n’y a pas d’astreinte, ni la nuit ni le week-end. Si votre activité exige quelqu’un de disponible à toute heure, il vous faut un autre dispositif, et nous vous le dirons dès le premier appel.',
          ],
        },
      ],
    },
    {
      title: 'Ce que demandent les PME et les associations parisiennes',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Beaucoup de PME parisiennes sont des sociétés de services, des agences, des cabinets ou des commerces à plusieurs adresses. Leurs demandes se ressemblent : un back-office qui remplace les tableurs partagés, un portail où les clients suivent leur dossier, des tâches répétitives automatisées entre Google Workspace ou Microsoft 365 et l’outil de facturation.',
            'Les associations ont d’autres contraintes. Elles gèrent des adhérents, des bénévoles, des dons et leurs reçus fiscaux, des subventions à justifier, avec un budget qui n’a pas de place pour des fonctions inutiles. Un outil sur mesure se limite à ce qu’elles utilisent vraiment, et peut grandir ensuite demande par demande.',
            'Quand un outil existe déjà, construit par un prestataire ou un bénévole qui n’est plus là, nous commençons par un [audit](/audit) pour savoir s’il vaut mieux le reprendre ou le refaire. Le déroulé complet est décrit dans [notre méthode](/methode).',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Faut-il être à Paris pour travailler avec vous ?',
      answer:
        'Non. La Française du Logiciel travaille à distance par défaut, avec des échanges quotidiens et deux points par mois. L’un des fondateurs vit en région parisienne, ce qui permet un cadrage ou une restitution d’audit dans vos locaux quand cela vaut le déplacement.',
    },
    {
      question: 'Combien coûte un logiciel sur mesure à Paris ?',
      answer:
        'L’abonnement coûte 2 000 € HT par mois, avec des demandes illimitées traitées une à une et sans engagement. Un projet au forfait commence à 5 000 € HT, avec un prix ferme fixé après cadrage, et un audit de l’existant dès 500 € HT.',
    },
    {
      question: 'Un abonnement plutôt qu’un développeur salarié à Paris, pourquoi ?',
      answer:
        'L’abonnement évite le recrutement, l’encadrement et le risque d’un départ, et chaque livraison est relue par un fondateur. Il s’arrête d’un mois sur l’autre, sans frais de sortie. En revanche, il ne comprend pas d’astreinte la nuit ou le week-end.',
    },
    {
      question: 'Pouvez-vous connecter l’outil à HubSpot, Pennylane ou Google Workspace ?',
      answer:
        'Si l’outil expose une API ou un export de ses données, nous pouvons y brancher votre logiciel sur mesure. Nous vérifions ce que votre abonnement à ces services permet avant de nous engager sur une intégration.',
    },
    {
      question: 'Et si nous voulons changer de prestataire ?',
      answer:
        'Le code, les maquettes et la documentation vous appartiennent au fur et à mesure que les livraisons sont payées, dans un dépôt à votre nom. Vous arrêtez quand vous voulez, le mois commencé est dû, et nous faisons la passation au prestataire suivant.',
    },
  ],
}
