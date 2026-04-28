// import outils node.js

const express = require('express'); // intermédiaire avec le navigateur
const cors = require('cors'); // CORS = un système de sécurité nous permettant de contourner l'erreur CORS, c'est lui qui discute avec le serv
const axios = require('axios'); // Outil qui va aller chercher les infos
const sift = require('sift'); // Sift =  outil de tri mathématique hyper pratique pour filtrer des données facilement, utilisable comme tamis pour les résultats de l'API
const path = require('path'); // chemin
const serveurWeb = express();
serveurWeb.use(cors()); // CORS laisse passer les requêtes (plus d'erreurs)


serveurWeb.use(express.static('public')); // chemin du front

// la page principale "/", on envoie HTML
serveurWeb.get('/', (requeteNavigateur, reponseServeur) => {
    reponseServeur.sendFile(path.join(__dirname, 'public', 'index_ter.html'));
});

// dés qu'il y a une recherche 
serveurWeb.get('/recherche', async (requeteNavigateur, reponseServeur) => {
    // 1. On lit et récupère la vraie question envoyée par l'utilisateur depuis la barre de recherche du navigateur
    let questionUtilisateur = requeteNavigateur.query.q;

    // console.log permet d'afficher des messages dans le terminal noir pour qu'on puisse enquêter.
    console.log("Un utilisateur vient de lancer cette recherche :", questionUtilisateur);

    try {
        // LE PARSER
        // import de l'algo de traduction (parser.js)
        const { creerArbreDeDecision } = require('./parseur');

        // On donne la question brute au "parseur" pour qu'il la transforme en un arbre logique
        let arbreLogique = creerArbreDeDecision(questionUtilisateur);

        console.log("-> Succès ! Le cerveau a compris la logique. Voici le dessin de l'arbre en mémoire :");
        // Affichage de l'arbre dans la console du terminal , si oui = tout marche
        console.dir(arbreLogique, { depth: null, colors: true }); // réponse colorés (mieux visible)

        // on renvoie l'arbre directement à la page web pour prouver qu'il a bien été généré par notre algo
        // La fonction "return" fait en sorte que Node.js s'arrête ici et ne lis pas la suite (hypothèse pour étape 3)
        return reponseServeur.json({
            info: "Le moteur a découpé la requête, le graphe de variables est dans la console Node.js !",
            graphe_de_variables: arbreLogique
        });

        /* 
           ATTENTION : 
           Toute la suite en-dessous ne s'exécute pas encore grâce au "return" d'au-dessus.
           C'est le brouillon des étapes 3 à 8 (Interroger JeuxDeMots et manipuler l'API) 
           que l'on laisse ici en pause pour la suite projet car pas sur de l'idée
            */

        /*
        // Démonstration théorique de la suite
        let unMotExemple = "mammifere"; 
        
        // appel API avec mot test
        let adresseApiJeuxDeMots = `https://jdm-api.demo.lirmm.fr/v0/relations/to/${unMotExemple}`;
        
        // Axios va obtenir les données
        let reponseBruteApi = await axios.get(adresseApiJeuxDeMots);
        
        // on isole et extrait tous les mots (les "nodes") qu'il nous a renvoyés
        let listeDeTousLesMots = reponseBruteApi.data.nodes;

        // On crée une liste vide pour faire le futur tri mathématique (via un Filtre, surement sift.js) si besoin
        let listeDesMotsFiltres = listeDeTousLesMots; 

        // Exemple : si l'utilisateur voulait que le mot commence obligatoirement par deux lettres
        let unFiltreExemple = "ch";
        if (unFiltreExemple !== "") {
            // Sift serait utilisé ici, On lui donne une regex : commence par (^) les lettres choisies, ignorons les majuscules ("i")
            let regleDeTri = { name: { $regex: "^" + unFiltreExemple, $options: "i" } };
            // Et le résultat triés ci dessous
            listeDesMotsFiltres = listeDeTousLesMots.filter(sift(regleDeTri));
        }

        // la commande "map()" enleve l'id et le reste pour l'afficher proprement en front
        let resultatFinalNettoye = listeDesMotsFiltres.map(element => element.name);

        console.log("-> Terminé : " + resultatFinalNettoye.length + " mots trouvés");
        reponseServeur.json({ resultats: resultatFinalNettoye });
        */

    } catch (erreurTechnique) {
        // S'il y a un problème, catch affiche l'erreur
        console.log("Erreur :", erreurTechnique.message);
        reponseServeur.status(500).json({ erreur: "il y a un dysfonctionnement" });
    }
});

const PORTE_ENTREE = process.env.PORT || 3000; // possibilité de la changer 
//rs
// ".listen" ecoute sur le dit port
serveurWeb.listen(PORTE_ENTREE, () => {
    console.log(`Le serveur est allumé et écoute en sur la porte numéro ${PORTE_ENTREE} !`);
    console.log(`Pour tester le projet, ouvrez un navigateur web et tapez : http://localhost:${PORTE_ENTREE}`);
});