# Instagram, Qui ne me suit pas en retour ? by Zheeyr.

Un petit script JavaScript pour afficher les comptes Instagram que tu suis **mais qui ne te suivent pas en retour**.

✅ **Lecture seule** : aucun abonnement ou désabonnement automatique.  
✅ Pas de mot de passe demandé, pas d'application à installer.  
✅ Pas d'envoi des listes à un service tiers : les requêtes se font directement vers Instagram.

## 🚀 Utilisation

1. Ouvre [Instagram](https://www.instagram.com/) sur **ordinateur** et connecte-toi.
2. Appuie sur **F12** (ou ouvre les outils de développement), puis va dans l'onglet **Console**.
3. Ouvre le fichier `script.js` et copie tout son contenu.
4. Colle le code dans la console, puis appuie sur **Entrée**. (Certains navigateurs demandent d'abord d'autoriser le collage.) si c'est le cas, entre "allow pasting" puis recopie dans la console le code (:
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

n'hésitez pas à star le repo :) 
problème? @zheeyr sur twitter:)
