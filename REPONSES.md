# Q1
 Gestion du thème sombre
L'état du thème sombre est géré dans le composant App grâce à useState, avec une valeur initiale false.

Lorsque l'utilisateur clique sur le bouton, la fonction basculerTheme() inverse la valeur de sombre avec setSombre(!sombre). React met ensuite à jour l'affichage. Si sombre vaut true, la classe CSS sombre est ajoutée au site et le thème sombre apparaît.

# Q2
La méthode map() parcourt le tableau plantes. À chaque passage, elle reçoit un objet représentant une plante, appelé plante.

La fonction retourne un élément JSX correspondant à la carte de cette plante. Au final, map() retourne un nouveau tableau contenant les cartes de toutes les plantes.

# Q3 

La propriété key permet à React d'identifier chaque élément de manière unique grâce à son identifiant plante.id.

L'objet LIBELLES permet de transformer les valeurs de difficulté en textes lisibles. Par exemple, "intermediaire" devient "Intermédiaire".

Enfin, la couleur de chaque plante est récupérée avec plante.couleur et appliquée comme couleur de fond avec backgroundColor.

# Q4

App
│
├── Header
│   ├── Logo
│   ├── Menu
│   └── Actions
│
├── Hero
│
├── Boutique
│   ├── Entête boutique
│   ├── Outils 
│   └── Produits
│       ├── CartePlante
│       ├── CartePlante
│       ├── CartePlante
│       └── ... (10 cartes)
│
├── Panier
│
└── Footer



Composant   Props                                  Rôle
App         Aucune                             Composant principal
Header    sombre,onBasculerTheme                Afficher le thème et déclencher son changement
Hero        Aucune                               Afficher la présentation
CartePlante  plante                              Afficher les informations d'une plante
Footer       Aucune                               Afficher le pied de page


Pourquoi garder l'état du thème dans App ?
Parce que App est le composant parent de Header et du reste du site. Il doit pouvoir transmettre la valeur du thème et la fonction qui permet de le modifier.

C'est le principe de transmission des données d'un parent vers un enfant avec les props.


### les tâches que nous avons fait

## Partie 2

### julienne :
 N2 ,N4, N6
 
### Arvin: 
N1,N3,N5

## Partie 3

## julienne : 
F1,F2

## Arvin : 
F3,F4
