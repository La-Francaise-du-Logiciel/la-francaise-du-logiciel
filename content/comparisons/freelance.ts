import { monthlyRatesFr } from '@/lib/offer'
import type { Comparison } from '@/lib/comparisons'

export const freelance: Comparison = {
  slug: 'freelance',
  locale: 'fr',
  name: 'Freelance',
  metaTitle: 'Freelance ou abonnement de développement : comment choisir',
  title: 'Freelance ou abonnement de développement : comment choisir.',
  description:
    'Développeur freelance ou abonnement de développement : disponibilité, relecture, continuité et facturation comparées, et les cas où un freelance suffit.',
  published: '2026-12-11',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un bon développeur freelance est une excellente solution. La difficulté est de le trouver, de le garder disponible et de ne pas dépendre de lui seul. [L’abonnement](/) règle ces trois points en mettant une équipe à la place d’une personne.',
          ],
        },
      ],
    },
    {
      title: 'Une personne ou une équipe',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Si votre freelance est le seul à connaître votre logiciel, son absence peut retarder les évolutions. S’il arrête la mission, la reprise par un autre développeur dépendra notamment de la documentation qu’il aura laissée.',
            'Chez nous, votre dépôt n’est pas l’affaire d’une seule personne. Un second développeur relit chaque livraison avant qu’elle vous parvienne, et la documentation est tenue à jour au fil des demandes. Nous nous organisons pour ne pas être absents en même temps.',
          ],
        },
      ],
    },
    {
      title: 'Des jours ou des livraisons',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un freelance facture des jours. Vous payez le temps passé, que la fonction soit terminée ou non, et le budget du mois dépend du nombre de jours consommés.',
            'L’abonnement facture un mois, au même prix chaque mois. Vous ne comptez pas les jours et vous ne validez pas de feuilles de temps. Vous jugez sur ce qui arrive dans votre outil : une demande est terminée quand vous l’avez validée.',
          ],
        },
      ],
    },
    {
      title: 'Quand un freelance suffit',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Pour une mission courte et précise, comme une intégration ponctuelle ou un renfort de quelques semaines dans une équipe déjà en place, un freelance est le bon format. Il suit vos habitudes de travail et répond à votre responsable technique.',
            'Il convient aussi si quelqu’un chez vous peut relire son code. Sans cette relecture, vous n’avez aucun moyen de savoir ce que vaut ce qui est livré. Si vous héritez d’un outil écrit par un freelance qui n’est plus disponible, nous pouvons [l’auditer](/audit) avant de décider quoi en faire.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Un freelance est-il moins cher qu’un abonnement ?',
      answer:
        `Pour quelques jours isolés, un freelance peut coûter moins cher. Pour un besoin régulier, comparez sa facture mensuelle aux deux formules. ${monthlyRatesFr}`,
    },
    {
      question: 'Que se passe-t-il si l’un des deux développeurs s’absente ?',
      answer:
        'Le travail continue avec l’autre développeur. Le code, sa documentation et l’historique des demandes sont partagés par l’équipe, et rien ne repose sur la mémoire d’une seule personne.',
    },
    {
      question: 'Puis-je garder mon freelance et prendre l’abonnement ?',
      answer:
        'Oui. Le dépôt est à votre nom et il peut y travailler aussi. Nous nous accordons avec lui sur qui traite quoi, et nos propres livraisons restent relues par nos ingénieurs.',
    },
    {
      question: 'Avec qui vais-je échanger ?',
      answer:
        'Vos deux interlocuteurs sont Vincent Wendling et Filipe Augusto, les cofondateurs de La Française du Logiciel.',
    },
    {
      question: 'Le code m’appartient-il, comme avec un freelance ?',
      answer:
        'Oui, les droits vous sont cédés au fil des paiements. Le dépôt et la documentation sont à votre nom. Avec un freelance, vérifiez que la cession des droits figure au contrat.',
    },
  ],
}
