// =========================================================================
// 1. CARREGAMENTO DOS SPRITES E ARQUIVOS VISUAIS
// =========================================================================
const imgAreia = new Image(); imgAreia.src = "imagens/areia.png";
const imgMar = new Image(); imgMar.src = "imagens/mar.png";
const imgJogador = new Image(); imgJogador.src = "imagens/jogador.png";
const imgPeixe = new Image(); imgPeixe.src = "imagens/peixe.png";
const imgFogo = new Image(); imgFogo.src = "imagens/fogueira.png";
const imgNPC = new Image(); imgNPC.src = "imagens/npc.png";


// =========================================================================
// 2. ELEMENTOS DA INTERFACE HTML (HUD)
// =========================================================================
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const txtDia = document.getElementById("txtDia");
const txtNivel = document.getElementById("txtNivel");
const txtXP = document.getElementById("txtXP");
const txtMaxXP = document.getElementById("txtMaxXP");
const menuIscasUI = document.getElementById("janelaIscas");
const menuDiarioUI = document.getElementById("janelaDiario");
const txtTotalGeralPeixes = document.getElementById("txtTotalGeralPeixes");
const txtOuro = document.getElementById("txtOuro");
const menuTxtOuro = document.getElementById("menuTxtOuro");
const menuNPCUI = document.getElementById("janelaNPC");
const menuEquipUI = document.getElementById("janelaEquipamentos");
const equipTxtOuro = document.getElementById("equipTxtOuro");

const INVENTARIO_UI = {
    x: 20,
    y: canvas.height - 86,
    slot: 44,
    gap: 8,
    total: 10
};
const HUD_TOPO_GAP = 10;
const HUD_TOPO_Y = 18;

const RELOGIO_UI = {
    largura: 250,
    altura: 56,
    x: canvas.width - 250 - 20,
    y: HUD_TOPO_Y
};

const DIARIO_UI = {
    x: RELOGIO_UI.x - HUD_TOPO_GAP - 52,
    y: HUD_TOPO_Y,
    largura: 52,
    altura: 52
};

const EQUIP_UI = {
    x: DIARIO_UI.x - HUD_TOPO_GAP - 52,
    y: HUD_TOPO_Y,
    largura: 52,
    altura: 52
};

const ISCA_UI = {
    x: EQUIP_UI.x - HUD_TOPO_GAP - 112,
    y: HUD_TOPO_Y,
    largura: 112,
    altura: 52
};

// =========================================================================
// 3. CONFIGURAÇÕES DO MUNDO GIGANTE E CÂMERA
// =========================================================================
const LARGURA_MUNDO = 3000;
const ALTURA_MUNDO = 2000;
const divisaMar = LARGURA_MUNDO / 2; // Mar ocupa a metade esquerda (até X:1500)

const camera = { x: 0, y: 0 };

const player = { 
    x: 2250, y: 1000, 
    size: 24, speed: 4, 
    color: "#ff7675" 
};
const npcJorge = {
    x: 1800, // Fica na areia, perto da divisa do mar (1500)
    y: 900,
    size: 28,
    color: "#9b59b6" // Roxo
};

const coqueiros = [
    { x: 1710, y: 540, cocosDisponiveis: 3, maxCocos: 3, tempoRespawn: 20000, proximoRespawn: 0 },
    { x: 1960, y: 690, cocosDisponiveis: 2, maxCocos: 2, tempoRespawn: 18000, proximoRespawn: 0 },
    { x: 2330, y: 610, cocosDisponiveis: 3, maxCocos: 3, tempoRespawn: 22000, proximoRespawn: 0 },
    { x: 2620, y: 930, cocosDisponiveis: 2, maxCocos: 2, tempoRespawn: 25000, proximoRespawn: 0 }
];

const QUANTIDADE_GRAVETOS_CAMPFIRE = 5;
const MAX_GRAVETOS_NO_CHAO = 18;
const TEMPO_RESPAWN_GRAVETO = 15000;

// Tabela de preços de venda para cada uma das 8 espécies
const PRECOS_PEIXES = {
    Parati: 5, Papaterra: 10, Corvina: 18, Robalo: 30,
    Baiacu: 22, Arraia: 75, Pampo: 25, Espada: 40
};

const NIVEIS_VARA = [
    { nome: "Bambu", alcance: 3, custoProx: 40 },
    { nome: "Fibra", alcance: 5, custoProx: 90 },
    { nome: "Profissional", alcance: 7, custoProx: null }
];

const NIVEIS_LINHA = [
    { nome: "Comum", reducaoTensao: 0, custoProx: 30 },
    { nome: "Reforcada", reducaoTensao: 0.15, custoProx: 80 },
    { nome: "Premium", reducaoTensao: 0.3, custoProx: null }
];
// =========================================================================
// 4. BANCO DE DADOS DE PEIXES E ISCAS
// =========================================================================
const ESPECIES_PEIXES = [
    { nome: "Parati",     chance: 0.20, pesoPuxada: 0.15, pesoTensao: 1.0, xp: 15,  cor: "#d1d8e0", pesoMin: 0.2, pesoMax: 0.8 },
    { nome: "Papaterra",  chance: 0.20, pesoPuxada: 0.18, pesoTensao: 1.0, xp: 20,  cor: "#f7b731", pesoMin: 0.4, pesoMax: 1.5 },
    { nome: "Corvina",    chance: 0.15, pesoPuxada: 0.22, pesoTensao: 1.1, xp: 30,  cor: "#a5b1c2", pesoMin: 1.0, pesoMax: 4.5 },
    { nome: "Robalo",     chance: 0.10, pesoPuxada: 0.28, pesoTensao: 1.2, xp: 45,  cor: "#4b6584", pesoMin: 2.0, pesoMax: 12.0 },
    { nome: "Baiacu",     chance: 0.08, pesoPuxada: 0.20, pesoTensao: 1.6, xp: 35,  cor: "#26de81", pesoMin: 0.5, pesoMax: 3.0 },
    { nome: "Arraia",     chance: 0.02, pesoPuxada: 0.40, pesoTensao: 1.4, xp: 100, cor: "#a55eea", pesoMin: 5.0, pesoMax: 35.0 },
    { nome: "Pampo",      chance: 0.15, pesoPuxada: 0.24, pesoTensao: 1.1, xp: 40,  cor: "#fad390", pesoMin: 0.8, pesoMax: 4.0 },
    { nome: "Espada",     chance: 0.10, pesoPuxada: 0.32, pesoTensao: 1.3, xp: 60,  cor: "#78e08f", pesoMin: 1.5, pesoMax: 6.0 }
];

const ISCAS = [
    { nome: "Camarão", id: 0 }, { nome: "Minhoca de Praia", id: 1 },
    { nome: "Sardinha", id: 2 }, { nome: "Tatuí", id: 3 }, { nome: "Corrupto", id: 4 }
];

// =========================================================================
// 5. ESTADOS FLUTUANTES DO JOGO
// =========================================================================
const vara = { 
    isLancada: false, boiaX: 0, boiaY: 0, tempoAteMorder: 0, peixeNaLinha: false, 
    piscarBoia: false, tempoLimiteFuga: 0, deslocamentoY: 0, estaAfundada: false
};

let peixesNoMar = [];
let fogueiras = [];
let gravetosNoChao = [];
let proximoRespawnGraveto = 0;
let itensInventario = Array(10).fill(null);
itensInventario[0] = { tipo: "ferramenta", nome: "Pá", icone: "🥄", quantidade: 1 };
const maxInventario = 10;
let itemSelecionado = null;
let iscaSelecionada = ISCAS[0];

let fome = 100;
let gameOver = false;
let jogoPausado = false;
let menuIscasAberto = false;
let menuDiarioAberto = false;
const keys = {};

let modoBriga = false;
let barraCaptura = 0;
let barraTensao = 0;
let barraVitalidadePeixe = 100;
let peixeAtualNaLinha = null;

let nivel = 1;
let xpAtual = 0;
let xpNecessario = 50;

let diaAtual = 1;
let tempoInicioDia = Date.now();
const duracaoDiaMilissegundos = 120000; 
let opacidadeNoite = 0;
let tempoPausadoAcumulado = 0;
let instanteInicioPausa = null;

let moedasOuro = 0;
let menuNPCAberto = false;
let menuEquipAberto = false;
let lvlVaraAtual = 0;
let lvlLinhaAtual = 0;
let slotHoverInventario = -1;

let estatisticasPesca = {
    Parati: 0, Papaterra: 0, Corvina: 0, Robalo: 0, Baiacu: 0, Arraia: 0, Pampo: 0, Espada: 0, totalGeral: 0,
    recordes: { Parati: 0, Papaterra: 0, Corvina: 0, Robalo: 0, Baiacu: 0, Arraia: 0, Pampo: 0, Espada: 0 }
};

