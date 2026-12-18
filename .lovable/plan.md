# Accueil plus compact autour du nom Divinyl

## Objectif
Réduire l’espace vide au-dessus et en dessous du nom « Divinyl », rapprocher le sous-titre, la localisation et les boutons, puis diminuer légèrement la hauteur totale de l’accueil tout en conservant son identité visuelle.

## Modifications
- Diminuer la hauteur minimale de l’accueil sur les écrans moyens et grands, sans imposer une hauteur fixe qui pourrait couper le contenu.
- Réduire l’espace réservé sous le menu, y compris lorsque le bandeau défilant est masqué, tout en conservant le dégagement nécessaire sous le menu fixe.
- Resserrer les marges entre le logo, le filet décoratif, le sous-titre, la localisation et les boutons.
- Adapter les espacements sur mobile pour garder un ensemble lisible et aéré, sans tassement ni chevauchement.
- Conserver le bandeau défilant, la bannière évènement et la photo de boutique à leurs emplacements actuels.
- Ne modifier ni les textes, ni les évènements, ni l’administration, ni les données.

## Détails techniques
- Modifier uniquement les classes de mise en page dans `src/components/HeroSection.tsx`.
- Remplacer la hauteur minimale plein écran par une hauteur minimale responsive légèrement réduite, avec une hauteur automatique lorsque le contenu en demande davantage.
- Ajuster le padding supérieur et les marges internes du bloc central, notamment celles du logo et des boutons.
- Conserver la structure Flex actuelle, les animations et les dimensions intrinsèques du logo.
- Aucune nouvelle dépendance et aucune modification de la base de données.

## Vérification
- Contrôler le résultat dans l’aperçu sur ordinateur et sur mobile, avec la bannière évènement présente.
- Vérifier que le logo reste sous le menu, que les boutons restent visibles et que la bannière évènement n’est ni masquée ni coupée.
- Vérifier l’absence de débordement horizontal et l’absence d’erreur de compilation ou de vérification TypeScript.
