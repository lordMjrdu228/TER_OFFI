# Évaluation de l'Avancement : Projet TER WIDO

## État des Lieux (Objectif et Froid)

Basé sur l'analyse du code source (`node.js`, `parseur.js`, `public/`) et des exigences du sujet (`Sujet_TER_33_WIDO.txt`), voici l'état d'avancement réel du projet au **1er avril 2026**.

### 📊 Score Global d'Avancement : **30%**

Le projet dispose d'une base solide pour l'analyse des requêtes, mais le "moteur" (l'exécution réelle et l'optimisation) est encore au stade embryonnaire.

---

## Détail par Composante

| Composante | Avancement | État Actuel | Lacunes Majeures |
| :--- | :---: | :--- | :--- |
| **Analyseur (Parser)** | **80%** | Gère les expressions complexes (`ET`, `OU`, parenthèses). | Relations négatives (`NOT`) et dépendances multi-variables complexes. |
| **Interface Web** | **40%** | Serveur Express fonctionnel, interface de test basique. | Résultats simulés/statiques (AST), pas de rendu des données JDM. |
| **Intégration API JDM** | **5%** | Routes identifiées, brouillon d'appel Axios en commentaire. | Aucun appel réel intégré dans le flux d'exécution. |
| **Système de Cache** | **0%** | **Absent.** | Exigence critique du professeur : cache disque basé sur MD5 de l'URL. |
| **Heuristiques / Optimisation** | **10%** | Ébauche de tri par score dans le frontend (`script_ter.js`). | Doit être déplacé/implémenté dans le moteur (côté serveur). |
| **Résolution multi-variables** | **0%** | Non commencé. | Algorithme d'intersection de listes d'ID non implémenté. |

---

## Analyse de la "Ligne Actuelle"

### Points Positifs
- **Le choix de Node.js/Express** est pertinent et aligné avec les discussions.
- **La structure de l'AST** (Arbre de Décision) produite par `parseur.js` est propre et permet d'implémenter les heuristiques facilement.
- **L'utilisation d'un dictionnaire optimisé** (`relations_wido_optimized.json`) montre une bonne anticipation des besoins en métadonnées (types d'ID, scores de contrainte).

### ⚠️ Points de Vigilance (Alerte Rouge)
- **Le Cache est manquant** : Le professeur Lafourcade a insisté lourdement ("faites le cache immédiatement"). C'est une priorité absolue pour la prochaine étape.
- **Architecture Frontend vs Backend** : Une partie de la logique de tri (heuristique) se trouve actuellement dans `script_ter.js`. Pour un "moteur de recherche" robuste, cette intelligence doit résider côté serveur pour gérer efficacement les gros volumes de données (intersections de listes de 300k+ éléments).
- **L'Exécution est "Bloquée"** : Le fichier `node.js` contient un `return` prématuré (ligne 41) qui empêche tout test d'appel API réel.

---

## Recommandations pour la suite

1. **Implémenter le cache MD5 immédiatement** dans `node.js` (utiliser `crypto` pour le MD5 et `fs` pour le stockage).
2. **Débloquer le flux d'exécution** : Remplacer le `return` par l'appel réel à l'API et la logique d'intersection.
3. **Moteur d'intersection** : Créer une fonction capable de croiser les résultats des clauses (en commençant par la plus petite comme recommandé).
