import type { Sector } from '@/lib/sectors'

export const avocatsNotaires: Sector = {
  slug: 'avocats-notaires',
  locale: 'fr',
  name: 'Avocats et notaires',
  forSector: 'pour les avocats et les notaires',
  metaTitle: 'Logiciel sur mesure pour avocats et notaires',
  title: 'Logiciel sur mesure pour avocats et notaires.',
  description:
    'Logiciel sur mesure pour avocats et notaires : délais, honoraires, suivi des ventes et successions, autour de votre logiciel de cabinet. Hébergé en Europe.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel, studio de développement installé à Strasbourg, construit pour les cabinets d’avocats et les offices notariaux les outils sur mesure qui entourent leur logiciel de cabinet : suivi des dossiers, délais, pièces et échanges avec les clients.',
            'Secib, Kleos, Septeo, Genapi ou Fichorga font leur métier, et nous ne proposons pas de les remplacer. Ce qu’ils ne couvrent pas finit dans un agenda partagé, un tableur de délais ou une base montée il y a dix ans par un collaborateur. C’est cette part que nous [développons sur mesure](/conseil), en lisant les données du logiciel en place quand il les expose.',
          ],
        },
      ],
    },
    {
      title: 'Cabinets d’avocats : délais, temps passé, honoraires',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un délai de procédure manqué coûte plus cher que n’importe quel logiciel. L’outil calcule les échéances à partir des dates du dossier, les rappelle à l’avocat et à son collaborateur, et signale celles qui n’ont personne en face.',
            'Le temps passé se saisit au fil de la journée, se rapproche de la convention d’honoraires du dossier et prépare la facture. À l’ouverture d’un dossier, la recherche de conflits d’intérêts porte sur les clients, les parties adverses et leurs dirigeants. Les vérifications LCB-FT gardent leur trace : pièces d’identité, analyse du risque, décision de l’avocat.',
            'Le RPVA et e-Barreau restent les canaux de la profession. Nous ne construisons pas de télé-procédure réglementée. L’outil prépare les pièces, note ce qui a été transmis et quand, et le dossier reste à jour sans ressaisie.',
          ],
        },
      ],
    },
    {
      title: 'Offices notariaux : ventes, successions, pièces',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un dossier de vente attend toujours une pièce. Diagnostics, état hypothécaire, purge du droit de préemption, conditions suspensives du compromis : l’outil liste ce qui manque, qui doit le fournir, et relance. Une succession suit la même logique avec les héritiers, les actes de notoriété et le délai de la déclaration.',
            'Les clients et les agences immobilières appellent pour savoir où en est le dossier. Une page de suivi, ouverte à chacun pour ce qui le concerne, répond à leur place et libère le standard.',
            'L’acte authentique électronique, Télé@ctes, Real et les services de l’ADSN appartiennent à la profession. Nous n’y touchons pas. Notre travail commence à côté du logiciel de rédaction d’actes, là où l’office organise son suivi.',
          ],
        },
      ],
    },
    {
      title: 'Secret professionnel et hébergement',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Les données sont hébergées en Europe par défaut, sur des comptes ouverts à votre nom. Les droits d’accès suivent les dossiers : un collaborateur voit ce qui le concerne, une agence ne voit que son mandat, et les consultations peuvent être journalisées. C’est notre position sur la [souveraineté](/souverainete), appliquée à une profession qui n’a pas le droit de l’ignorer.',
            'Si le cabinet tient déjà ses délais dans un outil maison dont personne ne connaît plus le fonctionnement, l’[audit](/audit) commence par établir ce qu’il calcule vraiment avant de décider s’il faut le garder.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel sur mesure pour un cabinet d’avocats ou un office notarial ?',
      answer:
        'L’abonnement coûte 2 000 € HT par mois, sans engagement, pour des demandes illimitées traitées une à une. Un outil au périmètre fermé peut aussi se faire au forfait, dès 5 000 € HT avec un prix ferme fixé après cadrage, et l’audit d’un outil existant commence à 500 € HT.',
    },
    {
      question: 'Pouvez-vous connecter l’outil à Secib, Kleos, Septeo ou à notre logiciel de rédaction d’actes ?',
      answer:
        'Oui si le logiciel expose une API ou un export de ses données : l’outil lit alors les dossiers, les parties et les échéances là où ils sont déjà. Sans API ni export, nous le disons au cadrage. Nous n’avons de partenariat avec aucun de ces éditeurs.',
    },
    {
      question: 'Remplacez-vous le RPVA, e-Barreau, Real ou Télé@ctes ?',
      answer:
        'Non. Ce sont les systèmes de la profession et nous ne construisons pas de télé-procédure réglementée. Nos outils travaillent autour d’eux : préparation des pièces, suivi de ce qui a été transmis, tenue du dossier.',
    },
    {
      question: 'Où sont hébergées les données couvertes par le secret professionnel ?',
      answer:
        'En Europe par défaut, chez un hébergeur soumis au droit européen, sur des comptes à votre nom. Les accès se règlent dossier par dossier et peuvent être journalisés.',
    },
    {
      question: 'Combien de temps faut-il pour avoir un premier outil en service ?',
      answer:
        'Dans l’abonnement, les demandes passent une à une : un premier besoin précis, comme le calendrier des délais, arrive avec les premières livraisons, puis l’outil grandit demande après demande. Au forfait, le délai est fixé au cadrage, en même temps que le prix.',
    },
    {
      question: 'Que devient l’outil si le cabinet arrête l’abonnement ?',
      answer:
        'Il reste à vous. Le code et la documentation sont dans un dépôt à votre nom, les droits vous sont cédés à mesure que les livraisons sont payées, et l’arrêt se fait à tout moment, sans frais de sortie, le mois entamé restant dû.',
    },
  ],
}
