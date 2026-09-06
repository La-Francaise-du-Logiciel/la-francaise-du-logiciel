import type { Location } from '@/lib/locations'

export const paris: Location = {
  slug: 'paris',
  locale: 'fr',
  name: 'Paris',
  inPlace: 'à Paris',
  metaTitle: 'Développement de logiciel sur mesure à Paris',
  title: 'Développement de logiciel sur mesure à Paris.',
  description:
    'Logiciels métier et applications web sur mesure pour les entreprises parisiennes. Un fondateur en région parisienne, une infrastructure opérée à Paris.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'L’un des deux fondateurs de La Française du Logiciel vit en région parisienne. Un cadrage dans vos locaux, une restitution d’audit, un point d’étape autour d’une vraie table : à Paris, cela s’organise en quelques jours, pas en quelques semaines. Et une partie de notre infrastructure tourne déjà ici : Tensel, notre plateforme d’hébergement d’applications, opère ses serveurs à Paris.',
            'Le reste du projet avance à distance : une version utilisable toutes les deux semaines, que vos équipes testent sans attendre la fin du chantier. Vous voyez le logiciel progresser à chaque itération, sans que personne n’ait à être sur place.',
            'Nous construisons des [applications web et logiciels métier sur mesure](/conseil) et nous [auditons les applications existantes](/audit) avant une reprise ou une refonte. À la fin, le code, la documentation et les comptes techniques sont à vous : la [réversibilité](/souverainete) n’est pas une option payante.',
          ],
        },
      ],
    },
    {
      title: 'Une structure légère, à dessein',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Nous travaillons entièrement à distance, sans bureaux. Pas de loyer à répercuter, donc : vous payez du développement, pas de l’immobilier, et chaque proposition écrite détaille ce que vous payez exactement.',
          ],
        },
      ],
    },
  ],
}
