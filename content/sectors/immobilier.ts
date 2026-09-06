import type { Sector } from '@/lib/sectors'

export const immobilier: Sector = {
  slug: 'immobilier',
  locale: 'fr',
  name: 'Immobilier',
  forSector: 'pour l’immobilier et l’administration de biens',
  metaTitle: 'Logiciel sur mesure pour l’immobilier et l’administration de biens',
  title: 'Logiciel sur mesure pour l’immobilier et l’administration de biens.',
  description:
    'Gestion locative, syndic, états des lieux, suivi des travaux : des outils qui suivent votre parc plutôt que le parc moyen du marché.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Entre le logiciel qui tient la comptabilité des mandats et la réalité du terrain, il reste beaucoup de papier : états des lieux, demandes d’intervention, relances, propriétaires qui appellent pour savoir où en est leur bien.',
            'Nous construisons les outils qui comblent cet écart : un état des lieux sur tablette qui produit le document signé, un portail où locataires et propriétaires suivent leurs demandes, un suivi des travaux qui relie le devis, l’intervention et la facture. Le tout [construit sur mesure](/conseil) autour de votre organisation, pas d’une agence type.',
            'Un logiciel de gestion vieillissant, un prestataire difficile à joindre ? Notre [audit](/audit) vous dit ce que vaut l’existant et ce que coûtent la reprise ou la refonte, avant d’engager quoi que ce soit.',
          ],
        },
      ],
    },
    {
      title: 'Vos données, votre parc',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Baux, diagnostics, historiques d’interventions : ces données valent une partie du fonds de commerce. Elles restent chez vous, exportables et documentées, avec le contrôle des comptes techniques transférable sur demande.',
          ],
        },
      ],
    },
  ],
}
