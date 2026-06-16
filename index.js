class Heroi {

    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {

        let ataque = "";

        switch (this.tipo) {
            case "mago":
                ataque = "bola de fogo";
                break;

            case "guerreiro":
                ataque = "espada";
                break;

            case "monge":
                ataque = "kung fu";
                break;

            case "ninja":
                ataque = "katana";
                break;
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

const heroi = new Heroi("Fabiano", 47, "monge");
heroi.atacar();