import { monthlyRatesFr } from '@/lib/offer'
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
            'Une agence web propose souvent un projet sur devis, avec un périmètre et une date de livraison. Avec [l’abonnement](/), vous fixez les priorités au fil du mois. Nous avançons sur une ou deux demandes à la fois selon la formule.',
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
            'Vous parlez directement aux développeurs qui écrivent le code. Un second développeur relit chaque livraison et nous faisons le point ensemble chaque semaine.',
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
            'Pour définir une identité de marque, écrire les textes ou préparer une campagne, une agence réunit la direction artistique, la rédaction et le référencement.',
            'Nous travaillons aussi avec des agences. Elles nous confient leurs maquettes, puis classent les demandes de développement de leurs différents sites clients dans un même tableau.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Une agence web coûte-t-elle moins cher qu’un abonnement ?',
      answer:
        `Pour un projet court et bien délimité, comparez le devis de l’agence au nombre de mois de développement envisagé. ${monthlyRatesFr}`,
    },
    {
      question: 'À qui appartient le code ?',
      answer:
        'Nous vous cédons le code à mesure des paiements. Le dépôt et sa documentation sont à votre nom. Vérifiez aussi les conditions de cession dans le devis de votre agence.',
    },
    {
      question: 'Pouvez-vous reprendre un logiciel développé par une agence ?',
      answer:
        'Oui. Nous examinons le dépôt avec vous et identifions les premières modifications à réaliser dans le cadre de l’abonnement.',
    },
    {
      question: 'Et si j’ai besoin d’un prix ferme ?',
      answer:
        'Le montant mensuel est fixe pour chaque formule. Si vous avez besoin d’un prix total et d’une date de livraison garantis avant de commencer, privilégiez une agence qui les inscrit dans son devis.',
    },
    {
      question: 'Comment arrêter l’abonnement ?',
      answer:
        'Quand vous voulez, sans préavis ni frais. L’abonnement est mensuel. Le mois commencé reste dû, et tout ce qui a été livré reste chez vous.',
    },
  ],
}
