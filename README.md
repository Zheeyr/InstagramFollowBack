# Instagram, Qui ne me suit pas en retour ? by Zheeyr.

Un petit script JavaScript pour afficher les comptes Instagram que tu suis **mais qui ne te suivent pas en retour**.

✅ **Lecture seule** : aucun abonnement ou désabonnement automatique.  
✅ Pas de mot de passe demandé, pas d'application à installer.  
✅ Pas d'envoi des listes à un service tiers : les requêtes se font directement vers Instagram.

## 🚀 Utilisation

1. Ouvre [Instagram](https://www.instagram.com/) sur **ordinateur** et connecte-toi.
2. Appuie sur **F12** (ou ouvre les outils de développement), puis va dans l'onglet **Console**.
3. Ouvre le fichier `script.js` et copie tout son contenu.
4. Colle le code dans la console, puis appuie sur **Entrée**. Si ton navigateur bloque le collage, tape `allow pasting` si c'est ce qu'il te demande, puis recolle le code dans la console (:
5. Attends la fin de l'analyse pour voir la liste des comptes qui ne te suivent pas en retour.

Tu peux **rechercher un pseudo**, **copier la liste** ou l'**exporter en CSV**.

## 🔒 Sécurité et limites

- Le script envoie uniquement des requêtes **GET** à `www.instagram.com` pour lire les listes d'abonnés et d'abonnements.
- Il ne contient **aucune fonction de désabonnement**.
- Il n'enregistre pas les listes dans le stockage permanent du navigateur.
- Si l'analyse échoue ou si une liste est incomplète, le script **n'affiche pas de résultat partiel**.

⚠️ Ce projet **n'est pas affilié à Instagram ou Meta**. Il utilise des endpoints web non officiels qui peuvent changer ou être limités. Même en lecture seule, Instagram peut temporairement bloquer les requêtes.

**Ne colle jamais du code dans ta console sans l'avoir vérifié.**

## 📄 Fichier

- `script.js` — script principal.

N'hésitez pas à star le repo :)  
Un problème ? **@zheeyr** sur Twitter :)

---

# English 🇬🇧

A small JavaScript script to find the Instagram accounts **you follow but that don't follow you back**.

✅ **Read-only**: no automatic follows or unfollows.  
✅ No password needed, nothing to install.  
✅ No sending your lists to third-party services: requests go straight to Instagram.

## 🚀 How to use

1. Open [Instagram](https://www.instagram.com/) on your **computer** and log in.
2. Press **F12** (or open Developer Tools), then go to **Console**.
3. Open `script.js` and copy the whole file.
4. Paste it into the console and press **Enter**. If your browser blocks pasting, type `allow pasting` if that's what it asks for, then paste the script again (:
5. Wait for the scan to finish. You'll see the accounts that don't follow you back.

You can **search for a username**, **copy the list** or **export it as CSV**.

## 🔒 Safety & limitations

- The script only makes **GET** requests to `www.instagram.com` to read your followers and following lists.
- **No unfollow feature**.
- Your lists aren't saved in your browser's permanent storage.
- If something fails or the scan is incomplete, it **won't show partial results**.

⚠️ This project is **not affiliated with Instagram or Meta**. It uses unofficial web endpoints that may change or get rate-limited. Instagram might temporarily block requests, even if the script is read-only.

**Don't paste random code into your console without checking it first.**

## 📄 File

- `script.js` — the main script.

Feel free to star the repo :)  
Got a problem? **@zheeyr** on Twitter :)