let trofeus = {
    robaloGigante: false,
    pescador10: false,
    pescador50: false,
    pescador100: false,
    arraiaGigante: false,
    dia10: false,
    dia100: false
};
// =========================================================================
// 6. FUNÇÕES DO INVENTÁRIO E INTERFACES VISUAIS
// =========================================================================
function atualizarInterfaceInventario() {
}

function atualizarTrofeusUI() {
    const configuracoesTrofeus = [
        { id: "trofeu_RobaloGigante", ativo: trofeus.robaloGigante, desbloqueado: "🏆 Robalo Gigante conquistado", bloqueado: "🔒 Robalo Gigante: pesque um Robalo acima de 25 kg" },
        { id: "trofeu_10Peixes", ativo: trofeus.pescador10, desbloqueado: "🏆 Pescador Iniciante conquistado", bloqueado: "🔒 Pescador Iniciante: capture 10 peixes" },
        { id: "trofeu_50Peixes", ativo: trofeus.pescador50, desbloqueado: "🏆 Pescador Experiente conquistado", bloqueado: "🔒 Pescador Experiente: capture 50 peixes" },
        { id: "trofeu_100Peixes", ativo: trofeus.pescador100, desbloqueado: "🏆 Mestre da Pesca conquistado", bloqueado: "🔒 Mestre da Pesca: capture 100 peixes" },
        { id: "trofeu_ArraiaGigante", ativo: trofeus.arraiaGigante, desbloqueado: "🏆 Arraia Lendária conquistada", bloqueado: "🔒 Arraia Lendária: capture uma Arraia de 50 kg" },
        { id: "trofeu_Dia10", ativo: trofeus.dia10, desbloqueado: "🏆 Sobrevivente conquistado", bloqueado: "🔒 Sobrevivente: chegue ao dia 10" },
        { id: "trofeu_Dia100", ativo: trofeus.dia100, desbloqueado: "🏆 Lenda da Ilha conquistada", bloqueado: "🔒 Lenda da Ilha: chegue ao dia 100" }
    ];

    configuracoesTrofeus.forEach((trofeu) => {
        const elemento = document.getElementById(trofeu.id);
        if (!elemento) return;
        elemento.innerText = trofeu.ativo ? trofeu.desbloqueado : trofeu.bloqueado;
        elemento.style.color = trofeu.ativo ? "#f1c40f" : "#95a5a6";
    });
}

function verificarTrofeus(nomeDoPeixe, pesoSorteado) {
    let mensagensTrofeu = [];
    if (!trofeus.robaloGigante && nomeDoPeixe === "Robalo" && pesoSorteado > 25) {
        trofeus.robaloGigante = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Robalo Gigante!");
    }

    if (!trofeus.arraiaGigante && nomeDoPeixe === "Arraia" && pesoSorteado >= 50) {
        trofeus.arraiaGigante = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Arraia Lendária!");
    }

    if (!trofeus.pescador10 && estatisticasPesca.totalGeral >= 10) {
        trofeus.pescador10 = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Pescador Iniciante!");
    }

    if (!trofeus.pescador50 && estatisticasPesca.totalGeral >= 50) {
        trofeus.pescador50 = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Pescador Experiente!");
    }

    if (!trofeus.pescador100 && estatisticasPesca.totalGeral >= 100) {
        trofeus.pescador100 = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Mestre da Pesca!");
    }

    atualizarTrofeusUI();
    return mensagensTrofeu;
}

function verificarTrofeusDeDia() {
    let mensagensTrofeu = [];
    if (!trofeus.dia10 && diaAtual >= 10) {
        trofeus.dia10 = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Sobrevivente!");
    }
    if (!trofeus.dia100 && diaAtual >= 100) {
        trofeus.dia100 = true;
        mensagensTrofeu.push("🏆 TROFEU DESBLOQUEADO: Lenda da Ilha!");
    }
    atualizarTrofeusUI();
    return mensagensTrofeu;
}

function definirPausaJogo(devePausar) {
    if (jogoPausado === devePausar) return;
    jogoPausado = devePausar;
    if (devePausar) {
        instanteInicioPausa = Date.now();
        return;
    }
    if (instanteInicioPausa !== null) {
        tempoPausadoAcumulado += Date.now() - instanteInicioPausa;
        instanteInicioPausa = null;
    }
}

function obterTempoDecorridoDia() {
    const referenciaAtual = jogoPausado && instanteInicioPausa !== null ? instanteInicioPausa : Date.now();
    return referenciaAtual - tempoInicioDia - tempoPausadoAcumulado;
}

function alternarMenuEquipamentos() {
    if (gameOver || modoBriga || menuIscasAberto || menuDiarioAberto || menuNPCAberto) return;
    menuEquipAberto = !menuEquipAberto;
    menuEquipUI.style.display = menuEquipAberto ? "block" : "none";
    definirPausaJogo(menuEquipAberto);
    if (menuEquipAberto) equipTxtOuro.innerText = moedasOuro;
}

function alternarMenuIscas() {
    if (gameOver || modoBriga || menuDiarioAberto || menuNPCAberto || menuEquipAberto) return;
    menuIscasAberto = !menuIscasAberto;
    menuIscasUI.style.display = menuIscasAberto ? "block" : "none";
    definirPausaJogo(menuIscasAberto);
}

function alternarMenuDiario() {
    if (gameOver || modoBriga || menuIscasAberto || menuNPCAberto || menuEquipAberto) return;
    menuDiarioAberto = !menuDiarioAberto;
    menuDiarioUI.style.display = menuDiarioAberto ? "block" : "none";
    definirPausaJogo(menuDiarioAberto);
}

function fecharMenuIscas() {
    menuIscasAberto = false;
    menuIscasUI.style.display = "none";
    definirPausaJogo(false);
}

function fecharMenuDiario() {
    menuDiarioAberto = false;
    menuDiarioUI.style.display = "none";
    definirPausaJogo(false);
}

function fecharMenuEquipamentos() {
    menuEquipAberto = false;
    menuEquipUI.style.display = "none";
    definirPausaJogo(false);
}

function obterSlotInventarioNaTela(mouseTelaX, mouseTelaY) {
    for (let i = 0; i < maxInventario; i++) {
        const slotX = INVENTARIO_UI.x + i * (INVENTARIO_UI.slot + INVENTARIO_UI.gap);
        const slotY = INVENTARIO_UI.y;
        if (
            mouseTelaX >= slotX && mouseTelaX <= slotX + INVENTARIO_UI.slot &&
            mouseTelaY >= slotY && mouseTelaY <= slotY + INVENTARIO_UI.slot
        ) {
            return i;
        }
    }
    return -1;
}

function clicarNoSlot(indice) {
    if (gameOver || jogoPausado || modoBriga) return;
    let item = itensInventario[indice];
    if (!item) { itemSelecionado = null; atualizarInterfaceInventario(); return; }

    if (item.nome === "Pá") {
        itemSelecionado = itemSelecionado === item ? null : item;
        if (vara.isLancada) { vara.isLancada = false; vara.peixeNaLinha = false; }
    } else if (item.tipo === "isca") {
        let iscaAchada = ISCAS.find(i => i.nome === item.nome);
        if (iscaAchada) {
            iscaSelecionada = iscaAchada;
            // MECÂNICA DE SOMAR: Gasta apenas 1 unidade da pilha de iscas
            item.quantidade--;
            if (item.quantidade <= 0) itensInventario[indice] = null; // Se zerou a pilha, limpa o slot
            itemSelecionado = null;
        }
    } else if (item.tipo === "comida") {
        if (fome < 100) {
            fome = Math.min(100, fome + 25); 
            // MECÂNICA DE SOMAR: Come apenas 1 peixe da pilha
            item.quantidade--;
            if (item.quantidade <= 0) itensInventario[indice] = null; // Se zerou a pilha, limpa o slot
            itemSelecionado = null;
        } else { alert("Você não está com fome!"); }
    } else if (item.tipo === "bebida") {
        if (fome < 100) {
            fome = Math.min(100, fome + 18);
            item.quantidade--;
            if (item.quantidade <= 0) itensInventario[indice] = null;
            itemSelecionado = null;
        } else { alert("Você já está bem alimentado para beber um coco agora."); }
    } else if (item.tipo === "material") {
        itemSelecionado = itemSelecionado === item ? null : item;
    }
    atualizarInterfaceInventario();
}

function criarGravetoAleatorio() {
    return {
        x: divisaMar + 80 + Math.random() * (LARGURA_MUNDO - divisaMar - 160),
        y: 80 + Math.random() * (ALTURA_MUNDO - 160),
        tamanho: 18
    };
}

function inicializarGravetos() {
    gravetosNoChao = [];
    for (let i = 0; i < MAX_GRAVETOS_NO_CHAO; i++) {
        gravetosNoChao.push(criarGravetoAleatorio());
    }
}

