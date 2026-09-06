import type { Location } from '@/lib/locations'

export const strasbourg: Location = {
  slug: 'strasbourg',
  locale: 'fr',
  name: 'Strasbourg',
  inPlace: 'à Strasbourg',
  metaTitle: 'Développement de logiciel sur mesure à Strasbourg',
  title: 'Développement de logiciel sur mesure à Strasbourg.',
  description:
    'Logiciels métier et applications web construits à Strasbourg, où nous avons notre siège. Rencontres sur place, code et documentation livrés, passation comprise.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel est immatriculée à Strasbourg, et l’un de ses deux fondateurs y vit. Nous travaillons à distance, sans bureaux à faire visiter, mais un premier échange à Strasbourg n’a pas besoin d’écran : nous venons chez vous, au cabinet, à l’atelier ou à l’entrepôt.',
            'Cette proximité change concrètement les choses. Nous pouvons passer une matinée dans vos locaux pour comprendre comment le travail se fait réellement, avant d’écrire la moindre ligne. C’est le premier temps de [notre méthode](/methode), et il est plus honnête en personne qu’en partage d’écran.',
            'Nous construisons des [logiciels métier sur mesure](/conseil) et nous [auditons l’existant](/audit) : l’outil hérité d’un prestataire parti, le tableur devenu ingérable, l’application que personne n’ose toucher. À la fin, le code et la documentation vous sont livrés, et le premier rendez-vous ne vous engage à rien.',
          ],
        },
      ],
    },
    {
      title: 'Travailler avec quelqu’un de la ville',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un logiciel se construit en posant des questions. Quand celui qui les pose habite la même ville, les allers-retours raccourcissent : une démonstration peut se faire dans vos locaux, et une passation autour de la même table que la personne qui reprend l’outil.',
          ],
        },
      ],
    },
  ],
}
