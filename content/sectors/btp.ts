import type { Sector } from '@/lib/sectors'

export const btp: Sector = {
  slug: 'btp',
  locale: 'fr',
  name: 'BTP',
  forSector: 'pour le BTP et les artisans',
  metaTitle: 'Logiciel sur mesure pour le BTP',
  title: 'Logiciel sur mesure pour le BTP.',
  description:
    'Suivi de chantier, devis, situations de travaux : des outils construits pour votre entreprise du bâtiment, pas pour un BTP moyen. Code et documentation livrés.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Sur beaucoup de chantiers, le logiciel s’appelle encore Excel, WhatsApp et un classeur dans la camionnette. Les devis se retapent d’un document à l’autre, les photos de chantier dorment dans un téléphone, et la facturation attend que quelqu’un ait une soirée à y consacrer.',
            'Nous construisons l’outil qui suit votre réalité : vos corps d’état, vos marges, votre façon de chiffrer. Un suivi de chantier que le conducteur de travaux renseigne depuis le terrain, des situations de travaux générées au lieu d’être recalculées, un lien propre entre le devis, les achats et la facture finale.',
            'Les logiciels BTP du marché existent, et certains sont bons. Mais ils vendent le même produit au maçon, au plombier et à la major du BTP : si votre fonctionnement ne rentre pas dans leurs cases, c’est vous qui pliez. Le [sur mesure](/conseil) prend le pli inverse, et notre [audit](/audit) peut d’abord établir si votre outil actuel mérite d’être conservé.',
          ],
        },
      ],
    },
    {
      title: 'Des outils qui vont sur le terrain',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un logiciel de chantier qui ne marche qu’au bureau ne sert à rien. Nous concevons pour le téléphone, la tablette et la connexion qui saute, et vos équipes n’ont pas besoin de trois jours de formation pour s’en servir.',
          ],
        },
      ],
    },
  ],
}
