import type { Location } from '@/lib/locations'

export const strasbourg: Location = {
  slug: 'strasbourg',
  locale: 'fr',
  name: 'Strasbourg',
  inPlace: 'à Strasbourg',
  areaType: 'City',
  metaTitle: 'Développement de logiciel sur mesure à Strasbourg',
  title: 'Développement de logiciel sur mesure à Strasbourg.',
  description:
    'Logiciel sur mesure à Strasbourg : outils métier et applications web pour l’Eurométropole, rendez-vous dans vos locaux, code livré dans un dépôt à votre nom.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel est un studio de développement immatriculé à Strasbourg, qui construit des logiciels métier et des applications web sur mesure pour les entreprises, les cabinets et les associations de Strasbourg et de l’Eurométropole.',
            'Qu’on tape « développeur logiciel Strasbourg », « agence de développement Strasbourg » ou « logiciel sur mesure Strasbourg », le besoin derrière la recherche est souvent le même. Il vous faut un outil qui suit votre façon de travailler, construit par des gens que vous pouvez rencontrer.',
          ],
        },
      ],
    },
    {
      title: 'Se voir à Strasbourg plutôt qu’en visio',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Notre siège est à Strasbourg et l’un des fondateurs y vit. Nous n’avons pas de bureaux à faire visiter, alors c’est nous qui venons : au cabinet, à l’atelier, à l’entrepôt du port ou dans les locaux de l’association.',
            'Le premier temps de [notre méthode](/methode) se passe chez vous quand c’est possible. Une matinée à regarder comment le travail se fait vaut mieux qu’un cahier des charges. On voit le classeur posé à côté de l’écran, la colonne du tableur que seule une personne comprend, la ressaisie de fin de journée. La restitution d’un audit et la passation d’un outil se font aussi autour d’une table, avec ceux qui vont s’en servir.',
            'Entre deux rencontres, le travail avance à distance. Vous échangez chaque jour avec le fondateur qui suit votre compte, et deux points par mois servent à remettre les demandes dans l’ordre qui vous arrange.',
          ],
        },
      ],
    },
    {
      title: 'Ce que l’économie strasbourgeoise demande à ses outils',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'L’économie de Strasbourg est d’abord tertiaire : cabinets, sociétés de services, associations, enseignement et recherche. La ville accueille aussi des institutions européennes, un port rhénan et un pôle de santé construit autour des hôpitaux universitaires. Kehl est de l’autre côté du pont, et beaucoup d’employeurs ont des salariés, des clients ou des partenaires en Allemagne.',
          ],
        },
        {
          kind: 'bullets',
          items: [
            'Un cabinet ou une société de services réunit le suivi des dossiers, les relances et la facturation dans un même outil, à la place des tableurs partagés.',
            'Une association ou un organisme qui gravite autour des institutions européennes gère ses adhérents, ses subventions et ses événements, avec des formulaires et des documents en plusieurs langues.',
            'Une entreprise installée sur le port suit ses marchandises, ses bons de livraison et ses échanges de données avec les transporteurs.',
            'Un cabinet médical, un centre de santé ou un laboratoire s’équipe d’un outil de gestion interne, hébergé chez un hébergeur certifié HDS dès qu’il touche à des données de santé.',
            'Un employeur qui travaille des deux côtés du Rhin produit ses documents en français et en allemand depuis la même fiche.',
          ],
        },
      ],
    },
    {
      title: 'Choisir une agence de développement à Strasbourg',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Avant de signer avec un prestataire strasbourgeois, nous ou un autre, posez trois questions. Qui écrit le code, et qui le relit ? À qui appartient le dépôt ? Que se passe-t-il le jour où vous arrêtez ?',
            'Chez nous, les fondateurs cadrent chaque demande et relisent chaque livraison. L’IA accélère la production, elle ne livre jamais seule. Le dépôt est à votre nom dès le départ, et arrêter ne coûte rien de plus que le mois commencé.',
            'Le plus souvent, nous travaillons en abonnement : vous déposez vos demandes dans une file que vous ordonnez, et nous les traitons une à une. Pour un périmètre fermé avec une échéance ferme, un [projet au forfait](/conseil) convient mieux. Et pour un outil hérité d’un prestataire parti, un [audit](/audit) dit ce qui se reprend et ce qui se refait.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un développeur logiciel sur mesure à Strasbourg ?',
      answer:
        'La Française du Logiciel propose un abonnement à 2 000 € HT par mois, avec des demandes illimitées traitées une à une et sans engagement. Pour un périmètre fermé, un projet au forfait commence à 5 000 € HT, avec un prix ferme fixé après cadrage, et un audit de l’existant commence à 500 € HT.',
    },
    {
      question: 'Pouvez-vous venir dans nos locaux à Strasbourg ?',
      answer:
        'Oui. Notre siège est à Strasbourg : le cadrage, la restitution d’un audit ou la passation d’un outil peuvent se faire chez vous, dans l’Eurométropole. Le premier appel, d’une heure par téléphone ou en visio, est gratuit.',
    },
    {
      question: 'Notre logiciel peut-il fonctionner en français et en allemand ?',
      answer:
        'Oui, un outil sur mesure peut gérer ses écrans et ses documents dans les deux langues. Les libellés allemands relèvent de votre vocabulaire métier : vous ou votre traducteur les validez avant la mise en service.',
    },
    {
      question: 'Où sont hébergées les données, y compris les données de santé ?',
      answer:
        'Nos projets sont hébergés en Europe par défaut, chez un hébergeur facturé à votre nom. Si l’outil traite des données de santé, nous retenons un hébergeur certifié HDS, comme la loi l’impose.',
    },
    {
      question: 'Que se passe-t-il si nous arrêtons l’abonnement ?',
      answer:
        'Vous arrêtez quand vous voulez : le mois commencé est dû, sans frais de sortie. Le code, la documentation et le dépôt sont déjà à votre nom, et nous faisons une passation complète à la personne qui reprend l’outil.',
    },
  ],
}
