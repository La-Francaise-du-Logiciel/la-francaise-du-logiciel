import type { Sector } from '@/lib/sectors'

export const industrie: Sector = {
  slug: 'industrie',
  locale: 'fr',
  name: 'Industrie',
  forSector: 'pour l’industrie',
  metaTitle: 'Logiciel sur mesure pour l’industrie',
  title: 'Logiciel sur mesure pour l’industrie.',
  description:
    'Suivi de production, qualité, traçabilité : des outils construits autour de votre atelier, qui parlent à l’ERP en place au lieu de prétendre le remplacer.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Entre l’ERP qui tient la comptabilité et les machines qui produisent, il y a souvent un vide comblé à la main : ordres de fabrication imprimés, relevés recopiés le soir, qualité tracée dans un classeur. C’est ce vide que nous équipons.',
            'Un suivi d’atelier que les opérateurs renseignent en deux gestes, une traçabilité qui se construit pendant la production au lieu d’être reconstituée après, des tableaux de bord qui lisent les données là où elles sont déjà. Nous ne remplaçons pas votre ERP : nous construisons [l’outil métier](/conseil) qui s’y connecte et fait ce qu’il ne sait pas faire.',
            'Beaucoup d’usines vivent aussi avec un logiciel écrit il y a quinze ans par quelqu’un qui est parti. Notre [audit](/audit) établit ce qu’il fait vraiment, ce qui menace de casser, et si la reprise coûte moins cher que la refonte.',
          ],
        },
      ],
    },
    {
      title: 'Conçu avec l’atelier, pas seulement avec le bureau',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Nous passons du temps au poste de travail avant d’écrire quoi que ce soit : un outil que les opérateurs contournent est un échec, même s’il est techniquement irréprochable. C’est le premier temps de [notre méthode](/methode).',
          ],
        },
      ],
    },
  ],
}
