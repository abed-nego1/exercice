//exo1

class student {
    $
    constructor(name, age) {
        this.studentName = name;
        this.StudentAge = age;
    }

    presentation() {
        console.log(`je m'appelle ${this.studentName} et j'ai ${this.StudentAge} ans `);

    }
}

//exo2

/*class Rectangle{
    constructor (largeur,hauteur) {
        this.l_rectangle = largeur
        this.h_rectangle = hauteur
    }

    calculerSurface (){
        console.log(`la surface de votre rectangle est ${this.l_rectangle*this.h_rectangle}`);
        
    }

    calculerPerimetre (){
        console.log(`le perimtre de votre rectangle est ${2*(this.l_rectangle+this.h_rectangle)}`);
        
    }
}*/

//exo3

/*class compteBancaire{ #solde_cli;
    constructor (solde){
        this.#solde_cli = solde;
    }

    get soldes() {
        return this.#solde_cli
    }

    depot(montant){
        this.#solde_cli = this.#solde_cli + montant
        console.log(`vous venez d'effectuer un depot de ${montant}.votre nouveau solde est de ${this.#solde_cli} fcfa`);
    }

    retrait (montant){
        if (montant>this.#solde_cli) {
            console.log(`votre solde est inssufisants`);
            
        }else{
            this.#solde_cli=this.#solde_cli - montant;
            console.log(`retrait d'un montant de ${montant} fcfa effectué avec succès.Votre nouveau soldes actuels est de ${this.#solde_cli} fcfa`);
            
        }
    }

}

const compte = new compteBancaire (1000)
console.log(`votre solde actuel est de ${compte.soldes} fcfa`);
compte.depot(50)
compte.retrait(100)*/


//exo4

/*class Animals {
    constructor (nom) {
        this.animals_nom = nom;
    }

    parler () {
        console.log(`je m'appelle ${this.animals_nom} ,j'aime le poisson.`);
    }
}

class chat extends Animals{
    parler () {
        console.log(`je m'appelle ${this.animals_nom} ,j'aime le poisson.`);
    }
}
const nouveau_animal = new chat("tyna")
nouveau_animal.parler()*/

//exo5

/*class etudiant {
    constructor (nom,note_1,note_2,note_3){
        this.etudiantNom = nom
        this.etudiant_note1 = note_1
        this.etudiant_note2 = note_2
        this.etudiant_note3 = note_3

    }

    Moyenne () {
        return ((this.etudiant_note1+this.etudiant_note2+this.etudiant_note3)/3);
        
    }

    estAdmis () {
        if (this.Moyenne() >= 10) {
            console.log(`L'etudiant ${this.etudiantNom} est admis`);
        }else {
            console.log(`L'etudiant ${this.etudiantNom} a échouée`);
            
        }
    }
}

const nouveau_eleve = [new etudiant("Moriac",14,16,17),new etudiant ("chabrole",20,14,17)]
nouveau_eleve.forEach(etudiant => {
    if (etudiant.Moyenne() >= 10) {
        etudiant.estAdmis();
    }
});*/

//exo6

/*class Produit {
    constructor(id, nom, prix, stock) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
        this.stock = stock;
    }

    vendre(qte) {
        this.stock = this.stock - qte;
        console.log(`Vous venez de vendre ${qte} du produit ${this.nom}. Le stock restant : ${this.stock}`);
    }

    reapprovisionner(qte) {
        this.stock = this.stock + qte;
        console.log(`Vous venez de réapprovisionner ${qte} du produit ${this.nom},Le nouveau stock : ${this.stock}`);
    }
}
class Inventaire {
    constructor() {
        this.list_produit = [];
    }

    ajouterProduit(produit) {
        this.list_produit.push(produit);
        console.log(`Le produit ${produit.nom} a été ajouté`);
    }

    supprimerProduit(nom) {
        this.list_produit = this.list_produit.filter(produit => produit.nom !== nom);
        console.log(`Le produit ${nom} a ete  supprimé `);
    }

    afficherStockTotal() {
        this.list_produit.forEach(produit => {
            console.log(`Le produit ${produit.nom} a pour stock ${produit.stock}`);
        });
    }
}



const inventair_1 = new Inventaire();

const pro_1 = new Produit(1, "Banana", 250, 5000);
const pro_2 = new Produit(2, "Banano", 150, 4000); 


inventair_1.ajouterProduit(pro_1); 
inventair_1.ajouterProduit(pro_2);


inventair_1.afficherStockTotal();

pro_1.vendre(500);

pro_2.reapprovisionner(1000);

inventair_1.afficherStockTotal();*/

//exo7

/*class Forme {
    aire () {
        console.log(`la formule de l'aire est :`);
    }
}

class Rectangle extends Forme {
    constructor (largeur,hauteur) {
        super()
        this.l_rectangle = largeur
        this.h_rectangle = hauteur
    }

    aire () {
        return this.l_rectangle*this.h_rectangle
    }

}

class Cercle extends Forme {
    constructor (rayon) {
        super()
        this.r_cercle = rayon
    }
    
    aire () {
        return Math.PI * this.r_cercle * this.r_cercle
    }
}

const rectangle_1 = new Rectangle(5,10);
const cercle_1 = new Cercle(7);

console.log(`l'aire du rectangle est de ${rectangle_1.aire()}`);
console.log(`l'aire du cercle est de ${cercle_1.aire()}`);*/