function contarItemNoInventario(nomeItem) {
    let quantidade = 0;
    for (let i = 1; i < maxInventario; i++) {
        if (itensInventario[i] && itensInventario[i].nome === nomeItem) {
            quantidade += itensInventario[i].quantidade;
        }
    }
    return quantidade;
}

function removerItensDoInventario(nomeItem, quantidadeNecessaria) {
    let restante = quantidadeNecessaria;
    for (let i = 1; i < maxInventario && restante > 0; i++) {
        const item = itensInventario[i];
        if (!item || item.nome !== nomeItem) continue;
        const quantidadeRemovida = Math.min(item.quantidade, restante);
        item.quantidade -= quantidadeRemovida;
        restante -= quantidadeRemovida;
        if (item.quantidade <= 0) itensInventario[i] = null;
    }
    atualizarInterfaceInventario();
    return restante === 0;
}

function tentarColetarGraveto(mouseX, mouseY) {
    for (let i = 0; i < gravetosNoChao.length; i++) {
        const graveto = gravetosNoChao[i];
        const centroX = graveto.x + graveto.tamanho / 2;
        const centroY = graveto.y + graveto.tamanho / 2;
        const distanciaClique = Math.sqrt((mouseX - centroX) ** 2 + (mouseY - centroY) ** 2);
        const distanciaJogador = Math.sqrt(((player.x + player.size / 2) - centroX) ** 2 + ((player.y + player.size / 2) - centroY) ** 2);

        if (distanciaClique <= 26) {
            if (distanciaJogador > 75) {
                alert("Chegue mais perto para pegar o graveto.");
                return true;
            }
            const conseguiuAdicionar = adicionarItemAoInventario("material", "Graveto", "🪵");
            if (!conseguiuAdicionar) {
                alert("Seu inventário está cheio!");
                return true;
            }
            gravetosNoChao.splice(i, 1);
            if (gravetosNoChao.length < MAX_GRAVETOS_NO_CHAO && proximoRespawnGraveto === 0) {
                proximoRespawnGraveto = Date.now() + TEMPO_RESPAWN_GRAVETO;
            }
            alert("Você pegou um graveto.");
            return true;
        }
    }
    return false;
}

function tentarColetarCoco(mouseX, mouseY) {
    for (let i = 0; i < coqueiros.length; i++) {
        const coqueiro = coqueiros[i];
        const troncoX = coqueiro.x + 14;
        const troncoY = coqueiro.y + 40;
        const distanciaClique = Math.sqrt((mouseX - troncoX) ** 2 + (mouseY - troncoY) ** 2);
        const distanciaJogador = Math.sqrt((player.x - troncoX) ** 2 + (player.y - troncoY) ** 2);

        if (distanciaClique <= 48) {
            if (distanciaJogador > 95) {
                alert("Chegue mais perto do coqueiro para pegar o coco.");
                return true;
            }
            if (coqueiro.cocosDisponiveis <= 0) {
                alert("Esse coqueiro está sem cocos no momento.");
                return true;
            }
            const conseguiuAdicionar = adicionarItemAoInventario("bebida", "Coco", "🥥");
            if (!conseguiuAdicionar) {
                alert("Seu inventário está cheio!");
                return true;
            }
            coqueiro.cocosDisponiveis--;
            if (coqueiro.cocosDisponiveis < coqueiro.maxCocos && coqueiro.proximoRespawn === 0) {
                coqueiro.proximoRespawn = Date.now() + coqueiro.tempoRespawn;
            }
            alert("Você pegou um coco fresco!");
            return true;
        }
    }
    return false;
}

function jogadorPertoDeCoqueiro() {
    for (let i = 0; i < coqueiros.length; i++) {
        const coqueiro = coqueiros[i];
        const troncoX = coqueiro.x + 16;
        const troncoY = coqueiro.y + 42;
        const distanciaJogador = Math.sqrt((player.x - troncoX) ** 2 + (player.y - troncoY) ** 2);
        if (distanciaJogador <= 95) return coqueiro;
    }
    return null;
}

function selecionarIscaDoMenu(indice) {
    if (indice >= 0 && indice < ISCAS.length) {
        iscaSelecionada = ISCAS[indice];
        fecharMenuIscas();
    }
}

// =========================================================================
// 7. EVENTOS DO TECLADO
// =========================================================================
window.addEventListener("keydown", (e) => {
    const tecla = e.key.toLowerCase();
    if (tecla === 'e' && !gameOver && !modoBriga) {
        alternarMenuEquipamentos();
        return;
    }
    if ((tecla === 'p' || e.key === 'Escape') && !gameOver) {
        definirPausaJogo(!jogoPausado); return;
    }
    if (tecla === 'i' && !gameOver && !modoBriga) {
        alternarMenuIscas(); return;
    }
    if (tecla === 'd' && !gameOver && !modoBriga) {
        alternarMenuDiario(); return;
    }
    if (menuIscasAberto || menuDiarioAberto || menuNPCAberto || menuEquipAberto || jogoPausado) return;

    if (menuIscasAberto && ["1", "2", "3", "4", "5"].includes(e.key)) {
        selecionarIscaDoMenu(parseInt(e.key) - 1); return;
    }
    if (menuIscasAberto || menuDiarioAberto || jogoPausado) return;

    if (/^[0-9]$/.test(tecla)) {
        clicarNoSlot(tecla === "0" ? 9 : parseInt(tecla) - 1);
        return;
    }

    keys[tecla] = true;

    if (tecla === 'f' && !gameOver && !modoBriga && player.x >= divisaMar) {
        const gravetosDisponiveis = contarItemNoInventario("Graveto");
        if (gravetosDisponiveis < QUANTIDADE_GRAVETOS_CAMPFIRE) {
            alert(`Você precisa de ${QUANTIDADE_GRAVETOS_CAMPFIRE} gravetos para montar uma fogueira.`);
            return;
        }
        if (fogueiras.some(f => f.diaCriado === diaAtual)) {
            alert("Você já montou uma fogueira hoje.");
            return;
        }
        removerItensDoInventario("Graveto", QUANTIDADE_GRAVETOS_CAMPFIRE);
        fogueiras.push({ x: player.x, y: player.y, tamanho: 30, diaCriado: diaAtual, expiraNoDia: diaAtual + 1 });
        alert("Fogueira montada. Ela vai durar até o fim do dia.");
    }
});

window.addEventListener("keyup", (e) => keys[e.key.toLowerCase()] = false);

window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseTelaX = e.clientX - rect.left;
    const mouseTelaY = e.clientY - rect.top;
    slotHoverInventario = obterSlotInventarioNaTela(mouseTelaX, mouseTelaY);
});

