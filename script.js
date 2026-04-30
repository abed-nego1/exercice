/*EXERCICE 1

class personne {
    constructor(nom, age){
        this.Nom=nom
        this.Age=age
    } 
    
    nameAge(){
        console.log(`${this.Nom}, ${this.Age}`);
        
    }

}
const nouveauPeople= new personne("isac", 50)
nouveauPeople.nameAge()*/


//EXERCICE 2
/*
class Rectangle{
    constructor(largeur, hauteur){
        this.largeur=largeur ?? null
        this.hauteur=hauteur ?? null
    }

    calculerSurface(){
        let surface= this.hauteur * this.largeur
        console.log(surface);
        
        
    }
    calculerSuperficie (){
        let surface = (this.largeur + this.hauteur)*2
        console.log(surface+"m2");
        
    }

}
const nouveauTerrain= new Rectangle(50,35)
nouveauTerrain.calculerSurface()
nouveauTerrain.calculerSuperficie()*/

//EXERCICE 3

/*class CompteBancaire{
    #solde
    constructor(solde){
        this.#solde= solde
    }
    depot(montant){
        if(montant>0){
            const solde= montant + this.#solde
            console.log(`solde actuel ${solde}` );
            
        }return
    }
    retirer(montant){
        if(montant>this.#solde){
            console.log("solde insuffisant")
        }else{
            const solde= this.#solde - montant
            console.log(`retrait effectuer avec succes. nouveau solde ${solde}`);
            
        }return
    }
    get VoirSolde(){
        const monsolde= this.#solde
        return monsolde
    }
}
const cmpt= new CompteBancaire(45000)
cmpt.depot(10000)
cmpt.retirer(2000)
console.log(cmpt.VoirSolde)
*/

//EXERCICE4
/*
class Animal{
    constructor(nom){
        this.nom=nom
    }
    paler(nom){
        
        console.log(`Bonjour, je suis un animal et plus precisement ${nom} `);
    }
}


class chat extends Animal{
    parlerChat(chat){
        console.log(`je suis un chat`);
        

    }
}

const animal = new Animal(chat)
animal.paler("chien")
const cate = new chat()
cate.parlerChat()
*/

//EXERCICE 5

class Etudiant{
    constructor(nom, moyenne){
        this.nom= nom
        this.moyenne= moyenne
    }
    
    estAdmis(){
        if(this.moyenne>=10){
            return true
        }else{
            return false
        }
    }
}
const etudiants = [
    new Etudiant("Alice", 14),
    new Etudiant("Bob", 8),
    new Etudiant("Carlos", 10),
    new Etudiant("Diana", 6),
    new Etudiant("Emma", 12),
]
etudiants.forEach(function(etudiant) {
    if (etudiant.estAdmis()) {
        console.log(etudiant.nom + " - Moyenne : " + etudiant.moyenne);
    }
})
