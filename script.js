document.addEventListener('DOMContentLoaded', function() {
    
    // 1. BANCO DE DADOS
    const bancoQuestoes = {
        portugues: [
            "Escreva o plural das seguintes palavras: Canal, Farol e Jornal.",
            "Identifique o adjetivo na frase: 'A escola é um lugar maravilhoso'.",
            "Separe as sílabas das palavras: 'Computador', 'Alegria' e 'Lápis'.",
            "Crie uma frase criativa utilizando um ponto de exclamação (!).",
            "Escreva o antônimo de: Grande, Rápido e Forte.",
            "Sublinhe o substantivo na frase: 'O gato correu para o jardim'.",
            "Passe para o feminino: 'O professor, o aluno e o mestre'.",
            "Escreva 3 palavras que rimam com a palavra 'Coração'.",
            "Coloque em ordem alfabética: Bola, Amor, Dado, Casa, Escola.",
            "Complete a frase com 'M' ou 'N': O ca__po está muito bonito."
        ],
        matematica: [
            "Resolva a operação: {n1} + {n2} = _______",
            "Se você tem {n3} lápis e perde {n1}, com quantos você fica?",
            "Qual é o dobro de {n1} e o triplo de {n2}?",
            "Resolva a subtração: {n4} - {n1} = _______",
            "Quanto é {n2} vezes 5? Calcule o resultado.",
            "Escreva por extenso o numeral: {n4}.",
            "Arme e efetue a seguinte soma: {n3} + {n2}.",
            "Se uma maçã custa {n2} reais, quanto custam 4 maçãs?",
            "Qual o sucessor e o antecessor do número {n4}?",
            "Represente a quantidade {n1} através de desenhos geométricos."
        ],
        ciencias: [
            "Quais são os três elementos que as plantas precisam para crescer?",
            "Identifique os 5 sentidos do corpo humano e suas funções.",
            "Dê um exemplo de um animal mamífero e um réptil.",
            "Onde vivem os animais aquáticos? Explique.",
            "Cite duas formas de economizarmos água no dia a dia.",
            "Quais são os três estados físicos da água?",
            "Desenhe e nomeie as partes principais de uma árvore.",
            "O que é o processo de fotossíntese (resumidamente)?",
            "Por que o Sol é importante para os seres vivos?",
            "Diferencie seres vivos de elementos não vivos."
        ]
    };

    // 2. MEMÓRIA PROCEDURAL (Guarda o que já foi usado)
    let memoriaDeUso = {
        portugues: [],
        matematica: [],
        ciencias: []
    };

    const btnGerar = document.getElementById('btn-gerar');
    const btnBaixar = document.getElementById('btn-baixar');
    const folhaRender = document.getElementById('folha-render');
    const materiaSelect = document.getElementById('materia');
    const turmaSelect = document.getElementById('turma');
    const qtdInput = document.getElementById('quantidade');

    // 3. MOTOR DE EMBARALHAMENTO
    function embaralhar(array) {
        let lista = [...array];
        for (let i = lista.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [lista[i], lista[j]] = [lista[j], lista[i]];
        }
        return lista;
    }

    // 4. LÓGICA DE SELEÇÃO SEM REPETIÇÃO
    function obterQuestoesProcedurais(materia, quantidade) {
        let bancoTotal = [...bancoQuestoes[materia]];
        
        // Filtra para pegar apenas o que ainda não foi usado nesta sessão
        let disponiveis = bancoTotal.filter(q => !memoriaDeUso[materia].includes(q));

        // Se o que sobrou for menor do que o solicitado, resetamos a memória daquela matéria
        if (disponiveis.length < quantidade) {
            memoriaDeUso[materia] = []; 
            disponiveis = bancoTotal;
        }

        let sorteio = embaralhar(disponiveis);
        let selecionadas = sorteio.slice(0, quantidade);

        // Registra na memória que estas foram usadas
        selecionadas.forEach(q => memoriaDeUso[materia].push(q));

        return selecionadas;
    }

    // 5. BOTÃO GERAR
    btnGerar.onclick = function() {
        const mat = materiaSelect.value;
        const turma = turmaSelect.value;
        const qtd = parseInt(qtdInput.value);

        if (!mat) return alert("Selecione uma disciplina!");

        const questoesFinais = obterQuestoesProcedurais(mat, qtd);

        let htmlFinal = `
            <div style="text-align: center; border-bottom: 4px solid #059669; margin-bottom: 40px; padding-bottom: 20px;">
                <h1 style="margin: 0; color: #064e3b; font-size: 24pt; text-transform: uppercase;">Atividade de ${mat}</h1>
                <p style="font-size: 14pt; margin: 10px 0; color: #4b5563;">Ensino Fundamental - Turma: ${turma}º ANO</p>
                <div style="text-align: left; margin-top: 35px; font-size: 12pt; line-height: 2.5;">
                    <p style="margin:0; border-bottom: 1px solid #d1d5db;"><b>ALUNO(A):</b> _________________________________________________</p>
                    <p style="margin:0;"><b>DATA:</b> ____/____/2026</p>
                </div>
            </div>
        `;

        questoesFinais.forEach((qRaw, i) => {
            let n1 = Math.floor(Math.random() * 20) + 2;
            let n2 = Math.floor(Math.random() * 10) + 1;
            let n4 = Math.floor(Math.random() * 100) + 10;
            
            let qProcessada = qRaw
                .replace(/{n1}/g, n1)
                .replace(/{n2}/g, n2)
                .replace(/{n3}/g, n1 + n2)
                .replace(/{n4}/g, n4);

            htmlFinal += `
                <div style="margin-bottom: 30px;">
                    <p style="font-size: 14pt; line-height: 1.6; margin: 0;"><b>${i + 1}.</b> ${qProcessada}</p>
                    <div style="border-bottom: 1px dashed #9ca3af; height: 25px; width: 100%;"></div>
                    ${qtd <= 6 ? '<div style="border-bottom: 1px dashed #9ca3af; height: 25px; width: 100%;"></div>' : ''}
                </div>
            `;
        });

        folhaRender.innerHTML = htmlFinal;
        folhaRender.style.display = "block";
        btnBaixar.style.display = "block";

        if (window.innerWidth < 900) {
            folhaRender.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // 6. BOTÃO BAIXAR PDF
    btnBaixar.onclick = function() {
        const originalText = btnBaixar.innerText;
        btnBaixar.innerText = "GERANDO ARQUIVO...";
        btnBaixar.disabled = true;

        html2canvas(folhaRender, { 
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff"
        }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            pdf.addImage(imgData, 'PNG', 0, 0, 210, 297);
            pdf.save(`EduGera_Atividade_${materiaSelect.value}.pdf`);

            btnBaixar.innerText = originalText;
            btnBaixar.disabled = false;
        });
    };
});
window.addEventListener('load', function() {
    const splash = document.getElementById('splash-screen');
    
    // Espera 1.5 segundos (1500ms) e adiciona a classe para sumir
    setTimeout(() => {
        splash.classList.add('hidden');
    }, 1500);
});

/**
 * MOTOR DE INTELIGÊNCIA PEDAGÓGICA - MUNDO DAS LETRAS
 * Copie e cole este bloco no final do seu arquivo script.js
 */

const MotorPedagogico = {
    // Define limites de números e lógica por ano escolar
    configurarNivel(turma) {
        const nivel = parseInt(turma);
        return {
            maxN: nivel * 20, // 1º ano até 20, 5º ano até 100
            minN: nivel === 1 ? 1 : 10,
            nomes: ["Ana", "João", "Maria", "Pedro", "Lucas", "Bia", "Katy", "Leo"],
            itens: ["maçãs", "lápis", "bolinhas", "figurinhas", "livros", "doces"]
        };
    },

    // Processa a questão com precisão de dificuldade
    processarDificuldade(textoBase, turma) {
        const config = this.configurarNivel(turma);
        
        // Geradores dinâmicos
        const n1 = Math.floor(Math.random() * config.maxN) + config.minN;
        const n2 = Math.floor(Math.random() * (config.maxN / 2)) + 1;
        const n3 = n1 + n2; // Soma
        const n4 = Math.abs(n1 - n2); // Diferença sempre positiva
        
        const nomeSorteado = config.nomes[Math.floor(Math.random() * config.nomes.length)];
        const itemSorteado = config.itens[Math.floor(Math.random() * config.itens.length)];

        // Substituição inteligente
        return textoBase
            .replace(/{n1}/g, n1)
            .replace(/{n2}/g, n2)
            .replace(/{n3}/g, n3)
            .replace(/{n4}/g, n4)
            .replace(/{nome}/g, nomeSorteado)
            .replace(/{item}/g, itemSorteado);
    }
};

// --- AJUSTE NECESSÁRIO NO SEU BOTÃO GERAR ---
// Procure a linha dentro de btnGerar.onclick onde dizia:
// let qProcessada = qRaw.replace(...)
// E substitua por:
// let qProcessada = MotorPedagogico.processarDificuldade(qRaw, turma);


/**
 * MOTOR DE ESCALONAMENTO REAL - MUNDO DAS LETRAS
 * Este bloco força o aumento de dificuldade baseado no ano escolar.
 */
const MotorDificuldadeReal = {
    gerarValores(turma) {
        const nivel = parseInt(turma);
        let config = {};

        switch(nivel) {
            case 1: // 1º Ano: Números até 10, palavras curtas
                config = { n1: rand(1, 10), n2: rand(1, 5), mult: 2, complex: "simples" };
                break;
            case 2: // 2º Ano: Números até 50, dezenas exatas
                config = { n1: rand(10, 50), n2: rand(1, 20), mult: 5, complex: "intermediaria" };
                break;
            case 3: // 3º Ano: Centenas e multiplicação básica
                config = { n1: rand(50, 150), n2: rand(10, 50), mult: 10, complex: "desafio" };
                break;
            case 4: // 4º Ano: Números até 500 e problemas de lógica
                config = { n1: rand(100, 500), n2: rand(50, 100), mult: 15, complex: "avançada" };
                break;
            case 5: // 5º Ano: Números até 1000 e interpretação complexa
                config = { n1: rand(500, 1000), n2: rand(100, 500), mult: 25, complex: "expert" };
                break;
        }
        return config;
    },

    aplicar(textoBase, turma) {
        const c = this.gerarValores(turma);
        const nomes = ["Ana", "João", "Maria", "Pedro", "Lucas", "Bia", "Katy", "Leo"];
        const itens = ["maçãs", "lápis", "bolinhas", "figurinhas", "livros", "chocolates"];
        
        // Sorteios dinâmicos
        const n1 = c.n1;
        const n2 = c.n2;
        const n3 = n1 + n2;
        const n4 = Math.abs(n1 - n2);
        const nome = nomes[Math.floor(Math.random() * nomes.length)];
        const item = itens[Math.floor(Math.random() * itens.length)];

        // Aqui a mágica: Se for 4º ou 5º ano, o texto da pergunta ganha um "toque" mais difícil
        let textoFinal = textoBase
            .replace(/{n1}/g, n1)
            .replace(/{n2}/g, n2)
            .replace(/{n3}/g, n3)
            .replace(/{n4}/g, n4)
            .replace(/{nome}/g, nome)
            .replace(/{item}/g, item);

        if (parseInt(turma) >= 4) {
            textoFinal = textoFinal.replace("Quanto é", "Calcule o valor exato de");
            textoFinal = textoFinal.replace("Resolva", "Analise o problema e resolva");
        }

        return textoFinal;
    }
};

// Função auxiliar de número randômico
function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * COMO ATUALIZAR O SEU BTN-GERAR:
 * Dentro do loop que cria as questões, substitua a linha da qProcessada por:
 * let qProcessada = MotorDificuldadeReal.aplicar(qRaw, turma);
 */