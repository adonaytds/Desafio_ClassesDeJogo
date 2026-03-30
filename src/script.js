class myHero{
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar(){
        let ataque = " "
        if(this.tipo === "mago"){
            ataque = "magia"
        } else if(this.tipo === "guerreiro"){
            ataque = "espada"
        } else if(this.tipo === "monge"){
            ataque = "artes marciais"
        } else if(this.tipo === "ninja"){
            ataque = "shuriken"
        }else{
            console.log("O tipo do Herói não existe!!!")
            return
            //Coloquei o return para que caso o heroi não fosse de uma das classes pedidas não desse continuidade ao algoritmo
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }

}

let acaoturno1 = new myHero("Adonay","21","mago")
let acaoturno2 = new myHero("Felipe","23","guerreiro")
let acaoturno3 = new myHero("Rodolfo","20","monge")
let acaoturno4 = new myHero("Afonso","27","ninja")
let acaoturno5 = new myHero("Carlos","31","ladrão")

acaoturno1.atacar()
acaoturno2.atacar()
acaoturno3.atacar()
acaoturno4.atacar()
acaoturno5.atacar()