// =========================================================================
// 8. EVENTOS DO MOUSE (MOUSEDOWN COM CÂMERA CENTRALIZADA)
// =========================================================================
window.addEventListener("mousedown", (e) => {
    const rect = canvas.getBoundingClientRect();
    let mouseTelaX = e.clientX - rect.left;
    let mouseTelaY = e.clientY - rect.top;

    if (
        mouseTelaX >= ISCA_UI.x && mouseTelaX <= ISCA_UI.x + ISCA_UI.largura &&
        mouseTelaY >= ISCA_UI.y && mouseTelaY <= ISCA_UI.y + ISCA_UI.altura
    ) {
        alternarMenuIscas();
        return;
    }

    if (
        mouseTelaX >= EQUIP_UI.x && mouseTelaX <= EQUIP_UI.x + EQUIP_UI.largura &&
        mouseTelaY >= EQUIP_UI.y && mouseTelaY <= EQUIP_UI.y + EQUIP_UI.altura
    ) {
        alternarMenuEquipamentos();
        return;
    }

    if (
        mouseTelaX >= DIARIO_UI.x && mouseTelaX <= DIARIO_UI.x + DIARIO_UI.largura &&
        mouseTelaY >= DIARIO_UI.y && mouseTelaY <= DIARIO_UI.y + DIARIO_UI.altura
    ) {
        alternarMenuDiario();
        return;
    }

    if (gameOver || jogoPausado || menuIscasAberto || menuDiarioAberto || menuNPCAberto || menuEquipAberto) return;

    const slotClicado = obterSlotInventarioNaTela(mouseTelaX, mouseTelaY);
    if (slotClicado !== -1) {
        clicarNoSlot(slotClicado);
        return;
    }

    const mouseX = mouseTelaX + camera.x;
    const mouseY = mouseTelaY + camera.y;

    if (tentarColetarCoco(mouseX, mouseY)) return;
    if (tentarColetarGraveto(mouseX, mouseY)) return;

    if (modoBriga && peixeAtualNaLinha) {
        let multiplicadorCansaco = 0.1 + (barraVitalidadePeixe / 100) * 0.9;
        let tensaoSuavizada = peixeAtualNaLinha.pesoTensao * multiplicadorCansaco;
        let ganhoTensaoBase = Math.max(6, 12 - (nivel * 0.5)) * tensaoSuavizada; 
        // APLICA O BÔNUS DA LINHA COMPRADA: Reduz o ganho de tensão a cada clique
        let bonusLinha = NIVEIS_LINHA[lvlLinhaAtual].reducaoTensao;
        barraTensao += ganhoTensaoBase * (1 - bonusLinha);
        barraCaptura += 8 + (nivel - 1); 
        return;
    }
     if (mouseX >= npcJorge.x - 10 && mouseX <= npcJorge.x + npcJorge.size + 10 &&
        mouseY >= npcJorge.y - 10 && mouseY <= npcJorge.y + npcJorge.size + 10) {
        
        // Calcula a distância física atual entre o jogador e o NPC Jorge
        let dx = player.x - npcJorge.x;
        let dy = player.y - npcJorge.y;
        let distanciaAteNpc = Math.sqrt(dx * dx + dy * dy);

        // Bloqueia se o jogador tentar falar com o Seu Jorge estando do outro lado do mapa
        if (distanciaAteNpc > 80) {
            alert("Muito longe! Caminhe até a cabana do Seu Jorge para falar com ele.");
            return;
        }

        // Abre o mercado e congela a física do jogo
        menuNPCAberto = true;
        menuNPCUI.style.display = "block";
        definirPausaJogo(true);
        menuTxtOuro.innerText = moedasOuro; // Atualiza o ouro na janelinha
        if (vara.isLancada) { vara.isLancada = false; vara.peixeNaLinha = false; }
        return;
    }

        // =========================================================================
    // SUBSTITUA APENAS O BLOCO DA PÁ NO SEU mousedown POR ESTE CORRIGIDO:
    // =========================================================================
    if (itemSelecionado && itemSelecionado.nome === "Pá") {
        // CORREÇÃO: Descobre exatamente em qual pixel da tela o jogador está agora, 
        // mesmo que ele saia do centro perto das bordas do mapa gigante
        let playerTelaX = player.x - camera.x + (player.size / 2);
        let playerTelaY = player.y - camera.y + (player.size / 2);

        // Calcula a distância física em pixels entre o clique e os pés do jogador
        let dx = mouseTelaX - playerTelaX;
        let dy = mouseTelaY - playerTelaY;
        let distanciaDoClique = Math.sqrt(dx * dx + dy * dy);

        // Se o clique foi mais longe do que 45 pixels (cerca de 1.5 tiles de distância)
        if (distanciaDoClique > 45) {
            alert("Muito longe! Você só consegue cavar perto dos seus pés.");
            itemSelecionado = null; 
            atualizarInterfaceInventario();
            return; // Bloqueia a escavação
        }

        // Só permite cavar se o clique final no mundo for na área de areia (X >= divisaMar)
        if (mouseX >= divisaMar) {
            
            // Procura o primeiro espaço vazio (null) nos slots de 1 a 4
            let slotLivre = -1;
            for (let i = 1; i < maxInventario; i++) {
                if (itensInventario[i] === null) { slotLivre = i; break; }
            }

            if (slotLivre === -1) {
                alert("Seu inventário está cheio! Consuma ou equipe itens antes de cavar.");
                itemSelecionado = null; 
                atualizarInterfaceInventario();
                return;
            }

            // Sistema de Probabilidade da Escavação
            let r = Math.random();
            if (r < 0.50) {
                alert("Você cavou na areia quente... mas encontrou apenas conchas vazias.");
            } else {
                let nomeIsca = r < 0.85 ? "Minhoca de Praia" : "Corrupto";
                let iconeIsca = r < 0.85 ? "🪱" : "🦐";
                
                // Dispara a nossa função inteligente. Se ela retornar falso, avisa que lotou
                let conseguiuAdicionar = adicionarItemAoInventario("isca", nomeIsca, iconeIsca);
                if (conseguiuAdicionar) {
                    alert(`Sucesso! Você desenterrou um(a) ${nomeIsca}!`);
                } else {
                    alert("Seu inventário está completamente lotado! Não há espaço para novas pilhas.");
                }
            }
            itemSelecionado = null;
            return;
            }
    }
    // =========================================================================


    if (vara.isLancada) {
        if (vara.peixeNaLinha && Date.now() <= vara.tempoLimiteFuga) {
            if (vara.estaAfundada) {
                let slotLivre = -1;
                for (let i = 1; i < maxInventario; i++) { if (itensInventario[i] === null) { slotLivre = i; break; } }
                if (slotLivre !== -1) { modoBriga = true; barraCaptura = 30; barraTensao = 20; barraVitalidadePeixe = 100; }
                else { alert("Inventário cheio!"); vara.isLancada = false; vara.peixeNaLinha = false; }
            } else { alert("Puxou antes da hora!"); vara.isLancada = false; vara.peixeNaLinha = false; }
        } else if (vara.peixeNaLinha) { alert("O peixe escapou!"); vara.isLancada = false; vara.peixeNaLinha = false; }
    } else if (mouseX < divisaMar) {
        let playerTelaX = player.x - camera.x + (player.size / 2);
        let playerTelaY = player.y - camera.y + (player.size / 2);
        let dx = mouseTelaX - playerTelaX; 
        let dy = mouseTelaY - playerTelaY;
        let dist = Math.sqrt(dx * dx + dy * dy);

        // APLICA O LIMITE DA VARA ATUAL (Cada tile de alcance = 32 pixels)
        let limitePixelsDaVara = NIVEIS_VARA[lvlVaraAtual].alcance * 32;

        if (dist > limitePixelsDaVara) {
            alert(`Muito longe! Sua Vara alcança no máximo ${NIVEIS_VARA[lvlVaraAtual].alcance} tiles (${limitePixelsDaVara}px). Melhore ela abrindo os equipamentos (tecla E)!`);
            return;
        }
        vara.isLancada = true; vara.boiaX = mouseX; vara.boiaY = mouseY; vara.peixeNaLinha = false;
        vara.tempoAteMorder = Date.now() + (2000 + Math.random() * 3000);
    }
});

// =========================================================================
// 9. LAÇO DE ATUALIZAÇÃO DA LÓGICA (FUNÇÃO UPDATE)
// =========================================================================
function spawnPeixeMar() {
    if (gameOver || jogoPausado || peixesNoMar.length >= 8) return;
    peixesNoMar.push({ x: Math.random() * divisaMar, y: Math.random() * ALTURA_MUNDO, speed: 0.4 + Math.random() * 0.8, direcao: Math.random() < 0.5 ? 1 : -1, tamanho: 7 });
}
setInterval(spawnPeixeMar, 2000);

function atualizarRelogio() {
    const progressoDia = obterTempoDecorridoDia() / duracaoDiaMilissegundos;
    const minutosTotais = (360 + Math.floor(progressoDia * 48) * 30) % 1440;
    const horas = Math.floor(minutosTotais / 60).toString().padStart(2, "0");
    const minutos = (minutosTotais % 60).toString().padStart(2, "0");
    return `${horas}:${minutos}`;
}

