import type { Sector } from '@/lib/sectors'

export const expertsComptables: Sector = {
  slug: 'experts-comptables',
  locale: 'fr',
  name: 'Experts-comptables',
  forSector: 'pour les cabinets d’expertise comptable',
  metaTitle: 'Logiciel sur mesure pour cabinets d’expertise comptable',
  title: 'Logiciel sur mesure pour cabinets d’expertise comptable.',
  description:
    'Logiciel sur mesure pour cabinet d’expertise comptable : collecte des pièces, relances, lettres de mission, facturation électronique, autour de la production.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Pour les cabinets d’expertise comptable, La Française du Logiciel développe depuis Strasbourg les outils qui entourent le logiciel de production : collecte des pièces, relances clients, lettres de mission, suivi des dossiers et portail client.',
            'Cegid, ACD, Sage, Pennylane ou Inqom tiennent la comptabilité, et nous ne les réécrivons pas. Le temps se perd ailleurs : dans la boîte mail du collaborateur, dans le tableur des échéances, dans le troisième appel au client pour obtenir ses relevés.',
          ],
        },
      ],
    },
    {
      title: 'Collecte des pièces et relances clients',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le client dépose ses factures et ses relevés sur un portail qui lui dit ce qui manque, mois par mois. Les relances partent seules, au rythme fixé pour chaque dossier, et remontent au collaborateur quand elles restent sans réponse. Les pièces reçues partent vers votre logiciel de production par l’import ou l’API qu’il propose.',
            'Ces [automatisations](/conseil) sont modestes prises une à une. Ensemble, elles rendent au cabinet les heures que la saison fiscale lui prend.',
          ],
        },
      ],
    },
    {
      title: 'Lettres de mission, échéances fiscales, FEC',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La lettre de mission se génère depuis la fiche client, avec ses missions et ses honoraires, et la version signée reste rattachée au dossier. L’échéancier fiscal de chaque client, déclarations de TVA, acomptes, liasse, alimente un tableau de bord du cabinet qui montre les dossiers en retard sans faire le tour des bureaux.',
            'Le FEC exporté par la production peut passer des contrôles automatiques avant de quitter le cabinet : équilibre des écritures, continuité de la numérotation, comptes inattendus. Le suivi des liasses dit lesquelles sont prêtes, déposées ou bloquées.',
          ],
        },
      ],
    },
    {
      title: 'Facturation électronique : savoir quels clients sont prêts',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques, et les grandes entreprises et les ETI les émettent. Les PME et les micro-entreprises devront émettre les leurs au 1er septembre 2027, via une plateforme agréée. Vos clients vous posent la question avant de la poser à qui que ce soit.',
            'Nous construisons l’état des lieux qui y répond, client par client : comment il facture aujourd’hui, s’il a choisi sa plateforme agréée, ce qui lui reste à faire. Le cabinet voit d’un coup d’œil qui est prêt et qui ne l’est pas.',
            'Votre production n’est pas le point dur. Ce sont les outils maison de vos clients, devis sous tableur et factures sorties d’un traitement de texte, qui doivent se raccorder à une plateforme agréée. Nous écrivons ce raccordement. Le cabinet garde le conseil et la relation.',
          ],
        },
      ],
    },
    {
      title: 'Données clients et outils déjà en place',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Les données de vos clients restent en Europe, chez des hébergeurs soumis au droit européen, sur des comptes au nom du cabinet. Si un associé a bâti un classeur à macros dont tout le monde dépend, l’[audit](/audit) dit ce qu’il fait, ce qui menace de casser et ce que coûterait sa reprise dans un outil maintenu.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel sur mesure pour un cabinet comptable ?',
      answer:
        'L’abonnement est à 2 000 € HT par mois : le cabinet range ses demandes dans une file, nous les traitons une à une, et il s’arrête quand il veut. Pour un périmètre fermé, le projet au forfait part de 5 000 € HT, prix ferme après cadrage ; l’audit d’un outil existant part de 500 € HT.',
    },
    {
      question: 'Pouvez-vous connecter vos outils à Cegid, ACD, Sage, Pennylane ou Inqom ?',
      answer:
        'Oui quand le logiciel expose une API ou un export : nous lisons et écrivons par ce qu’il propose. Le FEC, que les logiciels de production savent exporter, sert souvent de format commun.',
    },
    {
      question: 'Le cabinet peut-il préparer ses clients à la facturation électronique avec vous ?',
      answer:
        'Oui. Nous construisons le tableau qui dit quels clients sont prêts à émettre au format électronique, et le raccordement à une plateforme agréée pour ceux qui facturent depuis un outil maison. Les PME et micro-entreprises doivent émettre au 1er septembre 2027.',
    },
    {
      question: 'Où sont stockées les pièces que déposent nos clients ?',
      answer:
        'En Europe par défaut, chez un hébergeur soumis au droit européen, sur des comptes ouverts au nom du cabinet. L’hébergeur vous facture à votre nom, et le code du portail, dans un dépôt au nom du cabinet, vous appartient.',
    },
    {
      question: 'Peut-on commencer par un seul sujet, comme les relances ?',
      answer:
        'Oui, c’est même la bonne façon de faire. Dans l’abonnement, la première demande peut être les relances seules ; la suivante viendra quand celle-ci tournera, dans l’ordre que le cabinet choisit.',
    },
  ],
}
