import type { Sector } from '@/lib/sectors'

export const avocatsNotaires: Sector = {
  slug: 'avocats-notaires',
  locale: 'fr',
  name: 'Professions juridiques',
  forSector: 'pour les avocats et les notaires',
  metaTitle: 'Logiciel sur mesure pour avocats et notaires',
  title: 'Logiciel sur mesure pour avocats et notaires.',
  description:
    'Suivi des dossiers, échéances, pièces et courriers : des outils au service du secret professionnel, hébergés en Europe, réversibles par conception.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un cabinet vit de dossiers, d’échéances et de pièces, et le secret professionnel interdit de les confier n’importe où. Beaucoup d’outils du marché sont américains, mutualisés, et pensés pour un cabinet type qui n’est pas le vôtre.',
            'Nous construisons des outils de suivi qui épousent votre pratique : vos types d’affaires, vos modèles d’actes et de courriers, vos échéances calculées par l’outil plutôt que gardées en tête. L’hébergement est en Europe par défaut, et la [réversibilité](/souverainete) est un critère de conception, pas une clause à négocier.',
            '[Sur mesure](/conseil) pour l’outil qui manque, [audit](/audit) pour celui qui existe déjà : dans les deux cas, vous repartez avec le code, la documentation et le contrôle des comptes.',
          ],
        },
      ],
    },
    {
      title: 'Ce que nous ne promettons pas',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Nous ne sommes ni éditeurs de logiciels réglementés, ni spécialistes de la conformité : si votre besoin touche aux télé-procédures encadrées de la profession, nous le disons d’emblée et nous cadrons le périmètre en conséquence, avec les bons interlocuteurs.',
          ],
        },
      ],
    },
  ],
}