function update() {
    if (jogoPausado || gameOver) return;

    if (obterTempoDecorridoDia() >= duracaoDiaMilissegundos) {
        diaAtual++; txtDia.innerText = diaAtual; tempoInicioDia = Date.now(); tempoPausadoAcumulado = 0;
        const mensagensTrofeuDia = verificarTrofeusDeDia();
        let mensagemNovoDia = `Começou o Dia ${diaAtual}!`;
        if (mensagensTrofeuDia.length > 0) mensagemNovoDia += `\n${mensagensTrofeuDia.join("\n")}`;
        alert(mensagemNovoDia);
    }

    let segundosPassados = obterTempoDecorridoDia() / 1000;
    if (segundosPassados < 60) opacidadeNoite = 0;
    else if (segundosPassados < 80) opacidadeNoite = ((segundosPassados - 60) / 20) * 0.65;
    else if (segundosPassados < 100) opacidadeNoite = 0.65;
    else opacidadeNoite = 0.65 - (((segundosPassados - 100) / 20) * 0.65);

    for (let i = fogueiras.length - 1; i >= 0; i--) {
        if (diaAtual >= fogueiras[i].expiraNoDia) fogueiras.splice(i, 1);
    }

    if (gravetosNoChao.length < MAX_GRAVETOS_NO_CHAO && proximoRespawnGraveto !== 0 && Date.now() >= proximoRespawnGraveto) {
        gravetosNoChao.push(criarGravetoAleatorio());
        proximoRespawnGraveto = gravetosNoChao.length < MAX_GRAVETOS_NO_CHAO ? Date.now() + TEMPO_RESPAWN_GRAVETO : 0;
    }

    coqueiros.forEach((coqueiro) => {
        if (coqueiro.cocosDisponiveis < coqueiro.maxCocos && coqueiro.proximoRespawn !== 0 && Date.now() >= coqueiro.proximoRespawn) {
            coqueiro.cocosDisponiveis++;
            coqueiro.proximoRespawn = coqueiro.cocosDisponiveis < coqueiro.maxCocos ? Date.now() + coqueiro.tempoRespawn : 0;
        }
    });

    let taxaFomeBase = 0.01;
    if (opacidadeNoite > 0.3) {
        let pertoDeFogueira = false;
        fogueiras.forEach(f => {
            let dx = (player.x + player.size/2) - (f.x + f.tamanho/2);
            let dy = (player.y + player.size/2) - (f.y + f.tamanho/2);
            if (Math.sqrt(dx * dx + dy * dy) < 90) pertoDeFogueira = true;
        });
        if (!pertoDeFogueira) taxaFomeBase = 0.02;
    }
    fome -= taxaFomeBase;
    if (fome <= 0) gameOver = true;

    if (modoBriga && peixeAtualNaLinha) {
        barraVitalidadePeixe -= 0.08; if (barraVitalidadePeixe < 0) barraVitalidadePeixe = 0;
        let mCansaco = 0.1 + (barraVitalidadePeixe / 100) * 0.9;

        barraTensao -= 0.3;
        barraCaptura -= peixeAtualNaLinha.pesoPuxada * mCansaco;

        if (barraTensao < 0) barraTensao = 0;
        if (barraCaptura < 0) barraCaptura = 0;

        vara.boiaX += Math.sin(Date.now() / 200) * (3 * peixeAtualNaLinha.pesoTensao * mCansaco);
        vara.boiaY += Math.cos(Date.now() / 150) * (2 * peixeAtualNaLinha.pesoTensao * mCansaco);
        
        if (vara.boiaX > divisaMar - 20) vara.boiaX = divisaMar - 20;
        if (vara.boiaX < 20) vara.boiaX = 20;
        if (vara.boiaY > ALTURA_MUNDO - 20) vara.boiaY = ALTURA_MUNDO - 20;
        if (vara.boiaY < 20) vara.boiaY = 20;

        vara.deslocamentoY = Math.sin(Date.now() / 100) * 5;

        if (barraTensao >= 100) { alert("A linha estourou!"); modoBriga = false; vara.isLancada = false; vara.peixeNaLinha = false; }
        if (barraCaptura <= 0) { alert("O peixe fugiu!"); modoBriga = false; vara.isLancada = false; vara.peixeNaLinha = false; }
        
if (barraCaptura >= 100) {
            // Usa a função de empilhamento para guardar o peixe (agora agrupa peixes iguais!)
            let conseguiuGuardar = adicionarItemAoInventario("comida", peixeAtualNaLinha.nome, "🐟");
            
            if (!conseguiuGuardar) {
                alert("Seu inventário está lotado! O peixe escapou de volta para a água por falta de espaço.");
                modoBriga = false; vara.isLancada = false; vara.peixeNaLinha = false;
                return;
            }

            let pesoSorteado = parseFloat((peixeAtualNaLinha.pesoMin + Math.random() * (peixeAtualNaLinha.pesoMax - peixeAtualNaLinha.pesoMin)).toFixed(2));
            xpAtual += peixeAtualNaLinha.xp;
            let msg = `Pescou um(a) ${peixeAtualNaLinha.nome} de ${pesoSorteado} kg! (+${peixeAtualNaLinha.xp} XP)`;

            let nomeDoPeixe = peixeAtualNaLinha.nome;
            estatisticasPesca[nomeDoPeixe]++; estatisticasPesca.totalGeral++;
            
            if (pesoSorteado > estatisticasPesca.recordes[nomeDoPeixe]) {
                estatisticasPesca.recordes[nomeDoPeixe] = pesoSorteado; msg += ` \n✨ RECORDE! ✨`;
                document.getElementById(`recorde_${nomeDoPeixe}`).innerText = pesoSorteado.toFixed(1);
            }
            const mensagensTrofeu = verificarTrofeus(nomeDoPeixe, pesoSorteado);
            if (mensagensTrofeu.length > 0) msg += `\n${mensagensTrofeu.join("\n")}`;
            alert(msg);
            document.getElementById(`diario_${nomeDoPeixe}`).innerText = estatisticasPesca[nomeDoPeixe];
            txtTotalGeralPeixes.innerText = estatisticasPesca.totalGeral;

            if (xpAtual >= xpNecessario) { xpAtual -= xpNecessario; nivel++; xpNecessario = nivel * 50; alert(`Level Up! Nível ${nivel}!`); }
            txtNivel.innerText = nivel; txtXP.innerText = xpAtual; txtMaxXP.innerText = xpNecessario;
            modoBriga = false; vara.isLancada = false; vara.peixeNaLinha = false;
        }
        return;
    }

    let proximoX = player.x; let proximoY = player.y;
    if (keys["w"] || keys["arrowup"]) proximoY -= player.speed;
    if (keys["s"] || keys["arrowdown"]) proximoY += player.speed;
    if (keys["a"] || keys["arrowleft"]) proximoX -= player.speed;
    if (keys["d"] || keys["arrowright"]) proximoX += player.speed;

    if (proximoX >= divisaMar && proximoX <= LARGURA_MUNDO - player.size) player.x = proximoX;
    if (proximoY >= 0 && proximoY <= ALTURA_MUNDO - player.size) player.y = proximoY;

    camera.x = player.x - canvas.width / 2;
    camera.y = player.y - canvas.height / 2;

    if (camera.x < 0) camera.x = 0;
    if (camera.y < 0) camera.y = 0;
    if (camera.x > LARGURA_MUNDO - canvas.width) camera.x = LARGURA_MUNDO - canvas.width;
    if (camera.y > ALTURA_MUNDO - canvas.height) camera.y = ALTURA_MUNDO - canvas.height;

    if ((keys["w"] || keys["s"] || keys["a"] || keys["d"]) && vara.isLancada) { vara.isLancada = false; vara.peixeNaLinha = false; }
    
    if (vara.isLancada && !vara.peixeNaLinha && Date.now() > vara.tempoAteMorder) {
        vara.peixeNaLinha = true; vara.tempoLimiteFuga = Date.now() + 5000;
        let ehNoite = opacidadeNoite > 0.3;
        let chancesAtuais = { Parati: 0.15, Papaterra: 0.15, Corvina: 0.15, Robalo: 0.15, Baiacu: 0.15, Arraia: 0.05, Pampo: 0.10, Espada: 0.10 };

        if (iscaSelecionada.nome === "Camarão") chancesAtuais = { Parati: 0.40, Papaterra: 0.05, Corvina: 0.30, Robalo: 0.05, Baiacu: 0.05, Arraia: 0.01, Pampo: 0.09, Espada: 0.05 };
        else if (iscaSelecionada.nome === "Minhoca de Praia") chancesAtuais = { Parati: 0.05, Papaterra: 0.40, Corvina: 0.05, Robalo: 0.30, Baiacu: 0.05, Arraia: 0.01, Pampo: 0.09, Espada: 0.05 };
        else if (iscaSelecionada.nome === "Corrupto") {
            if (!ehNoite) chancesAtuais = { Parati: 0.05, Papaterra: 0.15, Corvina: 0.10, Robalo: 0.10, Baiacu: 0.05, Arraia: 0.05, Pampo: 0.50, Espada: 0.00 };
            else chancesAtuais = { Parati: 0.05, Papaterra: 0.30, Corvina: 0.30, Robalo: 0.25, Baiacu: 0.03, Arraia: 0.05, Pampo: 0.02, Espada: 0.00 };
        } else if (iscaSelecionada.nome === "Sardinha") {
            if (ehNoite) chancesAtuais = { Parati: 0.05, Papaterra: 0.05, Corvina: 0.05, Robalo: 0.10, Baiacu: 0.05, Arraia: 0.10, Pampo: 0.00, Espada: 0.55 };
            else chancesAtuais = { Parati: 0.20, Papaterra: 0.20, Corvina: 0.20, Robalo: 0.20, Baiacu: 0.10, Arraia: 0.05, Pampo: 0.05, Espada: 0.00 };
        } else if (iscaSelecionada.nome === "Tatuí") chancesAtuais = { Parati: 0.08, Papaterra: 0.08, Corvina: 0.08, Robalo: 0.08, Baiacu: 0.40, Arraia: 0.20, Pampo: 0.04, Espada: 0.04 };

        let r = Math.random(); let somaChances = 0; peixeAtualNaLinha = ESPECIES_PEIXES;
        for (let i = 0; i < ESPECIES_PEIXES.length; i++) {
            let nomeDoPeixe = ESPECIES_PEIXES[i].nome; somaChances += chancesAtuais[nomeDoPeixe];
            if (r <= somaChances) { peixeAtualNaLinha = ESPECIES_PEIXES[i]; break; }
        }
    }
    if (vara.isLancada && vara.peixeNaLinha && Date.now() > vara.tempoLimiteFuga) { vara.isLancada = false; vara.peixeNaLinha = false; }
    if (!modoBriga) {
        if (vara.peixeNaLinha) { vara.deslocamentoY = Math.sin(Date.now() / 150) * 12; vara.estaAfundada = vara.deslocamentoY > 2; }
        else { vara.deslocamentoY = 0; vara.estaAfundada = false; }
    }

    for (let i = peixesNoMar.length - 1; i >= 0; i--) {
        let p = peixesNoMar[i]; p.x += p.speed * p.direcao; if (p.x < -30 || p.x > divisaMar) peixesNoMar.splice(i, 1);
    }
}

