//exo1

/*class student {
    $
    constructor(name, age) {
        this.studentName = name;
        this.StudentAge = age;
    }

    presentation() {
        console.log(`je m'appelle ${this.studentName} et j'ai ${this.StudentAge} ans `);

    }
}*/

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

class etudiant {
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
});
