# SAE4-01-Front

## Présentation du Projet

Ce projet fait partie de la SAE4-01 et consiste à développer une interface utilisateur basée sur React. Cette interface exploitera une API Web développée sur ce [**dépot**](https://iut-info.univ-reims.fr/gitlab/koma0006/sae4-01-api).

## Membres de l'Équipe

- **Poizat Maxence** - poiz0002
- **Lodi Ylan** - lodi0003
- **Harish Komagan** - koma0006
- **Sepulveda Helia** - sepu0002
- **Bacharat Asael** - bach0061
- **Zerrougui Riyad** - zerr0009

## Installation et Démarrage

### Prérequis

- Node.js (version 21.7.1 ou supérieure)
- npm (version 10.9.2 ou supérieure)

### Étapes d'Installation

1. **Cloner le dépôt** :
    ```bash
    git clone https://gitlab.com/votre-depot/sae4-01-front.git
    cd sae4-01-front
    ```

2. **Installer les dépendances** :
    ```bash
    npm install
    ```

3. **Configurer les variables d'environnement** :

   Copiez le fichier [`.env.dist`](.env.dist) en `.env` à la racine du projet. Ensuite, renseignez l'URL de votre API dans la variable `API_PLATEFORM_URL`. 
   Cette URL est générée à partir du dépôt `sae4-01-api`.


4. **Démarrer l'application** :

    ```bash
    npm start
    ```

   L'application sera accessible à l'adresse **http://localhost:3000**.

## Structure du Projet

- [`src/`](src) : Contient le code source de l'application.
    - [`components/`](src/components) : Composants React réutilisables.
    - [`assets/`](src/assets) : Fichiers statiques (images, styles, etc.).
    - [`views/`](src/views) : Pages principales de l'application.
    - [`services/`](src/services) : Services pour interagir avec l'API.
    - [`data/`](src/data) : Données statiques utilisées dans l'application.
    - [`App.jsx`](src/App.jsx) : Composant principal de l'application.
    - [`main.jsx`](src/main.jsx) : Point d'entrée de l'application.
## Fonctionnalités Principales

- Interface utilisateur ergonomique et accessible.
- Interaction avec l'API Web pour récupérer et manipuler les données.
- Authentification et gestion des utilisateurs.
- Composants réutilisables et bien structurés.
