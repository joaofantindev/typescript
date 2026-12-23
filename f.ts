import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

// 1. Definição da classe Pessoa com tipagem estática
class Pessoa {
  nome: string;
  idade: number;

  constructor(nome: string, idade: number) {
    this.nome = nome;
    this.idade = idade;
  }

  apresentar(): string {
    return `${this.nome} (${this.idade} anos)`;
  }
}

async function main(): Promise<void> {
  // Cria a interface de leitura do terminal
  const rl = readline.createInterface({ input, output });

  try {
    // 2. Array dinâmico tipado para aceitar apenas instâncias de Pessoa
    const pessoas: Pessoa[] = [];

    const qtdTexto: string = await rl.question("Quantas pessoas deseja cadastrar? ");
    const quantidade: number = Number(qtdTexto);

    if (isNaN(quantidade) || quantidade <= 0) {
      console.log("Por favor, digite um número válido maior que zero.");
      return;
    }

    // 3. Loop para preencher o array
    for (let i = 0; i < quantidade; i++) {
      console.log(`\n--- Pessoa ${i + 1} de ${quantidade} ---`);
      const nome: string = await rl.question("Nome: ");
      const idadeTexto: string = await rl.question("Idade: ");
      const idade: number = Number(idadeTexto);

      // Instancia o objeto e adiciona no array dinâmico
      const novaPessoa = new Pessoa(nome.trim(), isNaN(idade) ? 0 : idade);
      pessoas.push(novaPessoa);
    }

    // 4. Exibe os resultados cadastrados
    console.log("\n=== Lista de Pessoas Cadastradas ===");
    for (const p of pessoas) {
      console.log(`- ${p.apresentar()}`);
    }
  } finally {
    // Fecha o leitor do terminal para o programa encerrar
    rl.close();
  }
}

main();
