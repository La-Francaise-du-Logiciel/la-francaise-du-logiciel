import type { Location } from '@/lib/locations'

export const alsace: Location = {
  slug: 'alsace',
  locale: 'fr',
  name: 'Alsace',
  inPlace: 'en Alsace',
  metaTitle: 'Développement de logiciel sur mesure en Alsace',
  title: 'Développement de logiciel sur mesure en Alsace.',
  description:
    'Développement de logiciel sur mesure pour les entreprises alsaciennes, de Strasbourg à Mulhouse. Déplacements dans toute la région, livraisons toutes les deux semaines.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Notre siège est à Strasbourg, l’un des deux fondateurs vit sur place, et nous nous déplaçons dans toute l’Alsace : Colmar, Mulhouse, Haguenau, Sélestat, et les zones d’activité qui les relient. Le cadrage d’un projet ou la restitution d’un audit se font chez vous ; le reste avance à distance, avec des livraisons toutes les deux semaines qui rythment le projet, où que vous soyez dans la région.',
            'Les entreprises d’ici ressemblent rarement aux startups pour lesquelles la plupart des logiciels du marché sont conçus : ateliers, négoces, PME industrielles, entreprises familiales qui travaillent avec l’Allemagne et la Suisse. Un outil standard leur va comme un costume loué. Nous construisons l’inverse : un [logiciel métier](/conseil) qui suit vos règles de gestion, pas celles d’un éditeur.',
            'Beaucoup d’entreprises de la région vivent aussi avec un existant : un logiciel écrit il y a dix ans, un prestataire qui ne répond plus, une base de données que personne n’ose migrer. Notre [audit](/audit) établit ce qui peut être repris, ce qui doit être refait, et ce que chaque chemin coûte.',
          ],
        },
      ],
    },
    {
      title: 'Un outil que vous possédez',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le code est livré dans un dépôt à votre nom, la documentation avec, et le contrôle des comptes techniques vous est transféré sur demande. C’est [notre conviction](/convictions) autant que notre méthode, et elle vaut pour un artisan de Guebwiller comme pour une PME de Schiltigheim.',
          ],
        },
      ],
    },
  ],
}
