//uma versão que tava estudando outros métodos de fazer, como usei o if naquele, nesse usando apenas um objeto

class myHero{
    constructor(nome, idade, tipo){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    }

    atacar(){
        const ataques = {
            mago: "magia",
            guerreiro: "espada",
            monge: "artes marciais",
            ninja: "shuriken"
            // A chave do objeto sendo o "mago" e o valor a "magia" por exemplo
        };
        let ataque = ataques[this.tipo]
        //o tipo que entra como chave no objeto para dar o resultado

        if(!ataque){
            // o "!" para caso não exista valor para a variavel ataque
            console.log("O tipo do Herói não existe!!!")
            return
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`)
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