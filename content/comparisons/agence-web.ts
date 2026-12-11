import type { Comparison } from '@/lib/comparisons'

export const agenceWeb: Comparison = {
  slug: 'agence-web',
  locale: 'fr',
  name: 'Agence web',
  metaTitle: 'Agence web ou abonnement de développement : comment choisir',
  title: 'Agence web ou abonnement de développement : comment choisir.',
  description:
    'Agence web ou abonnement de développement : ce qui change sur le devis, le prix, le rythme et la propriété du code, et les cas où l’agence reste le bon choix.',
  published: '2026-12-11',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une agence web vend un projet : un cahier des charges, un devis, une date de livraison. La Française du Logiciel vend [un abonnement](/) : une file de demandes que vous ordonnez, et une équipe qui les livre une à une. Les deux fonctionnent. Ils ne répondent pas au même besoin.',
          ],
        },
      ],
    },
    {
      title: 'Ce que le devis fige',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un devis d’agence décrit le logiciel tel que vous l’imaginez avant de l’avoir utilisé. Or c’est en l’utilisant que vous découvrez ce qui manque. Chaque écart avec le devis se négocie alors à part, et le projet avance au rythme de ces discussions.',
            'En abonnement, il n’y a pas de périmètre à défendre. Vous ajoutez une demande, vous en remontez une autre en tête de file, vous en supprimez une troisième. Le prix du mois ne bouge pas.',
          ],
        },
      ],
    },
    {
      title: 'Après la mise en ligne',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un logiciel métier vit plus longtemps que le projet qui l’a créé. Une règle de calcul change, un fournisseur modifie son export, l’équipe réclame un écran de plus. Avec une agence, chacun de ces sujets ouvre un nouveau devis ou passe par un contrat de maintenance. Dans l’abonnement, c’est une demande comme les autres.',
            'Vous parlez aux ingénieurs qui écrivent le code, sans chef de projet entre vous et eux, et vous les joignez sept jours sur sept. L’IA accélère la production. Un ingénieur relit chaque livraison avant qu’elle vous parvienne.',
          ],
        },
      ],
    },
    {
      title: 'Quand l’agence est le bon choix',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Pour un site vitrine, une identité de marque ou une campagne, prenez une agence. Son métier mêle direction artistique, rédaction et référencement, et un abonnement de développement ne les remplace pas.',
            'Pour un outil dont le périmètre tient en une page et ne bougera pas, un prix ferme reste le plus simple. Nous le proposons aussi : un [outil métier au forfait](/conseil) couvre un processus de bout en bout, à un prix écrit avant de commencer.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Une agence web coûte-t-elle moins cher qu’un abonnement ?',
      answer:
        'Cela dépend de la durée. Pour un projet court et bien délimité, un devis suffit. Un logiciel qui évolue chaque mois revient moins cher en abonnement, à 2 000 € HT par mois sans engagement, parce que les évolutions ne sont pas facturées une à une.',
    },
    {
      question: 'À qui appartient le code ?',
      answer:
        'À vous, dès la première livraison. Le dépôt est à votre nom, avec sa documentation. Vérifiez ce point dans tout devis d’agence : il arrive que le code reste chez le prestataire, ou qu’il repose sur un socle maison que vous ne pouvez pas emporter.',
    },
    {
      question: 'Pouvez-vous reprendre un logiciel développé par une agence ?',
      answer:
        'Oui. Nous regardons le dépôt lors du premier appel et nous vous disons si nous le reprenons tel quel. Si son état est incertain, un audit, dès 500 € HT, chiffre les deux options : reprendre ou refaire.',
    },
    {
      question: 'Et si j’ai besoin d’un prix ferme ?',
      answer:
        'Prenez l’outil métier au forfait, dès 5 000 € HT. Il couvre un processus de votre entreprise de bout en bout, par exemple du devis à la facture. Le prix est écrit avant de commencer.',
    },
    {
      question: 'Comment arrêter l’abonnement ?',
      answer:
        'Quand vous voulez, sans préavis ni frais. L’abonnement est mensuel. Le mois commencé reste dû, et tout ce qui a été livré reste chez vous.',
    },
  ],
}