//exo8

/*class Configuration{
    constructor(){
        if (Configuration.instance) {
            return Configuration.instance;
        }
        this.langue = "français";

        Configuration.instance = this;
    }
}

const config1 = new Configuration();
const config2 = new Configuration();

console.log(config1 === config2);*/


//exo9

/*class Utilisateur {
    constructor(nom,email){
        this.nom = nom
        this.email = email
    }
    afficherInfo (){
        console.log (`Le nom de l'utilisteur est ${this.nom} est son email est ${this.email}`)

    }
}

class Admin extends Utilisateur{
    constructor (nom,email){
        super(nom,email)
        this.list_Utilisateur = []
    }
    ajouterUtilisateur (utilisateur){
        this.list_Utilisateur.push(utilisateur)
        console.log(`l'utilisateur ${utilisateur.nom} a ete ajouter`);
        
    }
    
    supprimerUtilisateur (nom){
        this.list_Utilisateur = this.list_Utilisateur.filter(utilisateur => utilisateur.nom !==nom)
        console.log(`l'utilisateur ${nom} a ete supprimée`);
        
    }
}

class Client extends Utilisateur {
    constructor(nom, email) {
        super(nom, email);
    }

    passerCommande(produit) {
        console.log(`${this.nom} a passé la commande ${produit} `);
    }
}


const uti = new Client("sedjro","hounyegle@gamil.com")
const uti2 = new Client("chabrole","bana@.gmail")
const admin = new Admin("Moriac","hounyegle@gamil.com")

admin.ajouterUtilisateur(uti)
admin.ajouterUtilisateur(uti2)

admin.supprimerUtilisateur("sedjro")

admin.afficherInfo()

uti2.passerCommande("banana")*/

//exo10

/*class Chambre {
    constructor(numero, prix, disponible) {
        this.numero = numero
        this.prix = prix
        this.disponible = true
    }

}

class Reservation {
    constructor(client, chambre, date) {
        this.client = client
        this.chambre = chambre
        this.date = date
    }

}
class Hotel {
    constructor() {
        this.liste_chambre = []
        this.reservation = []

    }

    reserverChambre(client, chambre, date) {
        if (chambre.disponible) {
            chambre.disponible = false;
            this.reservation.push(new Reservation(client, chambre, date));
        } else {
            console.log(`la chambre ${chambre.numero} n'est pas disponible pour la date ${date}`);
        }
        ;
    }

    annulerReservation(client, chambre, date) {
        const reservationIndex = this.reservation.findIndex(reservation => reservation.client === client && reservation.chambre === chambre && reservation.date === date);
        if (reservationIndex !== -1) {
            this.reservation.splice(reservationIndex, 1);
            chambre.disponible = true;
            console.log(`la reservation de la chambre ${chambre.numero} pour le client ${client} a été annulée`);
        } else {
            console.log(`aucune reservation trouvée pour le client ${client} dans la chambre ${chambre.numero} à la date ${date}`);
        }
    }

    afficherChambreDisponible(date) {
        const chambresDisponibles = this.liste_chambre.filter(chambre => chambre.disponible);
        if (chambresDisponibles.length > 0) {
            console.log(`les chambres disponibles pour la date ${date} sont :`);
            chambresDisponibles.forEach(chambre => {
                console.log(`chambre numero ${chambre.numero} avec un prix de ${chambre.prix} fcfa`);
            });
        } else {
            console.log(`aucune chambre disponible pour la date ${date}`);
        }


}
}

    const hotel = new Hotel();
    const chambre1 = new Chambre(101, 5000, true);
    const chambre2 = new Chambre(102, 7000, true);
    const chambre3 = new Chambre(103, 6000, true);

    hotel.liste_chambre.push(chambre1, chambre2, chambre3);
    
    hotel.reserverChambre("Moriac", chambre1, "2024-07-01");
    hotel.reserverChambre("chabrole", chambre2, "2024-07-01");
    hotel.afficherChambreDisponible("2024-07-01");
    hotel.annulerReservation("Moriac", chambre1, "2024-07-01");
    hotel.afficherChambreDisponible("2024-07-01");*/

//exo11
/*class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }

        this.events[event].push(callback);
    }

    emit(event, data) {
        if (this.events[event]) {
            this.events[event].forEach(callback => {
                callback(data);
            });
        }
    }
}


const fun = new EventEmitter();

fun.on("message", function(data) {
    console.log(`fun reçoit : ${data}`);
});

fun.on("message", (data) => {
    console.log(`fun_2 reçoit : ${data}`);
});

fun.on("message", (data) => {
    console.log(`fun_3 reçoit : ${data}`);
});

fun.emit("message", "dont worry be happy");*/


//Exo12

