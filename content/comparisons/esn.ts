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
            'Notre file ne fait pas cette distinction. Un bug, une évolution ou un nouvel écran sont des demandes, traitées dans l’ordre que vous fixez. Vous écrivez ou vous appelez les ingénieurs directement, sept jours sur sept.',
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
        'La TMA maintient une application dans un cadre contractuel : niveaux de service, unités d’œuvre, comités. L’abonnement fait avancer une file de demandes, corrections et évolutions confondues, pour 2 000 € HT par mois et sans durée minimale.',
    },
    {
      question: 'Garantissez-vous un délai d’intervention ?',
      answer:
        'Nous répondons sept jours sur sept et vous nous joignez directement. Un délai d’intervention garanti par contrat n’est pas compris dans l’abonnement. Si votre activité l’exige, dites-le au premier appel.',
    },
    {
      question: 'Pouvez-vous reprendre une application maintenue par une ESN ?',
      answer:
        'Oui, sans réécriture imposée. Nous commençons par lire le dépôt. Si son état est incertain, un audit, dès 500 € HT, chiffre ce que coûterait la reprise et ce que coûterait une réécriture.',
    },
    {
      question: 'Peut-on faire avancer plusieurs sujets en parallèle ?',
      answer:
        'Oui. Un créneau traite une demande à la fois. Un second créneau, au même prix, fait avancer un deuxième sujet en même temps, et vous le retirez quand il ne sert plus.',
    },
    {
      question: 'Travaillez-vous dans nos locaux ?',
      answer:
        'Nous travaillons à distance et nous nous déplaçons pour un cadrage ou un point d’étape quand c’est utile. Si vous cherchez une présence quotidienne sur site, la régie est le bon format.',
    },
  ],
}
