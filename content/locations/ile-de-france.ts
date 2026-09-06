import type { Location } from '@/lib/locations'

export const ileDeFrance: Location = {
  slug: 'ile-de-france',
  locale: 'fr',
  name: 'Île-de-France',
  inPlace: 'en Île-de-France',
  metaTitle: 'Développement de logiciel sur mesure en Île-de-France',
  title: 'Développement de logiciel sur mesure en Île-de-France.',
  description:
    'Développement de logiciel sur mesure pour les PME d’Île-de-France : outils métier, portails clients, audits d’existant. À distance par défaut, sur place quand il le faut.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Beaucoup d’entreprises d’Île-de-France partagent le même point de départ : un processus qui tient sur des tableurs partagés, des doubles saisies entre deux outils qui ne se parlent pas, et personne pour construire l’outil qui manque. C’est très exactement notre métier.',
            'Nous travaillons à distance par défaut, et le projet avance par itérations de deux semaines, chacune conclue par une version que vos équipes essaient réellement. Mais l’un des deux fondateurs est basé en Île-de-France : quand une journée sur place vaut le déplacement, pour un cadrage, une restitution ou une passation, elle se cale en quelques jours.',
            'Logiciel métier, portail client, back-office, [automatisation des tâches répétitives](/conseil) : nous construisons l’outil, puis nous vous le remettons, code et documentation compris. Un existant à évaluer avant de décider ? Notre [audit](/audit) chiffre la reprise et la refonte côte à côte.',
          ],
        },
      ],
    },
    {
      title: 'Vos données restent en Europe',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Nos projets sont hébergés par défaut en Europe, souvent en France, et ce site tourne chez Scaleway, à Paris. Si la [souveraineté numérique](/souverainete) fait partie de vos critères de sélection, elle fait déjà partie des nôtres.',
          ],
        },
      ],
    },
  ],
}