// =========================================================================
// 10. MOTOR GRÁFICO (FUNÇÃO DRAW) - PARTE DE ELEMENTOS MÓVEIS
// =========================================================================
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(-camera.x, -camera.y); // Desloca os desenhos com a câmera

    let padraoMar = ctx.createPattern(imgMar, 'repeat');
    ctx.fillStyle = padraoMar ? padraoMar : "#2e86de"; 
    ctx.fillRect(0, 0, divisaMar, ALTURA_MUNDO);

    let padraoAreia = ctx.createPattern(imgAreia, 'repeat');
    ctx.fillStyle = padraoAreia ? padraoAreia : "#feca57"; 
    ctx.fillRect(divisaMar, 0, LARGURA_MUNDO - divisaMar, ALTURA_MUNDO);

    ctx.fillStyle = "rgba(255, 255, 255, 0.4)"; 
    ctx.fillRect(divisaMar - 4, 0, 4, ALTURA_MUNDO);

    peixesNoMar.forEach(p => {
        ctx.save(); ctx.translate(p.x, p.y); if (p.direcao === -1) ctx.scale(-1, 1);
        if (imgPeixe.complete && imgPeixe.naturalWidth !== 0) ctx.drawImage(imgPeixe, -12, -12, 24, 24);
        else { ctx.fillStyle = "#54a0ff"; ctx.beginPath(); ctx.arc(0, 0, p.tamanho, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
    });

    gravetosNoChao.forEach((graveto) => {
        ctx.save();
        ctx.translate(graveto.x, graveto.y);
        ctx.strokeStyle = "#8d5a2b";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(3, 15);
        ctx.lineTo(14, 5);
        ctx.moveTo(7, 16);
        ctx.lineTo(16, 9);
        ctx.stroke();
        ctx.strokeStyle = "#b57a3f";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(8, 12);
        ctx.lineTo(10, 10);
        ctx.moveTo(11, 9);
        ctx.lineTo(13, 7);
        ctx.stroke();
        ctx.restore();
    });

    fogueiras.forEach(f => {
        ctx.fillStyle = "rgba(255, 159, 67, 0.15)"; 
        ctx.beginPath(); ctx.arc(f.x + f.tamanho/2, f.y + f.tamanho/2, 90, 0, Math.PI * 2); ctx.fill();
        let pulsoChama = Math.sin(Date.now() / 100) * 2;
        if (imgFogo.complete && imgFogo.naturalWidth !== 0) ctx.drawImage(imgFogo, f.x - (pulsoChama / 2), f.y - (pulsoChama / 2), f.tamanho + pulsoChama, f.tamanho + pulsoChama);
        else { ctx.fillStyle = "#ff9f43"; ctx.beginPath(); ctx.arc(f.x + f.tamanho/2, f.y + f.tamanho/2, f.tamanho/2 + pulsoChama, 0, Math.PI * 2); ctx.fill(); }
    });

    coqueiros.forEach((coqueiro) => {
        const troncoX = coqueiro.x + 14;
        const troncoY = coqueiro.y + 22;

        ctx.strokeStyle = "#7a4b20";
        ctx.lineWidth = 14;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(troncoX + 2, troncoY + 46);
        ctx.lineTo(troncoX, troncoY + 4);
        ctx.stroke();

        ctx.strokeStyle = "#9c6430";
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(troncoX - 4, troncoY + 12 + i * 9);
            ctx.lineTo(troncoX + 6, troncoY + 10 + i * 9);
            ctx.stroke();
        }

        const folhas = [
            { ex: -26, ey: 2 },
            { ex: -10, ey: -12 },
            { ex: 14, ey: -14 },
            { ex: 30, ey: 0 },
            { ex: -18, ey: 18 },
            { ex: 20, ey: 18 }
        ];

        folhas.forEach((folha, indice) => {
            ctx.strokeStyle = indice % 2 === 0 ? "#2e8b57" : "#27ae60";
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(troncoX, troncoY + 2);
            ctx.quadraticCurveTo(troncoX + folha.ex * 0.35, troncoY + folha.ey * 0.2, troncoX + folha.ex, troncoY + folha.ey);
            ctx.stroke();
        });

        for (let i = 0; i < coqueiro.cocosDisponiveis; i++) {
            ctx.fillStyle = "#6d4c41";
            ctx.beginPath();
            ctx.arc(troncoX - 8 + (i * 8), troncoY + 10, 4.5, 0, Math.PI * 2);
            ctx.fill();
        }
    });
    // Desenha o círculo de interação ao redor do NPC Seu Jorge
    ctx.fillStyle = "rgba(155, 89, 182, 0.1)";
    ctx.beginPath(); ctx.arc(npcJorge.x + npcJorge.size/2, npcJorge.y + npcJorge.size/2, 60, 0, Math.PI * 2); ctx.fill();

    // Desenha o NPC Seu Jorge
    if (imgNPC.complete && imgNPC.naturalWidth !== 0) {
        ctx.drawImage(imgNPC, npcJorge.x, npcJorge.y, npcJorge.size, npcJorge.size);
    } else {
        ctx.fillStyle = npcJorge.color;
        ctx.fillRect(npcJorge.x, npcJorge.y, npcJorge.size, npcJorge.size);
    }
    // Pequeno texto flutuando na cabeça do NPC
    ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Seu Jorge (Clique)", npcJorge.x + npcJorge.size/2, npcJorge.y - 8);
    ctx.textAlign = "left"; // Reseta alinhamento

    if (vara.isLancada) {
        ctx.strokeStyle = opacidadeNoite > 0.4 ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.7)"; 
        ctx.lineWidth = opacidadeNoite > 0.4 ? 2 : 1.5;
        ctx.beginPath(); ctx.moveTo(player.x + player.size/2, player.y + player.size/2); ctx.lineTo(vara.boiaX, vara.boiaY + vara.deslocamentoY); ctx.stroke();

        if (modoBriga) ctx.fillStyle = Math.floor(Date.now() / 100) % 2 === 0 ? "#ff2d55" : "#ff9f43";
        else if (vara.estaAfundada) ctx.fillStyle = "#ff2d55";
        else ctx.fillStyle = opacidadeNoite > 0.4 ? "#00ffff" : "#ffffff";

        ctx.save(); if (opacidadeNoite > 0.4) { ctx.shadowBlur = 10; ctx.shadowColor = ctx.fillStyle; }
        ctx.beginPath(); ctx.arc(vara.boiaX, vara.boiaY + vara.deslocamentoY, 7, 0, Math.PI * 2); ctx.fill(); ctx.restore();

        if (vara.peixeNaLinha || modoBriga) {
            ctx.strokeStyle = modoBriga ? "rgba(255, 255, 255, 0.7)" : "rgba(255, 255, 255, 0.5)"; ctx.lineWidth = modoBriga ? 2.5 : 1.5;
            ctx.beginPath(); let raioOnda = modoBriga ? 15 + (Math.sin(Date.now() / 50) * 5) : 18;
            ctx.arc(vara.boiaX, vara.boiaY + vara.deslocamentoY, raioOnda, 0, Math.PI * 2); ctx.stroke();
        }
    }

    if (opacidadeNoite > 0) {
        ctx.fillStyle = `rgba(10, 20, 40, ${opacidadeNoite})`;
        ctx.fillRect(0, 0, LARGURA_MUNDO, ALTURA_MUNDO);

        fogueiras.forEach((f) => {
            const centroX = f.x + f.tamanho / 2;
            const centroY = f.y + f.tamanho / 2;
            const gradienteLuz = ctx.createRadialGradient(centroX, centroY, 12, centroX, centroY, 120);
            gradienteLuz.addColorStop(0, "rgba(255, 214, 102, 0.42)");
            gradienteLuz.addColorStop(0.35, "rgba(255, 180, 90, 0.24)");
            gradienteLuz.addColorStop(1, "rgba(255, 180, 90, 0)");
            ctx.fillStyle = gradienteLuz;
            ctx.beginPath();
            ctx.arc(centroX, centroY, 120, 0, Math.PI * 2);
            ctx.fill();

            let pulsoChama = Math.sin(Date.now() / 100) * 2;
            if (imgFogo.complete && imgFogo.naturalWidth !== 0) {
                ctx.drawImage(imgFogo, f.x - (pulsoChama / 2), f.y - (pulsoChama / 2), f.tamanho + pulsoChama, f.tamanho + pulsoChama);
            }
        });
    }

    if (imgJogador.complete && imgJogador.naturalWidth !== 0) ctx.drawImage(imgJogador, player.x, player.y, player.size, player.size);
    else { ctx.fillStyle = player.color; ctx.fillRect(player.x, player.y, player.size, player.size); }

    const coqueiroProximo = jogadorPertoDeCoqueiro();
    if (coqueiroProximo) {
        const temCoco = coqueiroProximo.cocosDisponiveis > 0;
        const textoPrompt = temCoco ? "Clique para pegar coco" : "Coqueiro sem cocos";
        const promptX = coqueiroProximo.x - 12;
        const promptY = coqueiroProximo.y - 18;
        ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
        ctx.fillRect(promptX, promptY, 128, 20);
        ctx.fillStyle = temCoco ? "#d1f5d3" : "#d7ccc8";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(textoPrompt, promptX + 8, promptY + 14);
    }

    ctx.restore(); // Fecha os elementos móveis. Daqui para baixo tudo fica fixo na tela.

    // =========================================================================
    // 11. INTERFACES HUD FIXAS NO MONITOR E DISPARO DO LOOP PRINCIPAL
    // =========================================================================
    const horaAtual = atualizarRelogio();
    const placaRelogioX = canvas.width - 270;
    const placaRelogioY = 18;
    ctx.fillStyle = "rgba(7, 18, 34, 0.78)";
    ctx.fillRect(ISCA_UI.x, ISCA_UI.y, ISCA_UI.largura, ISCA_UI.altura);
    ctx.strokeStyle = menuIscasAberto ? "#55efc4" : "#2ecc71";
    ctx.lineWidth = 2;
    ctx.strokeRect(ISCA_UI.x, ISCA_UI.y, ISCA_UI.largura, ISCA_UI.altura);
    ctx.fillStyle = "#dbffec";
    ctx.font = "13px sans-serif";
    ctx.fillText("ISCA", ISCA_UI.x + 10, ISCA_UI.y + 16);
    ctx.font = "20px sans-serif";
    ctx.fillText("🪱", ISCA_UI.x + 10, ISCA_UI.y + 40);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText(iscaSelecionada.nome, ISCA_UI.x + 34, ISCA_UI.y + 38);

    ctx.fillStyle = "rgba(7, 18, 34, 0.78)";
    ctx.fillRect(EQUIP_UI.x, EQUIP_UI.y, EQUIP_UI.largura, EQUIP_UI.altura);
    ctx.strokeStyle = menuEquipAberto ? "#c792ea" : "#9b59b6";
    ctx.lineWidth = 2;
    ctx.strokeRect(EQUIP_UI.x, EQUIP_UI.y, EQUIP_UI.largura, EQUIP_UI.altura);
    ctx.fillStyle = "#f3e8ff";
    ctx.font = "28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🎒", EQUIP_UI.x + EQUIP_UI.largura / 2, EQUIP_UI.y + 35);
    ctx.textAlign = "left";

    ctx.fillStyle = "rgba(7, 18, 34, 0.78)";
    ctx.fillRect(DIARIO_UI.x, DIARIO_UI.y, DIARIO_UI.largura, DIARIO_UI.altura);
    ctx.strokeStyle = menuDiarioAberto ? "#81ecec" : "#4ecdc4";
    ctx.lineWidth = 2;
    ctx.strokeRect(DIARIO_UI.x, DIARIO_UI.y, DIARIO_UI.largura, DIARIO_UI.altura);
    ctx.fillStyle = "#fff6d6";
    ctx.font = "27px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🏆", DIARIO_UI.x + DIARIO_UI.largura / 2, DIARIO_UI.y + 35);
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(7, 18, 34, 0.78)";
    ctx.fillRect(placaRelogioX, placaRelogioY, 250, 56);
    ctx.strokeStyle = "#74b9ff";
    ctx.lineWidth = 2;
    ctx.strokeRect(placaRelogioX, placaRelogioY, 250, 56);
    ctx.fillStyle = "#9fd3ff";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText("RELOGIO", placaRelogioX + 14, placaRelogioY + 16);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(horaAtual, placaRelogioX + 14, placaRelogioY + 44);
    ctx.fillStyle = "rgba(116, 185, 255, 0.16)";
    ctx.fillRect(placaRelogioX + 162, placaRelogioY + 9, 74, 36);
    ctx.strokeStyle = "rgba(116, 185, 255, 0.45)";
    ctx.strokeRect(placaRelogioX + 162, placaRelogioY + 9, 74, 36);
    ctx.fillStyle = "#d6ecff";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText("DIA", placaRelogioX + 185, placaRelogioY + 21);
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(String(diaAtual), placaRelogioX + 190, placaRelogioY + 39);

    const barraFomeX = 20;
    const barraFomeY = 20;
    const barraFomeLargura = 220;
    const barraFomeAltura = 18;
    ctx.fillStyle = "rgba(15, 23, 32, 0.82)";
    ctx.fillRect(barraFomeX, barraFomeY, barraFomeLargura + 56, 54);
    ctx.strokeStyle = "#ffb142";
    ctx.lineWidth = 2;
    ctx.strokeRect(barraFomeX, barraFomeY, barraFomeLargura + 56, 54);
    ctx.fillStyle = "#ffd79a";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("FOME", barraFomeX + 14, barraFomeY + 16);
    ctx.fillStyle = "#3a4552";
    ctx.fillRect(barraFomeX + 14, barraFomeY + 24, barraFomeLargura, barraFomeAltura);
    const gradienteFome = ctx.createLinearGradient(barraFomeX + 14, barraFomeY, barraFomeX + 14 + barraFomeLargura, barraFomeY);
    gradienteFome.addColorStop(0, fome > 30 ? "#ffb142" : "#ff793f");
    gradienteFome.addColorStop(1, fome > 60 ? "#55efc4" : fome > 30 ? "#ffeaa7" : "#ff4d4d");
    ctx.fillStyle = gradienteFome;
    ctx.fillRect(barraFomeX + 14, barraFomeY + 24, Math.max(0, fome / 100) * barraFomeLargura, barraFomeAltura);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.strokeRect(barraFomeX + 14, barraFomeY + 24, barraFomeLargura, barraFomeAltura);
    ctx.fillStyle = "#fff5e6";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(`${Math.max(0, Math.ceil(fome))}%`, barraFomeX + barraFomeLargura + 22, barraFomeY + 38);

    const inventarioPainelX = 20;
    const inventarioPainelY = canvas.height - 96;
    const inventarioPainelLargura = (INVENTARIO_UI.slot * maxInventario) + (INVENTARIO_UI.gap * (maxInventario - 1)) + 24;
    ctx.fillStyle = "rgba(11, 17, 27, 0.82)";
    ctx.fillRect(inventarioPainelX - 12, inventarioPainelY - 28, inventarioPainelLargura, 78);
    ctx.strokeStyle = "#6c7a89";
    ctx.lineWidth = 2;
    ctx.strokeRect(inventarioPainelX - 12, inventarioPainelY - 28, inventarioPainelLargura, 78);
    ctx.fillStyle = "#dfe6e9";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("INVENTARIO", inventarioPainelX, inventarioPainelY - 10);
    const itemLabel = itemSelecionado ? itemSelecionado.nome.toUpperCase() : slotHoverInventario !== -1 && itensInventario[slotHoverInventario] ? itensInventario[slotHoverInventario].nome.toUpperCase() : "";
    if (itemLabel) {
        ctx.textAlign = "right";
        ctx.fillStyle = "#b2bec3";
        ctx.fillText(itemLabel, inventarioPainelX + inventarioPainelLargura - 24, inventarioPainelY - 10);
        ctx.textAlign = "left";
    }

    for (let i = 0; i < maxInventario; i++) {
        const slotX = INVENTARIO_UI.x + i * (INVENTARIO_UI.slot + INVENTARIO_UI.gap);
        const slotY = INVENTARIO_UI.y;
        const item = itensInventario[i];
        const slotEstaSelecionado = itemSelecionado === item && item;
        const slotEstaEmHover = slotHoverInventario === i;
        ctx.fillStyle = slotEstaSelecionado ? "#1f3b57" : slotEstaEmHover ? "#3b4250" : "#2f3640";
        ctx.fillRect(slotX, slotY, INVENTARIO_UI.slot, INVENTARIO_UI.slot);
        ctx.strokeStyle = slotEstaSelecionado ? "#00cec9" : slotEstaEmHover ? "#81ecec" : i === 0 ? "#ff7675" : "#636e72";
        ctx.lineWidth = 2;
        ctx.strokeRect(slotX, slotY, INVENTARIO_UI.slot, INVENTARIO_UI.slot);
        ctx.fillStyle = "#95a5a6";
        ctx.font = "10px sans-serif";
        ctx.fillText(String(i + 1), slotX + 4, slotY + 12);

        if (item) {
            ctx.font = "24px sans-serif";
            ctx.textAlign = "center";
            ctx.fillStyle = "#ffffff";
            ctx.fillText(item.icone, slotX + INVENTARIO_UI.slot / 2, slotY + 30);
            if (item.quantidade > 1) {
                ctx.textAlign = "right";
                ctx.font = "bold 11px sans-serif";
                ctx.fillStyle = "#dfe6e9";
                ctx.fillText(`x${item.quantidade}`, slotX + INVENTARIO_UI.slot - 4, slotY + INVENTARIO_UI.slot - 6);
            }
            ctx.textAlign = "left";
        }
    }

    if (modoBriga && peixeAtualNaLinha) {
        const barraX = (canvas.width / 2) - 360; const barraY = 60; const larguraMax = 210; const alturaBarras = 22;
        ctx.fillStyle = "#2c3e50"; ctx.fillRect(barraX, barraY, larguraMax, alturaBarras);
        ctx.fillStyle = "#2ecc71"; let larguraCaptura = (barraCaptura / 100) * larguraMax; ctx.fillRect(barraX, barraY, larguraCaptura, alturaBarras);
        ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "left"; ctx.fillText(`Captura: ${Math.ceil(barraCaptura)}%`, barraX, barraY - 6);

        const barraVermelhaX = barraX + larguraMax + 30;
        ctx.fillStyle = "#2c3e50"; ctx.fillRect(barraVermelhaX, barraY, larguraMax, alturaBarras);
        ctx.fillStyle = barraTensao > 75 ? "#ff0000" : "#e74c3c"; let larguraTensao = (barraTensao / 100) * larguraMax; ctx.fillRect(barraVermelhaX, barraY, larguraTensao, alturaBarras);
        ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.fillText(`Tensão: ${Math.ceil(barraTensao)}%`, barraVermelhaX, barraY - 6);

        const barraVitalidadeX = barraVermelhaX + larguraMax + 30;
        ctx.fillStyle = "#2c3e50"; ctx.fillRect(barraVitalidadeX, barraY, larguraMax, alturaBarras);
        ctx.fillStyle = "#00d2d3"; let larguraVitalidade = (barraVitalidadePeixe / 100) * larguraMax; ctx.fillRect(barraVitalidadeX, barraY, larguraVitalidade, alturaBarras);
        ctx.fillStyle = "#fff"; ctx.font = "bold 12px sans-serif"; ctx.fillText(`Vitalidade do Peixe: ${Math.ceil(barraVitalidadePeixe)}%`, barraVitalidadeX, barraY - 6);

        ctx.fillStyle = peixeAtualNaLinha.cor; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`Lutando com: ${peixeAtualNaLinha.nome.toUpperCase()}`, canvas.width / 2, barraY - 35);

        ctx.fillStyle = "#ffffff"; ctx.font = "bold 15px sans-serif";
        if (barraTensao > 75) { ctx.fillStyle = "#ff2d55"; ctx.fillText("¡CUIDADO! PARE DE CLICAR!", canvas.width / 2, barraY + 45); } 
        else if (barraVitalidadePeixe < 30) { ctx.fillStyle = "#05c46b"; ctx.fillText("¡O PEIXE CANSOU! PUXE AGORA!", canvas.width / 2, barraY + 45); } 
        else { ctx.fillText("¡CLIQUE REPETIDAMENTE PARA PUXAR!", canvas.width / 2, barraY + 45); }
        ctx.textAlign = "left";
    }

    if (jogoPausado && !menuIscasAberto && !menuDiarioAberto) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.6)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ffffff"; ctx.font = "bold 40px sans-serif"; ctx.textAlign = "center"; ctx.fillText("JOGO PAUSADO", canvas.width / 2, canvas.height / 2 - 10);
        ctx.font = "18px sans-serif"; ctx.fillStyle = "#aaa"; ctx.fillText("Pressione P ou ESC para retornar à praia", canvas.width / 2, canvas.height / 2 + 30);
        ctx.textAlign = "left";
    }

    if (gameOver) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.85)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#ff9f43"; ctx.font = "bold 45px sans-serif"; ctx.textAlign = "center"; ctx.fillText("FIM DE JOGO", canvas.width / 2, canvas.height / 2 - 40);
        ctx.fillStyle = "#fff"; ctx.font = "24px sans-serif"; ctx.fillText(`Você sobreviveu por ${diaAtual} Dias!`, canvas.width / 2, canvas.height / 2 + 10);
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Inicializações automáticas de texto
inicializarGravetos();
proximoRespawnGraveto = 0;
atualizarInterfaceInventario();
atualizarTrofeusUI();
txtNivel.innerText = nivel;
txtXP.innerText = xpAtual;
txtMaxXP.innerText = xpNecessario;

