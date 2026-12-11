import type { Location } from '@/lib/locations'

export const ileDeFrance: Location = {
  slug: 'ile-de-france',
  locale: 'fr',
  name: 'Île-de-France',
  inPlace: 'en Île-de-France',
  areaType: 'AdministrativeArea',
  metaTitle: 'Développement de logiciel sur mesure en Île-de-France',
  title: 'Développement de logiciel sur mesure en Île-de-France.',
  description:
    'Logiciel sur mesure en Île-de-France, hors Paris : outils pour les PME industrielles et logistiques de petite et grande couronne, cadrage sur site.',
  published: '2026-09-06',
  updated: '2026-12-11',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La Française du Logiciel construit des logiciels sur mesure pour les PME industrielles, logistiques et de services d’Île-de-France, installées en petite ou en grande couronne.',
            'Cette page s’adresse aux entreprises situées hors de Paris intra-muros : Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, et plus loin Essonne, Yvelines, Val-d’Oise et Seine-et-Marne. Pour une société parisienne, la page [logiciel sur mesure à Paris](/logiciel-sur-mesure/paris) répond plus directement.',
          ],
        },
      ],
    },
    {
      title: 'Des zones d’activité plutôt que des bureaux en ville',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'En grande couronne, beaucoup de PME travaillent depuis une zone d’activité : le plateau de Saclay, Marne-la-Vallée, Cergy-Pontoise, les plateformes autour de Roissy. On y trouve des sites de production, des entrepôts, des laboratoires, des sièges de PME qui ont choisi la place et l’accès routier.',
            'En petite couronne, le tissu est plus mêlé. Des sièges et des sociétés de services autour de La Défense, des ateliers et des entrepôts en Seine-Saint-Denis, des grossistes et des transporteurs dans le Val-de-Marne, autour de Rungis. Les outils diffèrent, mais le point de départ revient souvent : un processus qui tient sur des tableurs partagés et des doubles saisies entre deux logiciels qui ne se parlent pas.',
            'Une partie de l’équipe est basée en Île-de-France. Quand une journée sur place vaut le déplacement, pour un cadrage, une restitution d’audit ou une passation, elle se cale en quelques jours. Le reste avance à distance, avec deux points par mois pour réordonner les demandes.',
          ],
        },
      ],
    },
    {
      title: 'Entrepôts et logistique : ce que le WMS ne fait pas',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une plateforme logistique tourne rarement sur un seul logiciel. Le WMS gère les emplacements, le TMS ou les portails des transporteurs gèrent les expéditions, et entre les deux il reste des exports, des ressaisies et des fichiers envoyés par mail. Le chef de quai le sait, la direction le découvre quand une commande part en retard.',
            'Nous construisons ce qui manque autour : un écran de préparation pensé pour le quai, un tableau de bord des expéditions du jour, une passerelle vers les commandes ou les fichiers EDI d’un client, un suivi des preuves de livraison. Ce qui est possible dépend de ce que vos logiciels exposent, qu’il s’agisse d’une API, d’un export ou d’un dépôt de fichiers.',
          ],
        },
      ],
    },
    {
      title: 'PME industrielles : répondre aux exigences des donneurs d’ordre',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Beaucoup de PME industrielles franciliennes travaillent en sous-traitance pour de grands groupes. Le donneur d’ordre impose ses portails fournisseurs, ses formats de livraison et ses exigences de traçabilité. La PME gère tout cela avec un ERP pensé pour autre chose et beaucoup de tableurs.',
            'Un [outil métier sur mesure](/conseil) relie ces morceaux : les ordres de fabrication, les lots et leurs certificats, les relevés de contrôle, l’export au format demandé par le client. Pour une équipe installée près de Saclay, cela peut aussi être la saisie et l’archivage des résultats d’un banc d’essai ou d’un laboratoire.',
            'Si un outil maison existe déjà, l’[audit](/audit) dit ce qu’il fait vraiment, ce qui menace de casser, et compare le coût d’une reprise à celui d’une refonte.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel sur mesure pour une PME d’Île-de-France ?',
      answer:
        'La Française du Logiciel propose un abonnement à 2 000 € HT par mois, avec des demandes illimitées traitées une à une et sans engagement. Pour un périmètre fermé ou une échéance ferme, un projet au forfait commence à 5 000 € HT, prix ferme fixé après cadrage, et un audit de l’existant dès 500 € HT.',
    },
    {
      question: 'Vous déplacez-vous en grande couronne, à Saclay, Cergy ou Marne-la-Vallée ?',
      answer:
        'Oui. Une partie de l’équipe est basée en Île-de-France et se déplace pour un cadrage, une restitution d’audit ou une passation. Le développement avance ensuite à distance.',
    },
    {
      question: 'Pouvez-vous relier notre WMS, notre ERP ou les flux EDI de nos clients ?',
      answer:
        'Oui, si ces logiciels exposent une API, un export ou un dépôt de fichiers. Nous vérifions au cadrage ce que vos versions permettent, sans promettre une intégration avant de l’avoir constatée.',
    },
    {
      question: 'Assurez-vous une astreinte pour un entrepôt qui tourne la nuit ?',
      answer:
        'Pas dans l’abonnement seul. Vous nous joignez en direct 7 jours sur 7, mais une permanence de nuit avec un délai d’intervention garanti se convient à part. Si votre exploitation l’exige, nous en parlons dès le premier appel.',
    },
    {
      question: 'Où sont hébergées nos données ?',
      answer:
        'En Europe par défaut, chez un hébergeur facturé à votre nom. Le code et la documentation sont dans un dépôt qui vous appartient, ce qui permet de changer de prestataire sans repartir de zéro.',
    },
  ],
}
