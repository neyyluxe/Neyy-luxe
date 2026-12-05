NEYY LUXE — DOSSIER CORRIGÉ POUR CLOUDFLARE PAGES
================================================

Ce dossier contient la boutique publique, l'administration, les Pages Functions, la migration SQL D1, les icônes PWA et les fichiers de configuration. Le catalogue est vide au départ.

CATÉGORIES VALIDÉES
-------------------
Tout le catalogue (filtre global), Packs, Makeup, Parfum, Accessoire, Soin et crème, Bijoux.

RESSOURCES CLOUDFLARE À RELIER DANS PAGES
-----------------------------------------
- Binding D1 : nom de variable DB ; base : neyy-luxe-db.
- Binding R2 : nom de variable IMAGES ; bucket : neyy-luxe-image.
- Les deux bindings ont été ajoutés dans les paramètres du projet Pages.
- Le bucket R2 reste privé ; les Pages Functions servent les images via /media/.

BASE DE DONNÉES
---------------
Le fichier migrations/0001_init.sql doit être exécuté une seule fois sur la base D1 neyy-luxe-db. Si le tableau de bord indique que la requête a réussi, ne la relance pas.

SECRETS À AJOUTER DANS CLOUDFLARE PAGES > SETTINGS > VARIABLES AND SECRETS
------------------------------------------------------------------------
- ADMIN_PASSWORD : mot de passe administrateur long, unique, jamais réutilisé ailleurs.
- SESSION_SECRET : chaîne aléatoire longue (au moins 32 caractères).
- WEB3FORMS_KEY : facultatif ; uniquement si une notification par e-mail est souhaitée. Les demandes sont stockées dans D1 même sans cette clé.

Ne jamais mettre ces secrets dans GitHub ni les communiquer dans le chat. Ajouter les secrets pour l'environnement Production.

DÉPLOIEMENT
-----------
Le dépôt GitHub connecté à Cloudflare Pages doit contenir l'intégralité de ce dossier à la racine, en conservant les sous-dossiers admin, assets, data, functions et migrations. Paramètres Pages : framework None, commande de build vide, répertoire de sortie .
Après mise à jour du dépôt, Cloudflare Pages lance un nouveau déploiement automatiquement.

TESTS AVANT UTILISATION
-----------------------
1. Ouvrir /admin/ et vérifier la connexion.
2. Ajouter un produit test avec une photo.
3. Vérifier son affichage dans le catalogue public.
4. Envoyer une demande test et vérifier sa présence dans l'administration.
5. Tester le changement de statut et la conversion en commande.

Ne pas ajouter les produits réels avant ces tests. Ne jamais publier de données clients de test.

SÉCURITÉ ET COÛTS
-----------------
Le mot de passe et la clé de session doivent rester des secrets Cloudflare. Les offres gratuites et leurs quotas peuvent évoluer ; les dépassements R2 peuvent être facturés selon les tarifs affichés dans le compte. Le domaine personnalisé, s'il est acheté, se renouvelle séparément.