function adicionarItemAoInventario(tipo, nome, icone) {
    // 1. Tenta encontrar se o item já existe em algum slot (de 1 a 4) para empilhar
    for (let i = 1; i < maxInventario; i++) {
        if (itensInventario[i] && itensInventario[i].nome === nome) {
            itensInventario[i].quantidade++; // Soma +1 na pilha existente
            atualizarInterfaceInventario();
            return true; // Sucesso, empilhou!
        }
    }

    // 2. Se não achou item igual, tenta encontrar o primeiro slot vazio (null) para criar uma nova pilha
    for (let i = 1; i < maxInventario; i++) {
        if (itensInventario[i] === null) {
            itensInventario[i] = { tipo: tipo, nome: nome, icone: icone, quantidade: 1 };
            atualizarInterfaceInventario();
            return true; // Sucesso, criou nova pilha!
        }
    }

    // 3. Se chegou aqui, o inventário está lotado e não tem espaço para itens novos
    return false;
}

function fecharMenuNPC() { menuNPCAberto = false; menuNPCUI.style.display = "none"; definirPausaJogo(false); }

function venderTodosPeixes() {
    let ouroGanho = 0; let vendeuAlgo = false;
    for (let i = 1; i < maxInventario; i++) {
        let item = itensInventario[i];
        if (item && item.tipo === "comida") {
            ouroGanho += (PRECOS_PEIXES[item.nome] || 5) * item.quantidade;
            itensInventario[i] = null; vendeuAlgo = true;
        }
    }
    if (vendeuAlgo) {
        moedasOuro += ouroGanho; txtOuro.innerText = moedasOuro; menuTxtOuro.innerText = moedasOuro;
        atualizarInterfaceInventario(); alert(`Vendeu seus peixes por ${ouroGanho} Moedas de Ouro! 💰`);
    } else { alert("Você não tem peixes para vender!"); }
}

