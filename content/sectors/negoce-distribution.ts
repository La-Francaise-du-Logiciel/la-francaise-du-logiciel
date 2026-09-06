import type { Sector } from '@/lib/sectors'

export const negoceDistribution: Sector = {
  slug: 'negoce-distribution',
  locale: 'fr',
  name: 'Négoce et distribution',
  forSector: 'pour le négoce et la distribution',
  metaTitle: 'Logiciel sur mesure pour le négoce et la distribution',
  title: 'Logiciel sur mesure pour le négoce et la distribution.',
  description:
    'Portail de commande B2B, tarifs clients, stocks : l’outil qui remplace les commandes par e-mail et les tarifs recopiés dans trois fichiers.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Dans beaucoup de négoces, la commande arrive par e-mail, le tarif du client vit dans un fichier, le stock dans un autre, et quelqu’un ressaisit le tout dans l’outil de gestion. Chaque ressaisie est une erreur en attente.',
            'Nous construisons le [portail B2B](/conseil) où vos clients passent commande à leur tarif, consultent leurs encours et leur historique, et d’où la commande arrive déjà structurée dans votre gestion. Côté interne : préparation, reliquats, relances, sans double saisie.',
            'Et si un outil maison existe déjà, écrit par un prestataire ou un salarié parti depuis, notre [audit](/audit) dit ce qu’il vaut et compare, chiffres à l’appui, la reprise et la refonte.',
          ],
        },
      ],
    },
    {
      title: 'Votre catalogue, vos règles',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Tarifs par client, par volume, par saison ; conditionnements, francos, substitutions : le négoce vit de règles particulières. Un logiciel générique les ignore, ou les facture en développement spécifique. Chez nous, elles sont le point de départ.',
          ],
        },
      ],
    },
  ],
}
