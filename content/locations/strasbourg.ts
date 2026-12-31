import { formatPrice, monthlyRatesFr, OFFER } from '@/lib/offer'
import type { Location } from '@/lib/locations'

export const strasbourg: Location = {
  slug: 'strasbourg',
  locale: 'fr',
  name: 'Strasbourg',
  inPlace: 'à Strasbourg',
  areaType: 'City',
  metaTitle: 'Développement de logiciel sur mesure à Strasbourg',
  title: 'Développement de logiciel sur mesure à Strasbourg.',
  description:
    'Logiciel métier et application web sur mesure à Strasbourg : prix mensuel affiché, rendez-vous dans vos locaux, code livré dans un dépôt à votre nom.',
  published: '2026-09-06',
  updated: '2026-12-31',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel est un studio de développement immatriculé à Strasbourg, qui construit des logiciels métier et des applications web sur mesure pour les entreprises, les cabinets et les associations de Strasbourg et de l’Eurométropole.',
            'Nous nous déplaçons aussi à Schiltigheim, Illkirch-Graffenstaden, Ostwald, Lingolsheim, Bischheim ou Entzheim. Ailleurs dans la région, voyez notre page [logiciel sur mesure en Alsace](/logiciel-sur-mesure/alsace).',
          ],
        },
      ],
    },
    {
      title: 'Les logiciels que nous développons à Strasbourg',
      blocks: [
        {
          kind: 'cards',
          items: [
            {
              title: 'Suivi des clients et des dossiers',
              desc: 'Un CRM limité aux étapes que vous suivez, avec les relances, les pièces jointes et l’historique de chaque dossier.',
            },
            {
              title: 'Devis et facturation',
              desc: 'Un devis calculé avec vos tarifs, repris dans la facture sans ressaisie, puis transmis à votre logiciel comptable quand il le permet.',
            },
            {
              title: 'Planning et interventions',
              desc: 'Qui va où, avec quel matériel, et le compte rendu rempli sur place depuis un téléphone.',
            },
            {
              title: 'Espace client ou adhérent',
              desc: 'Vos clients déposent leurs documents, suivent leur demande et retrouvent leurs factures sans vous appeler.',
            },
            {
              title: 'Reprise d’un fichier Excel ou d’une base Access',
              desc: 'Nous reprenons les données et les règles de calcul dans une application que plusieurs personnes peuvent utiliser en même temps.',
            },
            {
              title: 'Liaison entre vos logiciels',
              desc: 'Une commande saisie une fois arrive dans la comptabilité, le stock et le tableau de bord, si vos logiciels ont une API ou un export.',
            },
          ],
        },
      ],
    },
    {
      title: 'Quand choisir un logiciel sur mesure',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Pour la comptabilité, la paie ou la messagerie, prenez un logiciel du marché. Il coûte moins cher et son éditeur suit la réglementation à votre place.',
            'Le sur-mesure se justifie quand vos règles ne rentrent pas dans ces logiciels, quand vos équipes recopient les mêmes données d’un écran à l’autre, ou quand un tableur est devenu l’outil principal d’un service. Vous pouvez aussi garder le logiciel en place et nous faire développer la partie qui manque.',
          ],
        },
      ],
    },
    {
      title: 'Combien coûte un logiciel sur mesure à Strasbourg',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            `${monthlyRatesFr} Avec Essentiel, trois mois de développement reviennent donc à ${formatPrice(OFFER.essentiel * 3, 'fr')} HT et six mois à ${formatPrice(OFFER.essentiel * 6, 'fr')} HT.`,
            'La durée dépend surtout du nombre d’écrans, des données à reprendre et des logiciels à relier. L’hébergement, les licences et les API se paient en plus, directement à leurs fournisseurs. Si vous avez besoin d’un prix total avant de commencer, nous pouvons travailler au forfait.',
          ],
        },
      ],
    },
    {
      title: 'Se voir à Strasbourg plutôt qu’en visio',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Notre siège est à Strasbourg et une partie de l’équipe y vit. C’est nous qui venons chez vous : au cabinet, à l’atelier, à l’entrepôt du port ou dans les locaux de l’association.',
            'Le premier temps de [notre méthode](/methode) se passe chez vous quand c’est possible. Une matinée à regarder comment le travail se fait vaut mieux qu’un cahier des charges. On voit le classeur posé à côté de l’écran, la colonne du tableur que seule une personne comprend, la ressaisie de fin de journée. La restitution d’un audit et la passation d’un outil se font aussi autour d’une table, avec ceux qui vont s’en servir.',
            'Entre deux rencontres, nous travaillons à distance. Vous pouvez modifier l’ordre des demandes à tout moment.',
          ],
        },
      ],
    },
    {
      title: 'Ce que l’économie strasbourgeoise demande à ses outils',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'L’économie de Strasbourg est d’abord tertiaire : cabinets, sociétés de services, associations, enseignement et recherche. La ville accueille aussi des institutions européennes, un port rhénan et un pôle de santé construit autour des hôpitaux universitaires. Kehl est de l’autre côté du pont, et beaucoup d’employeurs ont des salariés, des clients ou des partenaires en Allemagne.',
          ],
        },
        {
          kind: 'bullets',
          items: [
            'Un cabinet ou une société de services réunit le suivi des dossiers, les relances et la facturation dans un même outil, à la place des tableurs partagés.',
            'Une association ou un organisme qui gravite autour des institutions européennes gère ses adhérents, ses subventions et ses événements, avec des formulaires et des documents en plusieurs langues.',
            'Une entreprise installée sur le port suit ses marchandises, ses bons de livraison et ses échanges de données avec les transporteurs.',
            'Un cabinet médical, un centre de santé ou un laboratoire s’équipe d’un outil de gestion interne, hébergé chez un hébergeur certifié HDS dès qu’il touche à des données de santé.',
            'Un employeur qui travaille des deux côtés du Rhin produit ses documents en français et en allemand depuis la même fiche.',
          ],
        },
      ],
    },
    {
      title: 'Choisir une agence de développement à Strasbourg',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Avant de signer avec un prestataire strasbourgeois, nous ou un autre, posez trois questions. Qui écrit le code, et qui le relit ? À qui appartient le dépôt ? Que se passe-t-il le jour où vous arrêtez ?',
            'Sur un devis, vérifiez que la reprise de vos données, les tests, la documentation et la correction des bugs après livraison sont écrits noir sur blanc. Demandez aussi ce qui sera facturé en plus.',
            'Chez nous, un développeur cadre chaque demande et un second relit chaque livraison. Nous utilisons l’IA pour préparer du code, que nous vérifions et testons. Le dépôt est à votre nom dès le départ, et arrêter ne coûte rien de plus que le mois commencé.',
            'Vous classez vos demandes dans un tableau partagé. Nous traitons une demande à la fois avec Essentiel ou deux en parallèle avec Intensif. Pour reprendre un outil hérité, la première étape peut être un [audit](/audit).',
            'Pour choisir entre plusieurs types de prestataires, nous comparons notre abonnement avec [une agence web](/comparer/agence-web), [un freelance](/comparer/freelance) et [une ESN](/comparer/esn).',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien de temps faut-il pour développer un logiciel sur mesure ?',
      answer:
        'Cela dépend du nombre d’écrans, des données à reprendre et des logiciels à relier. Nous découpons le projet en étapes, et la première version utilisable passe avant le reste. L’abonnement ne comprend pas de délai garanti.',
    },
    {
      question: 'Pouvez-vous venir dans nos locaux à Strasbourg ?',
      answer:
        'Oui. Notre siège est à Strasbourg : le cadrage, la restitution d’un audit ou la passation d’un outil peuvent se faire chez vous, dans l’Eurométropole. Le premier appel est gratuit et dure généralement une demi-heure, au téléphone ou en visio.',
    },
    {
      question: 'Notre logiciel peut-il fonctionner en français et en allemand ?',
      answer:
        'Oui, un outil sur mesure peut gérer ses écrans et ses documents dans les deux langues. Les libellés allemands relèvent de votre vocabulaire métier : vous ou votre traducteur les validez avant la mise en service.',
    },
    {
      question: 'Où sont hébergées les données, y compris les données de santé ?',
      answer:
        'Nous choisissons avec vous l’hébergeur, qui vous facture directement. Nous pouvons prévoir un hébergement en Europe. Pour les données de santé, nous retenons un hébergeur certifié HDS, avec un stockage dans l’Espace économique européen.',
    },
    {
      question: 'Que se passe-t-il si nous arrêtons l’abonnement ?',
      answer:
        'Vous arrêtez quand vous voulez : le mois commencé est dû, sans frais de sortie. Le code, la documentation et le dépôt sont déjà à votre nom, et nous faisons une passation complète à la personne qui reprend l’outil.',
    },
  ],
}
