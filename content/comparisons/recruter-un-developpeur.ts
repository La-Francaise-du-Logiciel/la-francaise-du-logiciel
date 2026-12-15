import { monthlyRatesFr } from '@/lib/offer'
import type { Comparison } from '@/lib/comparisons'

export const recruterUnDeveloppeur: Comparison = {
  slug: 'recruter-un-developpeur',
  locale: 'fr',
  name: 'Recrutement',
  metaTitle: 'Recruter un développeur ou prendre un abonnement',
  title: 'Recruter un développeur ou prendre un abonnement.',
  description:
    'Recruter un développeur ou s’abonner à une équipe de développement : délai, coût, risque et encadrement comparés, et les signes qu’il est temps d’embaucher.',
  published: '2026-12-11',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Embaucher un développeur est la bonne décision pour beaucoup d’entreprises. Ce n’est pas toujours la première à prendre. [L’abonnement](/) fait avancer vos outils maintenant, et vous laisse recruter plus tard en sachant ce dont vous avez besoin.',
          ],
        },
      ],
    },
    {
      title: 'Le temps avant la première ligne de code',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un recrutement demande une fiche de poste, des entretiens, souvent un préavis chez l’employeur actuel, puis quelques semaines de prise en main. Pendant ce temps, vos demandes s’accumulent.',
            'L’abonnement commence après un appel. Vous déposez vos demandes dans la file et la première démarre. Vous n’avez ni poste à équiper ni période d’essai à surveiller.',
          ],
        },
      ],
    },
    {
      title: 'Un salarié seul',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le premier développeur d’une PME travaille sans pair. Personne ne relit son code ni ne discute ses choix, et personne ne prend le relais pendant ses congés. S’il part, il faut recruter de nouveau et espérer qu’il a documenté ce qu’il a construit.',
            'Un seul poste couvre rarement tout ce qu’un outil demande : l’interface, la base de données, les intégrations, l’automatisation, la mise en production. L’abonnement comprend ces compétences, et chaque livraison est relue par un second développeur avant d’arriver chez vous.',
          ],
        },
      ],
    },
    {
      title: 'Un coût que vous ajustez',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un salaire est une charge fixe, à laquelle s’ajoutent les cotisations, le matériel et le temps d’encadrement. L’abonnement est un montant mensuel connu, sans engagement. Si votre charge baisse, vous arrêtez. Si elle monte, Intensif permet de traiter deux demandes en parallèle.',
          ],
        },
      ],
    },
    {
      title: 'Quand il faut recruter',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Si le logiciel est votre produit, celui que vous vendez, vous avez besoin d’une équipe à vous, présente tous les jours et attachée à l’entreprise sur la durée. Recrutez.',
            'Recrutez aussi quand la charge est stable depuis longtemps et justifie un plein temps. L’abonnement prépare ce moment : le code est déjà dans un dépôt à votre nom, documenté, et nous organisons la passation avec la personne qui arrive. Vous pouvez ensuite garder l’abonnement en renfort.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Un abonnement coûte-t-il moins cher qu’un salarié ?',
      answer:
        `${monthlyRatesFr} Comparez ces montants au coût complet d’un poste, en tenant compte des cotisations, du matériel, du recrutement et de l’encadrement.`,
    },
    {
      question: 'Peut-on commencer par l’abonnement et recruter ensuite ?',
      answer:
        'Oui, et c’est un bon ordre. Après quelques mois, vous savez quel profil chercher. Le dépôt et la documentation sont à votre nom, et nous formons la personne qui prend la suite.',
    },
    {
      question: 'Nous avons déjà un développeur. L’abonnement a-t-il un intérêt ?',
      answer:
        'Oui, en renfort. Il garde la main sur les priorités et travaille dans le même dépôt. Nous prenons les sujets qu’il n’a pas le temps de traiter, et il relit nos livraisons s’il le souhaite.',
    },
    {
      question: 'Qui décide des priorités ?',
      answer:
        'Vous. Vous ordonnez la file et nous traitons la demande du haut. Avant de commencer, nous fixons avec vous son périmètre et ses étapes.',
    },
    {
      question: 'Sommes-nous engagés sur une durée ?',
      answer:
        'Non. L’abonnement est mensuel, sans préavis ni frais de sortie. Le mois commencé reste dû.',
    },
  ],
}
