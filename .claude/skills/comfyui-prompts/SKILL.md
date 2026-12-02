---
name: comfyui-prompts
description: Rédige les prompts et les réglages ComfyUI (modèle Illustrious + LoRA + ControlNet, en local sur le PC d'Ayoub) pour les visuels du jeu Shin, surtout les cartes et animations d'attaque spéciale et les portraits. À utiliser dès que l'utilisateur veut générer ou corriger une image dans ComfyUI, parle de checkpoint, LoRA, ControlNet, KSampler, seed, pose à copier, ou se plaint qu'une image « fait IA », n'a pas la bonne pose, le bon cadrage ou la bonne ambiance. Ne couvre pas les sprites du champ de bataille (skill style-visuel, Gemini).
---

# Prompts ComfyUI pour Shin

Objectif : que l'image sorte **exactement** comme voulu, du premier coup ou en très peu d'essais. Guide de fond et sources : `docs/COMFYUI.md`. Règles des cartes d'attaque : `docs/PERSONNAGES.md`, section « Cartes d'attaque spéciale ».

## 0. Comment parler à l'utilisateur (obligatoire)

- Ayoub n'est pas développeur et découvre ComfyUI. **Une seule étape par message** quand il manipule le logiciel, puis attendre sa photo. Jamais cinq blocs à régler d'un coup.
- Le logiciel est **en français** : donner le nom français du bloc, avec l'anglais entre parenthèses (« Image latente vide (*Empty Latent Image*) »).
- Les textes de prompt restent **en anglais**, dans un bloc de code prêt à copier.
- Ne jamais proposer de télécharger un modèle sans vérifier sa compatibilité (section 2) ni sans dire sa taille.
- Ne pas inventer un nom de menu : si on ne sait pas où est un bouton, demander une photo.

- **Cahier des charges écrit** : chaque demande d'Ayoub pour une image est notée dans `docs/COMFYUI.md` (section de la carte) dès qu'il la donne. **Avant chaque prompt, relire la liste et vérifier que chaque point a son tag.** Ne jamais ajouter une ambiance ou un élément qu'il n'a pas demandé (ex. « ciel rouge ») sans le dire et demander.
- **Être franc** : si une demande ne marchera pas avec l'outil (le texte ne sait pas faire, la carte graphique ne suffit pas, le checkpoint est la vraie limite), le dire tout de suite avec la meilleure alternative, au lieu d'essayer pour lui faire plaisir.

## 1. Le matériel (fixe)

- HP Victus 15, **RTX 4050 Laptop 6 Go**, 16 Go de RAM (souvent pleine : faire fermer les autres applications).
- ComfyUI Desktop. Dossiers : `%LOCALAPPDATA%\Comfy-Desktop\ComfyUI-Shared\models\` → `checkpoints`, `loras`, `controlnet`. Images produites : `...\ComfyUI-Shared\output`.
- Modèle : un checkpoint **Illustrious** (6,46 Go) + des LoRA Illustrious.
- ControlNet : **ControlNetXL « 2vXpSwA7 anytest_v4 »** (Civitai). Il prend directement une image ou un croquis, **sans préprocesseur**. **Attention : il ne copie pas que la pose** mais aussi les contours, la coiffure et un peu le type de trait de la référence (la coiffure de Gojo est devenue une tête en flammes). Pour copier **uniquement la pose** : OpenPose (squelette, extension à installer). Toujours le dire à Ayoub.
- Vidéo (Wan) : pas sur ce PC, sur une carte louée.
- **Toujours sur secteur** : sur batterie, le PC a planté (écran « Votre PC a rencontré un problème ») au premier essai ControlNet. Avec ControlNet : `taille_du_lot` (batch) **1**, Chrome fermé.
- Faire **Ctrl + S** dès qu'un bloc est ajouté : après le plantage, ComfyUI n'a rien rouvert et le workflow était perdu.
- Au démarrage, l'appli s'ouvre sur un accueil (« Welcome ») : attendre la fin de « Starting… » puis cliquer sur la carte **ComfyUI**. Ne pas lancer de mise à jour en pleine séance.

## 2. Compatibilité d'un fichier avant téléchargement

Sur la page Civitai, vérifier :
1. **Base Model = Illustrious** (ou NoobAI). Refuser SDXL 1.0 d'origine, Pony, Flux, Krea, Z-Image, Qwen, Anima.
2. **VRAM « rec » ≤ 8 Go** pour un checkpoint.
3. Type : **Checkpoint** (2 à 7 Go) → `checkpoints` ; **LoRA** (10 à 300 Mo) → `loras` ; ControlNet → `controlnet`.
4. Pour un LoRA : noter ses **mots déclencheurs** (*trigger words*) et sa **force conseillée**.
5. **Pas de vol ciblé** (décision d'Ayoub, 2 décembre) : refuser tout checkpoint, LoRA ou prompt qui vise **un artiste précis** (« style de Miura / Inoue », nom d'artiste dans le prompt, même mélangé). Accepté : un checkpoint général, appris sur beaucoup d'artistes sans en cibler un. But : **une seule patte pour tous les personnages** (même checkpoint, mêmes réglages, mêmes mots de style), plus tard verrouillée par un LoRA entraîné sur les images validées par Ayoub (et ses dessins).

## 3. Les règles artistiques du jeu (à respecter dans chaque prompt)

- Style **anime / manga**. « Seinen » = **le trait seulement** (proportions adultes, visages durs et détaillés, trait net et précis) ; le reste reste **fini, propre et en couleur**. Ne jamais traduire « seinen » par `hatching`, `sketch` ou `thick lineart` (rendu de brouillon). Jamais photo, 3D ou peinture.
- **Recette du checkpoint d'abord** : avant le premier prompt avec un checkpoint, **demander à Ayoub** sa page Civitai (mots de qualité, négatif et réglages conseillés) et partir de là. Ne pas deviner.
- Si un mot de la demande est ambigu (« seinen », « sombre »…), **demander** ce qu'il veut dire avant de le traduire en tags.
- Format **paysage 16:9** pour les cartes d'attaque (1344 × 768). Garder le **bas de l'image assez simple** : la bande avec le nom de l'attaque se pose dessus.
- Le personnage est **statique ou saisi sur un coup net**, jamais en mouvement flou, jamais simplement planté de face : une vraie posture avec de la **prestance**.
- On doit **lire son caractère** (domination, folie, supériorité). Pour les personnages sombres : image sombre, ombres, visage en partie caché ; le personnage peut être petit pour montrer l'ampleur de ce qu'il a fait.
- Chaque personnage a **un pouvoir** (tableau dans `docs/PERSONNAGES.md`) : c'est l'effet autour de lui.
- Animation prévue : le personnage est **en couleur**, puis tout passe **en noir et blanc** (encre) pendant l'attaque. Penser à produire les deux versions avec la même graine.
- Corps et gore : silhouettes ou ombres, pas de blessures détaillées.

## 4. Construire le prompt positif

Tags Danbooru séparés par des virgules, **dans cet ordre** (le début pèse plus) :

```
[qualité], [nombre], [identité et physique], [tenue], [pose], [expression et regard], [cadrage], [pouvoir / effet], [décor], [éclairage et ambiance], [style], [mots déclencheurs du LoRA]
```

- Qualité : `masterpiece, best quality, amazing quality`
- Nombre : `1boy, solo` (ou `1boy, 1other` avec un adversaire)
- **Un tag = une idée concrète et visible.** Pas de phrases abstraites (« he decided to bury 400 000 men ») : traduire en éléments visibles (`mass grave, skeletons, standing at the edge, looking down, calm expression`).
- Pondérer seulement l'essentiel : `(face in shadow:1.3)`, `(fire:0.8)`. Rester entre 0,6 et 1,5 ; au plus 3 ou 4 mots pondérés.
- Le texte est lu par paquets de **75 jetons** (*tokens*), pas 75 mots : un tag fait 1 à 10 jetons et chaque virgule compte. Viser **un seul paquet** : environ 25 à 30 tags courts. Au-delà, un 2e paquet est créé et pèse moins.
  - Chaque paquet est lu **séparément** : les mots d'un paquet ne se relient pas à ceux de l'autre (barbe sur le mauvais visage, feu sur l'épée), et le 2e pèse moins. Pour gagner de la place : (1) écrire court, **un seul mot fort par idée** (pas `dark, night, deep shadows, high contrast` à la fois) ; (2) laisser la pose à ControlNet et le style au LoRA ; (3) si un personnage demande beaucoup de détails, **2 paquets voulus** avec le bloc **Conditionnement (Concat)** (*Conditioning Concat*) : paquet 1 = personnage entier, paquet 2 = décor, lumière, style.
- Quand ControlNet impose une pose, **décrire la même pose** dans le texte.

**Banque de tags utiles**

| Intention | Tags |
|---|---|
| Domination, supériorité | `from below, low angle, looking down, looking at viewer, arrogant, contemptuous, smug, menacing, intimidating, overwhelming presence` |
| Échelle | `giant, tiny figure in foreground, from behind, scale contrast, wide shot` |
| Visage caché | `face in shadow, shaded face, hair over eyes, glowing eyes` |
| Postures | `arms spread, palms up, open hands, raising one arm, pointing up, arms crossed, sitting on throne, legs apart, leaning back, hand on chin, sword planted in ground, kneeling on one knee` |
| Coup net | `mid-swing, sword raised overhead, after slash, slash effect` |
| Encre manga (version N&B) | `monochrome, greyscale, ink, lineart, hatching, crosshatching, screentone, high contrast` |
| Ambiance sombre | `dark, night, fog, dramatic lighting, rim light, backlighting, deep shadows` |
| Effets | feu `fire, flames, embers` · glace `ice, frost, ice crystals` · vent `wind, swirling wind, dust` · foudre `lightning, electricity, sparks` · ronces `thorns, thorny vines` · sang `blood, blood pool` · ombre `darkness, black smoke, shadow tendrils` · aura `aura, dark aura` · lumière `light rays, holy light` · débris `debris, floating rocks, cracked ground` |

## 5. Le prompt négatif

Base (toujours) :
```
worst quality, low quality, blurry, bad anatomy, bad hands, extra fingers, text, watermark, signature
```
Ajouts selon le besoin :
- moins « IA » : `3d, realistic, photo, glossy, smooth shading`
- pas de lettres : `sound effects, katakana, speech bubble`
- pas de nudité : `nsfw, nude`
- pas de personnage féminin parasite : `1girl`
- version noir et blanc : `color` ; version couleur : `monochrome, greyscale`
- personnage trop souriant : `smile`

## 6. Réglages

| Bloc | Réglage | Valeur |
|---|---|---|
| Image latente vide (*Empty Latent Image*) | taille | 1344 × 768 (paysage) ; 768 × 1344 (vertical) ; `batch_size` 4 pour comparer |
| KSampler | steps | 30 (à 20, le dessin est bâclé) |
| KSampler | cfg | 5 (4,5 à 6) |
| KSampler | sampler / scheduler | dpmpp_2m / karras (plus net) ; euler_ancestral / normal (plus doux) |
| KSampler | control_after_generate | **fixed** dès qu'une image est bonne |
| Charger LoRA (*Load LoRA*) | strength_model / strength_clip | 0,6 à 0,8 |
| Appliquer ControlNet (*Apply ControlNet*) | strength | 0,7 à 0,9 (anytest) ; jusqu'à 1,2 si la pose n'est pas suivie ; > 1,5 = défauts |
| Appliquer ControlNet | start_percent / end_percent | 0 / 0,6 à 0,8 (la pose est fixée au début, le modèle finit les détails) |

## 7. ControlNet : brancher et utiliser (à guider étape par étape)

Branchement à décrire **un bloc à la fois** :
1. Double-clic dans le vide → chercher **Charger le modèle ControlNet** (*Load ControlNet Model*) → choisir anytest_v4.
2. Double-clic → **Charger une image** (*Load Image*) → choisir l'image de référence ou le croquis.
3. Double-clic → **Appliquer ControlNet** (*Apply ControlNet*).
4. Relier : texte positif → `positive` ; texte négatif → `negative` ; modèle ControlNet → `control_net` ; image → `image` ; sortie VAE du checkpoint → `vae` (si l'entrée existe).
5. Relier les sorties `positive` / `negative` d'Appliquer ControlNet aux entrées `positive` / `negative` du KSampler (à la place des anciens fils).
6. Image de référence : même orientation que l'image voulue. Sinon ComfyUI coupe le haut et le bas. Pour une image en hauteur, ajouter entre « Charger image » et « Appliquer ControlNet » le bloc **« Rembourrage d'image pour la peinture extérieure »** (*Pad Image for Outpainting*, chercher « pad »). En français, l'ordre des cases est **gauche, haut, droite, bas**. Ajout de chaque côté = (hauteur × 1,75 − largeur) / 2 (ex. 736 × 1224 → 704 à gauche et 704 à droite).
7. L'entrée `vae` d'Appliquer ControlNet reste **vide** avec anytest (SDXL).

**Leçons de la carte d'Hannibal (pose de Gojo, 1er décembre)** :
- ControlNet recopie aussi la **silhouette des cheveux** de la référence (pointes de Gojo, puis tête en flammes). Avec end_percent **0,5**, la pose reste et la tête est redessinée librement.
- Des tags de feu près du personnage le transforment en **démon** ou en torche. Mettre le feu « in background », pondérer `(fire:0.8)`, et en négatif `fire on head, flaming hair, burning body` et `demon, horns, wings, red skin, glowing eyes`.
- Un objet que le modèle ne connaît pas (falcata) : le **décrire** (`short curved sword planted in ground beside him`) et interdire les autres (`longsword, katana, multiple swords`).
- « Ruines, temple, colonnes » donne des cathédrales : décrire une **rue de ville romaine** (`roman houses, red tile roofs, stone arches`) et interdire `cathedral, church, gothic`.
- `face in shadow` efface tout le visage ; `shadow over eyes` garde un visage menaçant.
- **Ne pas tout corriger d'un coup** : en retirant le feu et l'ombre, la nuit et la menace sont parties aussi. Garder les tags d'ambiance (`night, red sky, dark, high contrast`) et `(daylight, blue sky:1.4)` en négatif.
- Le visage d'anime générique et le dessin « pas fini » viennent du checkpoint : la solution est la deuxième passe (hires fix) et un LoRA de style ou de détails, pas le texte.

Si la pose n'est pas respectée : monter strength (0,9 → 1,1), ou end_percent (0,8 → 1). Si l'image est raide, copie trop la référence ou perd le style : baisser end_percent (0,5), ou strength (0,6).

## 8. La méthode (toujours la proposer)

1. Générer 4 images (`batch_size` 4) → garder la meilleure.
2. Figer sa graine (`control_after_generate` = fixed).
3. **Changer une seule chose** par essai, et dire laquelle.
4. Version noir et blanc : même graine, remplacer les tags de couleur par ceux de l'encre.
5. Enregistrer le workflow qui marche (Fichier → Enregistrer) et le réutiliser pour toutes les cartes.

## 9. Diagnostic rapide

| Problème | Correction |
|---|---|
| « Ça fait IA », trop lisse | négatif `3d, realistic, glossy, smooth shading` ; positif `ink, lineart, hatching` ; cfg plus bas (4,5) ; LoRA de style |
| Mauvaise pose | ControlNet (le texte seul ne suffit pas) ; décrire la même pose dans le texte |
| Lettres ou onomatopées | négatif `text, sound effects, katakana, speech bubble` |
| Pas assez effrayant | `dark, deep shadows, face in shadow, menacing` ; personnage plus petit, décor plus présent |
| Image déformée ou brûlée | cfg trop haut, LoRA trop fort (> 1), ControlNet > 1,5 |
| Image fade ou floue | cfg trop bas, trop peu de steps |
| Pas en paysage | Image latente vide 1344 × 768 |
| Image noire ou erreur de mémoire | fermer les autres applications, `batch_size` 1, éviter plus de 2 LoRA |
| Le LoRA n'a pas d'effet | vérifier sa famille (Illustrious) et ses mots déclencheurs |

## 10. Format de réponse quand on donne un prompt

1. Les changements de réglage, s'il y en a (un bloc à la fois si l'utilisateur débute).
2. Le prompt positif dans un bloc de code.
3. Le prompt négatif dans un bloc de code.
4. Une phrase : ce qu'on teste avec cet essai et ce qu'on changera ensuite selon le résultat.