/*class TodoModel {
    constructor() {
        this.taches = [];
        this.nextId = 1;
    }

    ajouterTache(titre) {
        const tache = {
            id: this.nextId++,
            titre: titre,
            terminee: false
        };
        this.taches.push(tache);
        return tache;
    }

    supprimerTache(id) {
        this.taches = this.taches.filter(t => t.id !== id);
    }

    terminerTache(id) {
        const tache = this.taches.find(t => t.id === id);
        if (tache) {
            tache.terminee = true;
        }
    }

    getTaches() {
        return this.taches;
    }
}


class TodoVue {
    afficherTaches(taches) {
        console.log("=== Liste des tâches ===");
        if (taches.length === 0) {
            console.log("Aucune tâche !");
            return;
        }
        taches.forEach(tache => {
            const statut = tache.terminee ? "" : "";
            console.log(`${statut} [${tache.id}] ${tache.titre}`);
        });
    }

    afficherMessage(message) {
        console.log(`→ ${message}`);
    }
}


class TodoControleur {
    constructor() {
        this.model = new TodoModel();
        this.vue = new TodoVue();
    }

    ajouter(titre) {
        this.model.ajouterTache(titre);
        this.vue.afficherMessage(`"${titre}" ajoutée `);
        this.vue.afficherTaches(this.model.getTaches());
    }

    supprimer(id) {
        this.model.supprimerTache(id);
        this.vue.afficherMessage(`Tâche ${id} supprimée `);
        this.vue.afficherTaches(this.model.getTaches());
    }

    terminer(id) {
        this.model.terminerTache(id);
        this.vue.afficherMessage(`Tâche ${id} terminée `);
        this.vue.afficherTaches(this.model.getTaches());
    }
}


const todo = new TodoControleur();

todo.ajouter("Faire les courses");


todo.ajouter("Apprendre JavaScript");


todo.ajouter("Faire du sport");


todo.terminer(1);

todo.supprimer(2);*/


//exo13

/*class Produit {
    constructor(id, nom, prix) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
    }
}


class Utilisateur {
    constructor(nom, email) {
        this.nom = nom;
        this.email = email;
    }
}



class Panier {
    constructor(utilisateur) {
        this.utilisateur = utilisateur;
        this.articles = [];
        this.coupon = null;
        this.TVA = 0.18;
    }


    ajouterProduit(produit, quantite) {
        const articleExistant = this.articles.find(a => a.produit.id === produit.id);
        if (articleExistant) {
            articleExistant.quantite += quantite;
        } else {
            this.articles.push({ produit, quantite });
        }
        console.log(`${produit.nom} x${quantite} ajouté au panier `);
    }


    calculerSousTotal() {
        return this.articles.reduce((total, article) => {
            return total + (article.produit.prix * article.quantite);
        }, 0);
    }


    appliquerCoupon(code) {
        const coupons = {
            "PROMO10": 0.10, /
            "PROMO20": 0.20, 
            "PROMO50": 0.50  
        };

        if (coupons[code]) {
            this.coupon = coupons[code];
            console.log(`Coupon ${code} appliqué → ${coupons[code] * 100}% de réduction `);
        } else {
            console.log(`Coupon ${code} invalide `);
        }
    }


    calculerTVA() {
        return this.calculerSousTotal() * this.TVA;
    }


    calculerTotal() {
        let total = this.calculerSousTotal();
        if (this.coupon) {
            total = total - (total * this.coupon);
        }
        total = total + this.calculerTVA();
        return total;
    }


    genererFacture() {
        console.log("---------------------------");
        console.log("         FACTURE             ");
        console.log("----------------------------");
        console.log(`Client : ${this.utilisateur.nom}`);
        console.log(`Email  : ${this.utilisateur.email}`);
        console.log("-----------------------------");
        console.log("Articles :");
        this.articles.forEach(article => {
            console.log(`  ${article.produit.nom} x${article.quantite} → ${article.produit.prix * article.quantite} FCFA`);
        });
        console.log("-----------------------------");
        console.log(`Sous-total : ${this.calculerSousTotal()} FCFA`);
        if (this.coupon) {
            console.log(`Réduction  : -${this.coupon * 100}%`);
        }
        console.log(`TVA (18%)  : ${this.calculerTVA().toFixed(2)} FCFA`);
        console.log(`TOTAL      : ${this.calculerTotal().toFixed(2)} FCFA`);
        console.log("-----------------------------");
    }


    sauvegarderPanier() {
        localStorage.setItem('panier', JSON.stringify(this.articles));
        console.log("Panier sauvegardé ");
    }
}


const utilisateur = new Utilisateur("Moriac", "moriac@gmail.com");
const panier = new Panier(utilisateur);
const p1 = new Produit(1, "Téléphone", 150000);
const p2 = new Produit(2, "Écouteurs", 25000);
const p3 = new Produit(3, "Chargeur", 10000);
panier.ajouterProduit(p1, 1);
panier.ajouterProduit(p2, 2);
panier.ajouterProduit(p3, 3);
panier.appliquerCoupon();
panier.appliquerCoupon();
panier.genererFacture();
panier.sauvegarderPanier();*/
