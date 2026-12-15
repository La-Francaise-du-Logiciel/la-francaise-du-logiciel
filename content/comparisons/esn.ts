import { monthlyRatesFr } from '@/lib/offer'
import type { Comparison } from '@/lib/comparisons'

export const esn: Comparison = {
  slug: 'esn',
  locale: 'fr',
  name: 'ESN en régie',
  metaTitle: 'ESN en régie, TMA ou abonnement de développement',
  title: 'ESN en régie, TMA ou abonnement de développement.',
  description:
    'ESN en régie, contrat de TMA ou abonnement de développement : ce que vous payez, qui pilote, comment vous sortez, et les cas où une ESN reste la bonne réponse.',
  published: '2026-12-11',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une ESN met à votre disposition des développeurs facturés à la journée, ou maintient votre application dans le cadre d’une TMA. [L’abonnement](/) vend autre chose : des demandes livrées, à prix fixe par mois, sans durée minimale.',
          ],
        },
      ],
    },
    {
      title: 'Du temps ou un résultat',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'En régie, vous achetez du temps. Le consultant est placé chez vous. C’est à vous de lui dire quoi faire, de suivre son travail et d’en juger la qualité. Sans responsable technique pour cela, le temps acheté se perd facilement.',
            'En abonnement, vous décrivez un besoin dans vos mots et vous récupérez une fonction qui marche. Le cadrage, les choix techniques et la relecture sont notre travail. Avant chaque demande, nous fixons avec vous son périmètre et ses étapes, comme le décrit [notre méthode](/methode).',
          ],
        },
      ],
    },
    {
      title: 'La TMA et ses tickets',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un contrat de TMA distingue en général la correction de l’évolution, compte des unités d’œuvre et prévoit un comité pour arbitrer. Ce cadre a un sens sur un grand système d’information. Sur l’outil d’une PME, il prend plus de temps que les corrections elles-mêmes.',
            'Vous classez les corrections et les évolutions dans le même tableau. Nous corrigeons en priorité les bugs issus de notre travail et signalés dans les 30 jours suivant la livraison.',
          ],
        },
      ],
    },
    {
      title: 'L’engagement et la sortie',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une ESN s’engage sur plusieurs mois, souvent avec un préavis et une phase de réversibilité facturée. L’abonnement est mensuel. Vous arrêtez sans préavis, et il n’y a rien à vous restituer : le code, la documentation et les accès sont à votre nom depuis la première livraison.',
          ],
        },
      ],
    },
    {
      title: 'Quand une ESN est le bon choix',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Si vous avez besoin de plusieurs personnes à temps plein dans vos locaux, pilotées par votre DSI, c’est le métier d’une ESN et ce n’est pas le nôtre. Même chose pour une astreinte contractuelle avec délai d’intervention garanti, ou pour un marché qui impose des certifications précises.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Quelle différence entre l’abonnement et une TMA ?',
      answer:
        `Une TMA peut prévoir des niveaux de service et des délais d’intervention. Avec notre abonnement, vous classez les corrections et les évolutions dans une même file. ${monthlyRatesFr}`,
    },
    {
      question: 'Garantissez-vous un délai d’intervention ?',
      answer:
        'Non. Les urgences, les astreintes et les délais d’intervention garantis sont exclus des deux formules.',
    },
    {
      question: 'Pouvez-vous reprendre une application maintenue par une ESN ?',
      answer:
        'Oui. Nous commençons par lire le dépôt et évaluons avec vous ce qui doit être stabilisé avant les prochaines évolutions.',
    },
    {
      question: 'Peut-on faire avancer plusieurs sujets en parallèle ?',
      answer:
        'Oui. Avec Intensif, deux demandes avancent en parallèle. Avec Essentiel, nous traitons une demande à la fois.',
    },
    {
      question: 'Travaillez-vous dans nos locaux ?',
      answer:
        'Nous travaillons à distance et nous nous déplaçons pour un cadrage ou un point d’étape quand c’est utile. Si vous cherchez une présence quotidienne sur site, la régie est le bon format.',
    },
  ],
}