function melhorarEquipamento(tipo) {
    if (tipo === "vara") {
        let dadosVara = NIVEIS_VARA[lvlVaraAtual];
        if (dadosVara.custoProx === null) { alert("Vara no nível máximo!"); return; }

        if (moedasOuro >= dadosVara.custoProx) {
            moedasOuro -= dadosVara.custoProx; lvlVaraAtual++;
            let prox = NIVEIS_VARA[lvlVaraAtual];
            document.getElementById("txtVaraAtual").innerText = prox.nome;
            document.getElementById("txtVaraStatus").innerText = `(${prox.alcance} Tiles)`;
            let btn = document.getElementById("btnUpgradeVara");
            btn.innerText = prox.custoProx === null ? "⭐ NÍVEL MÁXIMO" : `🚀 Melhorar Vara (Custo: ${prox.custoProx} 💰)`;
            if (prox.custoProx === null) btn.disabled = true;
            alert(`Upgrade realizado! Nova Vara: ${prox.nome}!`);
        } else { alert("Ouro insuficiente!"); }
    } 
    else if (tipo === "linha") {
        let dadosLinha = NIVEIS_LINHA[lvlLinhaAtual];
        if (dadosLinha.custoProx === null) { alert("Linha no nível máximo!"); return; }

        if (moedasOuro >= dadosLinha.custoProx) {
            moedasOuro -= dadosLinha.custoProx; lvlLinhaAtual++;
            let prox = NIVEIS_LINHA[lvlLinhaAtual];
            document.getElementById("txtLinhaAtual").innerText = prox.nome;
            document.getElementById("txtLinhaStatus").innerText = `(-${prox.reducaoTensao * 100}% Tensão)`;
            let btn = document.getElementById("btnUpgradeLinha");
            btn.innerText = prox.custoProx === null ? "⭐ NÍVEL MÁXIMO" : `🚀 Melhorar Linha (Custo: ${prox.custoProx} 💰)`;
            if (prox.custoProx === null) btn.disabled = true;
            alert(`Upgrade realizado! Nova Linha: ${prox.nome}!`);
        } else { alert("Ouro insuficiente!"); }
    }
    txtOuro.innerText = moedasOuro; equipTxtOuro.innerText = moedasOuro;
}

txtDia.innerText = diaAtual;
txtOuro.innerText = moedasOuro;
menuTxtOuro.innerText = moedasOuro;
equipTxtOuro.innerText = moedasOuro;

gameLoop();
