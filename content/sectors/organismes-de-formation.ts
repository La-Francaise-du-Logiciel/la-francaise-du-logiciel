import type { Sector } from '@/lib/sectors'

export const organismesDeFormation: Sector = {
  slug: 'organismes-de-formation',
  locale: 'fr',
  name: 'Organismes de formation',
  forSector: 'pour les organismes de formation',
  metaTitle: 'Logiciel sur mesure pour les organismes de formation',
  title: 'Logiciel sur mesure pour les organismes de formation.',
  description:
    'Sessions, émargements, conventions, indicateurs Qualiopi : un outil qui produit la paperasse à votre place au lieu de vous regarder la produire.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un organisme de formation produit deux choses : des formations, et des documents. Conventions, convocations, feuilles d’émargement, attestations, indicateurs à tenir pour l’audit Qualiopi : la deuxième moitié dévore souvent le temps de la première.',
            'Nous construisons l’outil qui génère ces documents depuis une seule saisie : la session créée une fois produit ses convocations, ses émargements, ses attestations et ses lignes d’indicateurs. Vos formateurs remplissent moins de papier, et l’audit se prépare en consultant vos données, pas en les reconstituant.',
            '[Développement sur mesure](/conseil) ou [reprise d’un outil existant](/audit) : dans les deux cas, le code et la documentation vous sont livrés, et vos données restent exportables. Votre certification repose sur vos preuves ; elles doivent vous appartenir.',
          ],
        },
      ],
    },
    {
      title: 'Des règles qui changent, un outil qui suit',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Les référentiels évoluent, les financeurs changent de formulaires, et un logiciel figé prend du retard à chaque version. Un outil sur mesure évolue à votre rythme, par itérations courtes : c’est exactement [notre méthode](/methode).',
          ],
        },
      ],
    },
  ],
}
