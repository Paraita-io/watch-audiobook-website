import type { Locale, PageID } from '../config/site';

export type Section = { heading: string; paragraphs?: string[]; bullets?: string[] };
export type LegalPage = { title: string; description: string; lead: string; sections: Section[] };

const content: Record<Locale, Record<Exclude<PageID, 'home'>, LegalPage>> = {
  en: {
    privacy: {
      title: 'Privacy policy',
      description: 'How StrideBooks handles audiobooks, listening position, purchase status, support messages, and website requests.',
      lead: 'StrideBooks is designed to keep your audiobook library on your own Apple devices. This policy explains what the app and this website handle and why.',
      sections: [
        { heading: 'Who publishes StrideBooks', paragraphs: ['StrideBooks is published by Paraita.io, BP 111844, 98709 Mahina, Tahiti, French Polynesia. For privacy questions, email <a href="mailto:paraita@paraita.io">paraita@paraita.io</a>.'] },
        { heading: 'Audiobooks and listening position', paragraphs: ['When you import an M4B or M4A file, the app stores the audio and its available title, author, cover, and chapter information in the app’s local storage on iPhone. If you choose to sync it, the file is transferred to your paired Apple Watch using Apple WatchConnectivity and stored there for offline playback. StrideBooks does not upload audiobook files to a Paraita server.', 'The current playback position is stored locally and can be sent between your paired iPhone and Apple Watch so you can resume listening. This information is used only to provide your library and playback features.'] },
        { heading: 'Purchases', paragraphs: ['The optional unlimited-library unlock is a one-time non-consumable in-app purchase processed by Apple. StoreKit provides the app with product and verified entitlement information so it can unlock the feature. Paraita does not receive your Apple Account password or payment card details. Apple handles payment and purchase records under Apple’s terms and privacy policy.'] },
        { heading: 'Support email', paragraphs: ['If you email support, Paraita receives the address and information you include in your message and uses it to respond and handle your request. Please do not send audiobook files, passwords, or information that is not needed to help you.'] },
        { heading: 'Website requests', paragraphs: ['This is a static information website. It does not provide accounts, advertising, analytics, or a contact form. The web hosting provider may process basic connection information, such as an IP address and request details, to deliver and protect the site; its retention depends on the host configured when the site is deployed. If you follow an App Store link, Apple handles the resulting visit under its own privacy practices.'] },
        { heading: 'Storage, retention, and deletion', paragraphs: ['Audiobooks and playback position remain in app storage on your devices until you remove them or remove the app. Depending on your Apple device settings, app data may also be included in device backups managed by Apple. Use the book’s delete action on iPhone or Apple Watch to remove its local copy. Removing a book on one device does not remove a separate copy on the other device. Deleting StrideBooks removes its local app data from that device; it does not control copies you retain elsewhere, Apple backups, or Apple-managed records relating to a purchase.', 'Support correspondence is kept for as long as reasonably needed to respond and maintain the support history, subject to applicable law.'] },
        { heading: 'Security and changes', paragraphs: ['Device storage and Apple’s system services protect data according to their platform security features. No method of storage or transfer can be guaranteed to be completely secure. We may update this policy when the app or its data practices change; the date at the top of the page will be updated.'] },
      ],
    },
    'data-use': {
      title: 'Data use',
      description: 'A plain-language inventory of information StrideBooks uses and where it is processed.',
      lead: 'StrideBooks does not need an account or a cloud library. Here is what the app uses to move a book from your iPhone to your Watch and resume playback.',
      sections: [
        { heading: 'Audiobook files and metadata', paragraphs: ['Used to display your library, prepare a selected chapter range, transfer a book, and play it offline. Files stay in app storage on your devices. A file selected for Watch sync is transferred to your paired Watch through WatchConnectivity. The developer does not receive the file.'] },
        { heading: 'Playback position', paragraphs: ['Used to resume at the right place on your next listening session. It is saved on-device and shared between your paired iPhone and Watch through WatchConnectivity. It is not used for advertising or analytics.'] },
        { heading: 'Purchase entitlement', paragraphs: ['Apple’s StoreKit supplies the product and verified transaction entitlement for the optional one-time unlimited-library purchase. The app checks this status on-device to control the Watch library limit. Payment details are handled by Apple.'] },
        { heading: 'Support correspondence', paragraphs: ['Information that you choose to send to the published support email is used to reply to your request.'] },
        { heading: 'No tracking in the app', bullets: ['No StrideBooks account or profile.', 'No advertising or analytics SDK.', 'No collection of audiobook titles, files, or listening history by a Paraita server.', 'No use of the App Tracking Transparency prompt.'] },
        { heading: 'App Store privacy answers', paragraphs: ['The App Store privacy label must reflect the exact build and any third-party SDK behavior submitted with it. StrideBooks’ current app features are designed not to collect user data for tracking or analytics. Apple still processes the purchase and platform services as described in Apple’s own privacy notices.'] },
      ],
    },
    'privacy-choices': {
      title: 'Your privacy choices',
      description: 'Manage and remove local StrideBooks audiobooks and playback data, and contact Paraita with a privacy request.',
      lead: 'Your StrideBooks library is stored on your Apple devices. There is no StrideBooks account or remote library to access or delete.',
      sections: [
        { heading: 'Remove an audiobook', bullets: ['On iPhone, open the library, press and hold a book, and choose “Remove from iPhone”.', 'On Apple Watch, swipe left on a book and choose “Remove”.', 'Each device has its own local audio copy, so remove it on both devices if you want both copies gone.'] },
        { heading: 'Remove app data', paragraphs: ['You can remove the StrideBooks app from a device to remove its local app data. This does not delete a copy of the audio you saved outside the app, or purchase records held by Apple.'] },
        { heading: 'Purchase records', paragraphs: ['Apple manages App Store purchase records. Use the purchase restoration control in StrideBooks to check your verified entitlement, or contact Apple for billing, refund, and Apple Account requests.'] },
        { heading: 'Ask a privacy question', paragraphs: ['Email <a href="mailto:paraita@paraita.io?subject=StrideBooks%20privacy%20request">paraita@paraita.io</a>. Describe the request without including passwords or unnecessary sensitive information.'] },
      ],
    },
    terms: {
      title: 'Terms of use',
      description: 'Terms for using StrideBooks, syncing audiobooks to Apple Watch, and the optional lifetime library unlock.',
      lead: 'By using StrideBooks, you agree to these app-specific terms and Apple’s applicable media services and App Store terms. Mandatory consumer rights remain unaffected.',
      sections: [
        { heading: 'The service', paragraphs: ['StrideBooks is a local audiobook library and transfer utility for iPhone and Apple Watch. The app can import compatible M4B and M4A files, transfer a whole book or supported chapter range, and play a local copy on Apple Watch. Compatibility depends on the source file, available storage, device, and Apple system services.'] },
        { heading: 'Your audio and permissions', paragraphs: ['You are responsible for having the rights and permissions needed to possess and transfer the audio files you use. StrideBooks does not grant rights to a book, bypass DRM, or authorize copying or sharing. Do not use the app to infringe another person’s rights or applicable law.'] },
        { heading: 'Free and paid features', paragraphs: ['The free version allows one distinct audiobook to be stored on Apple Watch at a time. You may remove that book and replace it. Re-syncing the same book or a chapter range from it counts as the same book.', 'The optional Unlimited Watch Library is a one-time, non-consumable in-app purchase priced at €1.99 in the French App Store storefront at launch. It permits multiple distinct audiobooks to be stored on the Watch, limited by available device storage. Local prices and tax treatment can vary by storefront; the price displayed by Apple before purchase controls. The purchase is not a subscription.'] },
        { heading: 'Billing and restoration', paragraphs: ['Apple processes in-app purchases. Purchase, payment, refund, and account terms are governed by Apple’s applicable terms. You can restore the non-consumable purchase from the purchase controls in the iPhone app while signed into the relevant Apple Account.'] },
        { heading: 'Acceptable use and availability', paragraphs: ['Do not interfere with the app, attempt to defeat purchase verification, or use the app unlawfully. We may update, suspend, or discontinue features as permitted by law. Successful transfers depend on Apple WatchConnectivity and device conditions; the app cannot guarantee every transfer, file format, or storage capacity.'] },
        { heading: 'Warranty and liability', paragraphs: ['StrideBooks is provided subject to the consumer protections and warranties that cannot legally be excluded. To the extent permitted by law, Paraita is not responsible for indirect losses or for loss caused by unsupported files, device failure, or services outside Paraita’s control. These terms do not limit liability that the law does not allow us to limit.'] },
        { heading: 'Apple Standard EULA', paragraphs: ['The Apple Standard End User License Agreement also applies to the app: <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Apple Standard EULA</a>.'] },
        { heading: 'Publisher and contact', paragraphs: ['Paraita.io · BP 111844, 98709 Mahina, Tahiti, French Polynesia. Email <a href="mailto:paraita@paraita.io">paraita@paraita.io</a>.'] },
      ],
    },
    support: {
      title: 'Support and contact',
      description: 'Get help syncing M4B audiobooks, using StrideBooks on Apple Watch, restoring a purchase, or making a privacy request.',
      lead: 'Need help taking your audiobook on a run? Contact the StrideBooks publisher or use the quick checks below.',
      sections: [
        { heading: 'Contact Paraita', paragraphs: ['Email <a href="mailto:paraita@paraita.io?subject=StrideBooks%20support">paraita@paraita.io</a>. For a sync issue, mention the iPhone and Watch models, iOS and watchOS versions, whether the devices are paired and nearby, file format and size, and the message shown in the app. Do not attach your audiobook unless we specifically request it and you have the rights to share it.'], bullets: ['Publisher: Paraita.io', 'Postal address: BP 111844, 98709 Mahina, Tahiti, French Polynesia'] },
        { heading: 'Transfer did not start', bullets: ['Open StrideBooks on both iPhone and Apple Watch and check that the Watch is paired.', 'Keep both devices nearby while the background transfer is queued and delivered.', 'Check available Watch storage. A full-book sync needs space for the selected audio file.', 'Leave the iPhone source file in StrideBooks until transfer completes. Use Retry after an interruption.'] },
        { heading: 'A chapter range cannot be prepared', paragraphs: ['Chapter sync requires chapter markers and a source format that AVFoundation can export. If preparation is unsupported, sync the full book instead.'] },
        { heading: 'Restore the one-time purchase', paragraphs: ['On iPhone, open the library and tap “Restore purchases” under Unlimited Watch Library. Make sure the device uses the Apple Account that made the purchase. Contact Apple for payment or refund questions.'] },
        { heading: 'Related pages', bullets: ['<a href="/privacy/">Privacy policy</a>', '<a href="/data-use/">Data use</a>', '<a href="/terms/">Terms of use</a>'] },
      ],
    },
  },
  fr: {
    privacy: {
      title: 'Politique de confidentialité',
      description: 'Comment StrideBooks traite les livres audio, la position de lecture, les achats, les demandes d’assistance et les visites du site.',
      lead: 'StrideBooks est conçu pour conserver votre bibliothèque sur vos propres appareils Apple. Cette politique explique ce que l’app et ce site traitent et pourquoi.',
      sections: [
        { heading: 'Éditeur de StrideBooks', paragraphs: ['StrideBooks est éditée par Paraita.io, BP 111844, 98709 Mahina, Tahiti, Polynésie française. Pour toute question de confidentialité : <a href="mailto:paraita@paraita.io">paraita@paraita.io</a>.'] },
        { heading: 'Livres audio et position de lecture', paragraphs: ['Lors de l’import d’un fichier M4B ou M4A, l’app conserve l’audio et ses informations disponibles (titre, auteur, couverture et chapitres) dans le stockage local de l’app sur iPhone. Si vous choisissez de le synchroniser, le fichier est transféré vers votre Apple Watch jumelée avec WatchConnectivity et y est conservé pour une lecture hors ligne. StrideBooks n’envoie pas les fichiers audio vers un serveur de Paraita.', 'La position de lecture est conservée localement et peut être transmise entre votre iPhone et votre Apple Watch jumelés pour reprendre l’écoute. Elle sert uniquement aux fonctions de bibliothèque et de lecture.'] },
        { heading: 'Achats', paragraphs: ['Le déverrouillage facultatif de la bibliothèque illimitée est un achat intégré non consommable, effectué une seule fois et traité par Apple. StoreKit fournit à l’app les informations du produit et de l’autorisation vérifiée pour activer la fonction. Paraita ne reçoit ni le mot de passe de votre compte Apple ni vos coordonnées bancaires. Apple traite les paiements et les dossiers d’achat selon ses conditions et sa politique de confidentialité.'] },
        { heading: 'Courriel d’assistance', paragraphs: ['Si vous écrivez au support, Paraita reçoit votre adresse et le contenu de votre message afin de vous répondre et traiter votre demande. N’envoyez pas de livre audio, mot de passe ou donnée non nécessaire.'] },
        { heading: 'Visites du site', paragraphs: ['Ce site statique présente des informations. Il ne propose ni compte, publicité, outil d’analyse ou formulaire de contact. L’hébergeur peut traiter des informations de connexion de base, comme l’adresse IP et les détails de requête, pour servir et protéger le site; la durée de conservation dépendra de l’hébergeur choisi lors du déploiement. Si vous ouvrez un lien App Store, Apple traite cette visite selon ses propres pratiques.'] },
        { heading: 'Conservation et suppression', paragraphs: ['Les livres audio et la position restent dans le stockage de l’app sur vos appareils jusqu’à leur suppression ou à la désinstallation de l’app. Selon les réglages de votre appareil Apple, ces données peuvent aussi figurer dans des sauvegardes gérées par Apple. Utilisez l’action de suppression d’un livre sur iPhone ou Apple Watch pour retirer sa copie locale. La suppression sur un appareil ne retire pas la copie distincte sur l’autre. Désinstaller StrideBooks supprime les données locales de l’app sur cet appareil; cela ne contrôle pas les copies gardées ailleurs, les sauvegardes Apple ni les dossiers d’achat gérés par Apple.', 'Les échanges avec le support sont conservés le temps raisonnablement nécessaire pour répondre et assurer le suivi, conformément au droit applicable.'] },
        { heading: 'Sécurité et mises à jour', paragraphs: ['Le stockage des appareils et les services système Apple protègent les données selon leurs fonctions de sécurité. Aucun stockage ni transfert ne peut être garanti totalement sécurisé. Cette politique pourra évoluer si l’app ou ses traitements changent; sa date sera alors mise à jour.'] },
      ],
    },
    'data-use': {
      title: 'Utilisation des données',
      description: 'Inventaire simple des informations utilisées par StrideBooks et des endroits où elles sont traitées.',
      lead: 'StrideBooks ne nécessite ni compte ni bibliothèque cloud. Voici les informations utilisées pour envoyer un livre de votre iPhone vers votre Watch et reprendre l’écoute.',
      sections: [
        { heading: 'Fichiers audio et métadonnées', paragraphs: ['Ils servent à afficher la bibliothèque, préparer une sélection de chapitres, transférer un livre et le lire hors ligne. Les fichiers restent dans le stockage de l’app sur vos appareils. Un fichier choisi pour la Watch est transféré à votre montre jumelée par WatchConnectivity. L’éditeur ne reçoit pas le fichier.'] },
        { heading: 'Position de lecture', paragraphs: ['Elle sert à reprendre l’écoute au bon endroit. Elle est enregistrée sur l’appareil et partagée entre votre iPhone et votre Watch jumelés par WatchConnectivity. Elle n’est pas utilisée pour la publicité ou l’analyse d’audience.'] },
        { heading: 'Droit d’accès à l’achat', paragraphs: ['StoreKit d’Apple fournit les détails du produit et l’autorisation de transaction vérifiée pour le déverrouillage facultatif de la bibliothèque illimitée, payé une seule fois. L’app vérifie cet état sur l’appareil pour appliquer la limite de livres sur la Watch. Apple traite le paiement.'] },
        { heading: 'Messages au support', paragraphs: ['Les informations que vous envoyez volontairement à l’adresse de support publiée servent à répondre à votre demande.'] },
        { heading: 'Pas de suivi dans l’app', bullets: ['Aucun compte ni profil StrideBooks.', 'Aucun SDK publicitaire ou d’analyse d’audience.', 'Aucune collecte par un serveur Paraita des titres, fichiers ou historiques d’écoute.', 'Aucun usage de la demande App Tracking Transparency.'] },
        { heading: 'Déclaration App Store', paragraphs: ['La fiche de confidentialité App Store doit décrire exactement la version soumise et le comportement de tout SDK tiers qu’elle contient. Les fonctions actuelles de StrideBooks sont conçues pour ne collecter aucune donnée utilisateur à des fins de suivi ou d’analyse. Apple traite néanmoins les achats et services de plateforme selon ses propres notices de confidentialité.'] },
      ],
    },
    'privacy-choices': {
      title: 'Vos choix de confidentialité',
      description: 'Gérez et supprimez les livres audio locaux et les données de lecture StrideBooks, ou contactez Paraita pour une demande de confidentialité.',
      lead: 'Votre bibliothèque StrideBooks est conservée sur vos appareils Apple. Il n’existe ni compte StrideBooks ni bibliothèque distante à consulter ou supprimer.',
      sections: [
        { heading: 'Supprimer un livre audio', bullets: ['Sur iPhone, maintenez le doigt sur un livre dans la bibliothèque et choisissez « Supprimer de l’iPhone ».', 'Sur Apple Watch, balayez un livre vers la gauche et choisissez « Supprimer de l’Apple Watch ».', 'Chaque appareil possède sa copie locale; supprimez-la sur les deux appareils si vous souhaitez retirer les deux copies.'] },
        { heading: 'Supprimer les données de l’app', paragraphs: ['Vous pouvez supprimer StrideBooks d’un appareil pour en retirer les données locales. Cela ne supprime pas les copies audio conservées en dehors de l’app ni les dossiers d’achat détenus par Apple.'] },
        { heading: 'Dossiers d’achat', paragraphs: ['Apple gère les dossiers App Store. Utilisez la fonction de restauration des achats de StrideBooks pour vérifier votre autorisation ou contactez Apple pour la facturation, les remboursements ou votre compte Apple.'] },
        { heading: 'Question sur la confidentialité', paragraphs: ['Écrivez à <a href="mailto:paraita@paraita.io?subject=Demande%20confidentialit%C3%A9%20StrideBooks">paraita@paraita.io</a>. Décrivez votre demande sans envoyer de mot de passe ni d’information sensible inutile.'] },
      ],
    },
    terms: {
      title: 'Conditions d’utilisation',
      description: 'Conditions d’utilisation de StrideBooks, de la synchronisation des livres audio vers Apple Watch et de l’achat unique facultatif.',
      lead: 'En utilisant StrideBooks, vous acceptez ces conditions propres à l’app ainsi que les conditions Apple applicables aux médias et à l’App Store. Les droits impératifs des consommateurs restent applicables.',
      sections: [
        { heading: 'Le service', paragraphs: ['StrideBooks est un outil de bibliothèque et de transfert local de livres audio pour iPhone et Apple Watch. L’app peut importer des fichiers M4B et M4A compatibles, transférer un livre entier ou une sélection de chapitres prise en charge, puis lire une copie locale sur Apple Watch. La compatibilité dépend du fichier source, du stockage disponible, de l’appareil et des services système Apple.'] },
        { heading: 'Vos fichiers audio et vos droits', paragraphs: ['Vous êtes responsable de disposer des droits et autorisations nécessaires pour posséder et transférer les fichiers audio utilisés. StrideBooks ne concède aucun droit sur un livre, ne contourne aucun DRM et n’autorise ni copie ni partage. N’utilisez pas l’app pour porter atteinte aux droits d’autrui ou enfreindre la loi.'] },
        { heading: 'Version gratuite et version payante', paragraphs: ['La version gratuite permet de conserver un seul livre audio distinct à la fois sur l’Apple Watch. Vous pouvez le supprimer puis le remplacer. Resynchroniser le même livre ou en sélectionner une partie compte comme le même livre.', 'La Bibliothèque Watch illimitée est un achat intégré non consommable facultatif, payé une seule fois, affiché à 1,99 € sur l’App Store français lors du lancement. Il autorise plusieurs livres distincts sur la Watch, dans la limite du stockage disponible. Les prix locaux et taxes peuvent varier selon la boutique; le prix Apple affiché avant l’achat fait foi. Ce produit n’est pas un abonnement.'] },
        { heading: 'Paiement et restauration', paragraphs: ['Apple traite les achats intégrés. Les conditions Apple applicables régissent les achats, paiements, remboursements et comptes. Vous pouvez restaurer l’achat non consommable depuis les commandes d’achat de l’app iPhone en utilisant le compte Apple correspondant.'] },
        { heading: 'Utilisation acceptable et disponibilité', paragraphs: ['N’interférez pas avec l’app, ne tentez pas de contourner la vérification d’achat et n’utilisez pas l’app illicitement. Les fonctions peuvent évoluer, être suspendues ou arrêtées dans les limites de la loi. Les transferts dépendent de WatchConnectivity et de l’état des appareils; l’app ne peut garantir chaque transfert, format de fichier ou capacité de stockage.'] },
        { heading: 'Garanties et responsabilité', paragraphs: ['StrideBooks est fourni sous réserve des garanties et protections des consommateurs qui ne peuvent être exclues par la loi. Dans les limites autorisées, Paraita n’est pas responsable des pertes indirectes ni des pertes causées par des fichiers non pris en charge, une panne de l’appareil ou un service hors de son contrôle. Ces conditions ne limitent aucune responsabilité que la loi interdit de limiter.'] },
        { heading: 'Contrat de licence Apple', paragraphs: ['Le contrat de licence utilisateur final standard d’Apple s’applique aussi à l’app : <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer">Contrat de licence Apple (version standard)</a>.'] },
        { heading: 'Éditeur et contact', paragraphs: ['Paraita.io · BP 111844, 98709 Mahina, Tahiti, Polynésie française. Courriel : <a href="mailto:paraita@paraita.io">paraita@paraita.io</a>.'] },
      ],
    },
    support: {
      title: 'Assistance et contact',
      description: 'Obtenez de l’aide pour synchroniser un livre M4B, utiliser StrideBooks sur Apple Watch, restaurer un achat ou exercer un choix de confidentialité.',
      lead: 'Besoin d’aide pour emporter un livre audio en courant ? Contactez l’éditeur StrideBooks ou consultez ces vérifications rapides.',
      sections: [
        { heading: 'Contacter Paraita', paragraphs: ['Écrivez à <a href="mailto:paraita@paraita.io?subject=Assistance%20StrideBooks">paraita@paraita.io</a>. Pour un problème de synchronisation, précisez les modèles d’iPhone et d’Apple Watch, les versions d’iOS et watchOS, si les appareils sont jumelés et proches, le format et la taille du fichier ainsi que le message affiché. Ne joignez pas le livre audio sauf demande explicite et si vous avez le droit de le partager.'], bullets: ['Éditeur : Paraita.io', 'Adresse postale : BP 111844, 98709 Mahina, Tahiti, Polynésie française'] },
        { heading: 'Le transfert ne démarre pas', bullets: ['Ouvrez StrideBooks sur l’iPhone et l’Apple Watch jumelés.', 'Gardez les deux appareils proches pendant le transfert en arrière-plan.', 'Vérifiez l’espace disponible sur la Watch; un livre entier requiert l’espace nécessaire au fichier choisi.', 'Conservez le fichier source dans StrideBooks sur l’iPhone jusqu’à la fin du transfert. Utilisez Réessayer après une interruption.'] },
        { heading: 'La sélection de chapitres ne peut pas être préparée', paragraphs: ['La synchronisation d’un extrait nécessite des repères de chapitres et un format exportable par AVFoundation. Si l’export n’est pas pris en charge, synchronisez le livre entier.'] },
        { heading: 'Restaurer l’achat unique', paragraphs: ['Sur iPhone, ouvrez la bibliothèque et touchez « Restaurer mes achats » sous Bibliothèque Watch illimitée. Vérifiez que l’appareil utilise le compte Apple ayant effectué l’achat. Pour un paiement ou remboursement, contactez Apple.'] },
        { heading: 'Pages associées', bullets: ['<a href="/fr/confidentialite/">Politique de confidentialité</a>', '<a href="/fr/utilisation-des-donnees/">Utilisation des données</a>', '<a href="/fr/choix-de-confidentialite/">Choix de confidentialité</a>', '<a href="/fr/conditions/">Conditions d’utilisation</a>'] },
      ],
    },
  },
};

export function getLegalPage(locale: Locale, id: Exclude<PageID, 'home'>): LegalPage {
  return content[locale][id];
}
