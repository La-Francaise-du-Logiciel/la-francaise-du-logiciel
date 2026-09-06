import type { Sector } from '@/lib/sectors'

export const expertsComptables: Sector = {
  slug: 'experts-comptables',
  locale: 'fr',
  name: 'Experts-comptables',
  forSector: 'pour les cabinets d’expertise comptable',
  metaTitle: 'Logiciel sur mesure pour les cabinets d’expertise comptable',
  title: 'Logiciel sur mesure pour les cabinets d’expertise comptable.',
  description:
    'Collecte des pièces, relances clients, suivi des dossiers : des outils construits autour de votre logiciel de production, pas à sa place.',
  published: '2026-09-06',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Nous ne réécrirons pas votre outil de production comptable, et personne ne devrait vous le proposer. Ce que nous construisons, c’est tout ce qui l’entoure : la collecte des pièces qui arrivent par e-mail, en photo ou jamais ; les relances qui occupent vos collaborateurs ; le suivi d’avancement des dossiers que chacun tient dans sa tête.',
            'Un portail où vos clients déposent leurs pièces et voient ce qui manque, des relances qui partent seules, un tableau de bord du cabinet qui dit où en est chaque dossier sans faire le tour des bureaux. Des [automatisations](/conseil) qui vous rendent des heures chaque semaine, sans toucher à vos outils de production.',
            'Et si le cabinet a déjà fait développer un outil interne, notre [audit](/audit) établit s’il peut être repris et modernisé ou s’il faut repartir, coûts comparés.',
          ],
        },
      ],
    },
    {
      title: 'La confidentialité comme prérequis',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Les données de vos clients restent en Europe, chez des hébergeurs soumis au droit européen, et le contrôle des comptes techniques vous revient sur demande. C’est notre position sur la [souveraineté numérique](/souverainete), et elle s’applique à chaque projet.',
          ],
        },
      ],
    },
  ],
}
