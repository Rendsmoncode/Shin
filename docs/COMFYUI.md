# ComfyUI : obtenir exactement l'image voulue

Guide pratique (le skill `comfyui-prompts` applique ces règles quand Claude rédige un prompt) pour générer les visuels du jeu (cartes d'attaque spéciale, portraits) avec ComfyUI sur le PC d'Ayoub (HP Victus, RTX 4050 6 Go, modèle Illustrious + LoRA).

Dossiers (ComfyUI Desktop) : `%LOCALAPPDATA%\Comfy-Desktop\ComfyUI-Shared\models\` → `checkpoints`, `loras`, `controlnet`. Les images sortent dans `...\ComfyUI-Shared\output`.

## 1. Le principe à retenir

**Le texte seul ne garantit jamais la pose ni la composition.** Il décrit *quoi* dessiner, pas *où* ni *comment exactement*. Pour un résultat précis, on combine :

| Ce qu'on veut contrôler | Outil |
|---|---|
| Sujet, ambiance, style, éléments | Le texte (prompt) |
| Style d'un artiste ou d'un manga | Un LoRA de style |
| **Pose exacte, composition, cadrage** | **ControlNet** (on lui donne une image ou un croquis) |
| Garder le même visage ou personnage d'une image à l'autre | IPAdapter, ou un LoRA du personnage |
| Corriger une zone ratée (main, visage) | Inpainting (on repeint seulement cette zone) |
| Netteté et détails | Agrandissement en deux passes (hires fix / upscale) |

## 2. Écrire le texte pour un modèle Illustrious

Illustrious a appris avec les **tags du site Danbooru** : il comprend mieux une liste de mots-clés séparés par des virgules qu'une phrase. Les versions récentes acceptent un mélange tags + phrases courtes.

**Ordre conseillé** (ce qui est au début pèse plus) :
1. qualité : `masterpiece, best quality, amazing quality`
2. nombre de personnages : `1boy, solo`
3. sujet et physique : `muscular, beard, crested helmet, carthaginian armor`
4. pose et expression : `standing, arms spread, palms up, face in shadow, smug`
5. cadrage : `from below, full body, wide shot`
6. effet / pouvoir : `fire, flames, embers, aura`
7. décor : `burning city, dark sky`
8. style : `monochrome, ink, lineart, hatching, high contrast` (ou les mots déclencheurs du LoRA)

**Mots utiles pour nos cartes :**
- prestance, domination : `from below, low angle, looking down, menacing, intimidating, overwhelming presence, arrogant, contemptuous`
- visage dans l'ombre : `face in shadow, shaded face, glowing eyes, hair over eyes`
- échelle : `tiny figure in foreground, from behind, scale contrast, giant`
- encre manga : `monochrome, greyscale, ink, lineart, hatching, screentone, high contrast`

**Renforcer ou affaiblir un mot :** `(face in shadow:1.3)` le renforce, `(fire:0.7)` l'atténue. Rester entre 0.6 et 1.5. Raccourci : sélectionner un mot puis **Ctrl + flèche haut / bas**.

**Texte négatif (ce qu'on ne veut pas)** : garder une base courte, puis ajouter seulement ce qui pose problème.
- base : `worst quality, low quality, blurry, bad anatomy, bad hands, text, watermark, signature`
- selon le cas : `3d, realistic, photo, glossy` (moins « IA ») · `sound effects, katakana, speech bubble` (pas de lettres japonaises) · `nsfw, nude, 1girl` · `color` (pour forcer le noir et blanc)

## 3. Les réglages de départ

| Réglage | Valeur | Remarque |
|---|---|---|
| Taille (Image latente vide) | 1344 × 768 | paysage 16:9 ; 768 × 1344 pour du vertical |
| steps | 28 à 30 | au-delà, peu de gain |
| cfg | 5 (entre 4,5 et 6) | trop haut = image dure et « IA », trop bas = flou et fade |
| sampler | euler_ancestral | |
| scheduler | normal (ou karras) | |
| LoRA de style | force 0,6 à 0,8 | trop fort = image déformée |
| batch_size | 4 | 4 versions à la fois, puis on garde la meilleure |

## 4. La méthode de travail (la plus importante)

1. **Générer 4 images**, garder la meilleure.
2. **Figer la graine (seed)** de cette image : dans le KSampler, mettre `control_after_generate` sur **fixed**. Tant que la graine est figée, on retrouve la même image.
3. **Changer une seule chose à la fois** (un mot, la force du LoRA, le cfg) et relancer. On voit tout de suite l'effet du changement.
4. Quand la composition est bonne : **agrandir** (upscale) puis **corriger** les zones ratées (inpainting).
5. **Enregistrer le workflow** (Fichier → Enregistrer) pour réutiliser exactement les mêmes réglages sur les autres cartes : même style d'un personnage à l'autre.

## 5. Copier une pose exacte : ControlNet

C'est l'outil qui manquait pour reproduire la pose d'Escanor ou celle du croquis d'Hannibal.

- Modèle choisi : **ControlNetXL « 2vXpSwA7 anytest_v4 »** (Civitai), dans `models\controlnet`. Il accepte directement une image ou un croquis, sans préparation. **Il ne copie pas que la pose** : aussi les contours, la coiffure et un peu le trait de la référence. Pour la pose seule : OpenPose.
- Branchement : `Charger une image` → `Appliquer ControlNet` (entre le texte et le KSampler) avec `Charger le modèle ControlNet`.
- **strength** : 0,7 à 0,9 au départ, jusqu'à 1,2 si la pose n'est pas suivie ; au-delà de 1,5, défauts dans l'image.
- **start_percent** 0 et **end_percent** : 0,6 à 0,8 (ControlNet guide le début du dessin, puis laisse le modèle finir les détails : rendu plus naturel).
- Le texte doit **décrire la même pose** que l'image (`raising one arm, from below`…), sinon les deux se contredisent.
- Variante plus précise pour les corps : OpenPose (demande d'installer un préprocesseur, à voir plus tard).

## 6. Où on en est (carte d'Hannibal, 1er décembre)

**Cahier des charges (demandes d'Ayoub, à vérifier avant chaque prompt) :**
- Hannibal humain, musclé, méditerranéen (peau mate, barbe noire), pas un démon ; il **marche** ; pose bras ouverts paumes vers le haut (référence Gojo).
- Visage sombre (dans l'ombre), aura menaçante, terrifiante, supériorité totale.
- **Une seule** épée, carthaginoise (falcata), **plantée au sol** à côté de lui : il l'a lâchée pour massacrer à mains nues.
- Rome en extérieur : rue et bâtiments romains ordinaires (pas de monuments connus obligatoires, **pas de cathédrales**), ville ravagée par les flammes et par son passage.
- Ambiance sombre, de nuit. **Pas tout rouge** (le « ciel rouge » venait de Claude, pas d'Ayoub).
- Style anime / manga seinen, dessin fini et détaillé, format paysage.

- Workflow : modèle SDXL simple + ControlNet anytest (pose de Gojo bras ouverts, image élargie en paysage), strength 0,8, end_percent 0,5, batch 1.
- Obtenu : un humain dans la bonne pose, une rue romaine. Manque : la menace, le dessin fini, l'épée carthaginoise.
- Déjà en place : steps 30, dpmpp_2m (le dessin reste bâclé malgré ça). Checkpoint Amanatsu gardé tant que la deuxième passe n'a pas été testée.
- **Prochaine séance** : (1) vérifier scheduler karras et cfg 5,5 ; (2) deuxième passe (agrandir puis repasser, hires fix) ; (3) LoRA de style seinen ou de détails (Ayoub envoie la liste de ses LoRA) ; (4) l'épée par inpainting.

## 7. Plus tard

- **IPAdapter** : donner une image de référence pour garder le même visage ou le même style sur toutes les cartes d'un personnage.
- **Prompt régional** : décrire séparément la gauche et la droite de l'image (ex. Hannibal à gauche, l'ennemi minuscule à droite). Demande une extension.
- **Wan (vidéo)** : animer l'image finale (passage couleur → noir et blanc). Sur une carte louée, 6 Go ne suffisent pas.

## Sources

- [ComfyUI — exemple ControlNet (doc officielle)](https://docs.comfy.org/tutorials/controlnet/controlnet)
- [ComfyUI — bloc Apply ControlNet](https://docs.comfy.org/built-in-nodes/ControlNetApply)
- [Guide ControlNet ComfyUI (Mintlify)](https://www.mintlify.com/Comfy-Org/ComfyUI/guides/controlnet)

- [Bex — Prompting 101 / Illustrious guide](https://bextoper.github.io/bex-s-Stable-Diffusion-and-Illustrious-Guide/illustrious_guide)
- [Comprehensive Guide of Illustrious XL (Tensor.art)](https://tensor.art/articles/831123524065191393)
- [Arctenox — simple prompt guide for Illustrious (Civitai)](https://civitai.com/articles/23210)
- [Booru-style tagging for SDXL anime models](https://techtactician.com/booru-style-tagging-sdxl-anime-prompts-guide/)
- [ComfyUI docs — text prompts et pondération](https://blenderneko.github.io/ComfyUI-docs/Interface/Textprompts/)
- [comfyui-prompt-control (BREAK, prompts régionaux)](https://comfy.icu/extension/asagi4__comfyui-prompt-control)
- [Workflow Illustrious avec ControlNet, IPAdapter, détailleurs (Civitai)](https://civitai.com/models/2184644)
