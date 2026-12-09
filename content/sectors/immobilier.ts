import type { Sector } from '@/lib/sectors'

export const immobilier: Sector = {
  slug: 'immobilier',
  locale: 'fr',
  name: 'Immobilier',
  forSector: 'pour l’immobilier et l’administration de biens',
  metaTitle: 'Logiciel sur mesure pour l’immobilier et la gestion locative',
  title: 'Logiciel sur mesure pour l’immobilier et la gestion locative.',
  description:
    'Logiciel sur mesure pour la gestion locative, le syndic et la transaction : CRG, quittances, états des lieux, AG, extranet copropriétaires, travaux.',
  published: '2026-09-06',
  updated: '2026-12-09',
  sections: [
    {
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Administrateurs de biens, syndics de copropriété et agences de transaction font construire chez La Française du Logiciel, studio de développement de Strasbourg, les outils sur mesure qui manquent autour de leur logiciel de gestion : états des lieux, extranet, suivi des travaux, mandats.',
            'Le logiciel de comptabilité mandant tient les comptes. À côté, il reste les états des lieux sur papier, les demandes d’intervention par téléphone et les propriétaires qui appellent pour savoir où en est leur bien. C’est cet écart que nous [développons sur mesure](/conseil), branché sur les données du logiciel en place.',
          ],
        },
      ],
    },
    {
      title: 'Gestion locative : CRG, quittances, charges, états des lieux',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Le compte rendu de gestion se lit mieux quand il porte, à côté des chiffres, les interventions du trimestre et leurs photos. Les quittances partent dès l’encaissement constaté. La régularisation annuelle des charges rapproche les dépenses réelles des provisions, lot par lot, et prépare le décompte que reçoit le locataire.',
            'L’état des lieux se fait sur tablette, pièce par pièce, photos datées, et produit le document signé sur place. À la sortie, l’outil met en regard l’état d’entrée : les écarts sont listés avant que la discussion sur le dépôt de garantie commence.',
          ],
        },
      ],
    },
    {
      title: 'Syndic de copropriété : AG, appels de fonds, extranet',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Une assemblée générale se prépare longtemps à l’avance. Convocations, ordre du jour, projets de résolution, feuille de présence, votes, procès-verbal : chaque étape part des données de l’immeuble au lieu d’un modèle recopié. Les appels de fonds se calculent sur les tantièmes et partent avec leur détail.',
            'La loi ALUR impose aux syndics professionnels un espace en ligne sécurisé où les copropriétaires consultent les documents de leur immeuble. S’il se résume aujourd’hui à un dépôt de PDF, nous pouvons en faire un extranet qui sert : suivi des travaux votés, déclaration d’un sinistre, réponse aux questions courantes.',
          ],
        },
      ],
    },
    {
      title: 'Transaction : mandats et suivi des ventes',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'La loi Hoguet encadre le métier : carte professionnelle, mandat écrit, registre des mandats. L’outil numérote les mandats, suit leur échéance et relie chaque visite, chaque offre et chaque compromis au bon mandat. Les règles de forme se valident avec votre conseil ou votre fédération ; nous construisons le logiciel, nous ne donnons pas d’avis juridique.',
            'Après le compromis, la vente se joue chez le notaire. Le suivi des pièces et des conditions suspensives se partage alors avec l’[office notarial](/logiciel-metier/avocats-notaires), pour que l’agence sache où en est le dossier sans appeler.',
          ],
        },
      ],
    },
    {
      title: 'Travaux et DPE : connaître son parc',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Un suivi des travaux relie la demande, le devis, l’ordre de service, l’intervention et la facture au lot concerné, et le propriétaire suit l’avancement sans appeler.',
            'La loi Climat et Résilience retire progressivement de la location les logements les moins bien classés au DPE. Savoir quels lots sont concernés, quand leur diagnostic doit être refait et quels travaux sont prévus suppose que ces données vivent dans un outil, pas dans des dossiers scannés. Baux, diagnostics, historiques d’interventions : elles restent exportables, documentées et à vous.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Combien coûte un logiciel sur mesure pour une agence immobilière ou un syndic ?',
      answer:
        'Le plus souvent, un abonnement à 2 000 € HT par mois : vos demandes passent une à une, sans engagement. Un outil au périmètre arrêté, comme un extranet copropriétaires, peut se faire au forfait dès 5 000 € HT, prix ferme après cadrage. L’audit d’un logiciel existant part de 500 € HT.',
    },
    {
      question: 'Pouvez-vous travailler avec notre logiciel de gestion ou de transaction ?',
      answer:
        'Oui si le logiciel, qu’il s’agisse de Crypto, ICS, Seiitra, Hektor ou d’un autre, expose une API ou un export : nos outils lisent les lots, les baux et les comptes là où ils sont. Sans accès aux données, nous le disons au cadrage. Nous n’avons de partenariat avec aucun éditeur.',
    },
    {
      question: 'Pouvez-vous construire l’extranet copropriétaires exigé par la loi ALUR ?',
      answer:
        'Oui, à partir des documents et des données de votre logiciel de syndic. La liste des documents à y mettre se valide avec votre conseil ; nous en assurons la construction, l’accès sécurisé et l’hébergement en Europe.',
    },
    {
      question: 'Un état des lieux sur tablette fonctionne-t-il dans une cave sans réseau ?',
      answer:
        'Il peut être conçu pour : la saisie se fait hors ligne, les photos restent sur l’appareil, et tout se synchronise au retour du réseau. C’est une exigence à poser dès le cadrage.',
    },
    {
      question: 'Où sont hébergées les données des locataires et des copropriétaires ?',
      answer:
        'En Europe par défaut, chez un hébergeur soumis au droit européen, sur des comptes ouverts au nom de votre société. Vous gardez la main sur les données et pouvez les exporter à tout moment.',
    },
    {
      question: 'Que se passe-t-il si nous arrêtons l’abonnement ?',
      answer:
        'L’arrêt se fait quand vous voulez, sans frais de sortie, le mois entamé restant dû. Le code et la documentation sont déjà dans un dépôt à votre nom, et nous transmettons tout ce qu’il faut pour qu’une autre équipe reprenne.',
    },
  ],
}
