/* ============================================================
   2048.js — Lógica original do jogo (INTOCADA)
   + integração com a API Django para recordes
   ============================================================ */

var board;
var board_teste;
var score = 0;
var rows = 4;
var columns = 4;

tabuleiro_game_over = [
    [16,2,64,32],
    [8,32,8,16],
    [4,16,4,8],
    [2,8,2,4]
];

/* função é executada assim que a página é carregada  */
window.onload = function()  {
    setGame();
}

function setGame()  {

    board = [
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0]
    ];

    for(let r = 0; r < rows;r++)  {
        for(let c = 0; c < columns;c++)  {
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            let num = board[r][c];
            updateTile(tile, num);
            document.getElementById("board").append(tile);
        }
    }

    setTwoAtRandomPlace();
    setTwoAtRandomPlace();
}

function hasEmptyTile()  {
    for(let i = 0; i < rows; i++)  {
        for(let j = 0; j < columns; j++)  {
            if (board[i][j] == 0)  {
                return true;
            }
        }
    }
    return false;
}

function updateTile(tile, num)  {
    tile.innerText = "";
    tile.classList.value = "";
    tile.classList.add("tile");
    if (num > 0)  {
        tile.innerText = num;
        if (num <=4096)  {
            tile.classList.add("x"+num.toString());
        }
        else
            tile.classList.add("x8192");
    }
}

function setTwoAtRandomPlace() {
    if (!hasEmptyTile() )  {
        return;
    }

    let found = false;
    while (!found)  {
        let r = Math.floor(Math.random()*rows);
        let c = Math.floor(Math.random()*rows);

        if (board[r][c] == 0)  {
            board[r][c] = 2;
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            tile.innerText = "2";
            tile.classList.value = "";
            tile.classList.add("tile");
            tile.classList.add("x2");
            found = true;
        }
    }
}

function slideLeft()  {
    for(let r = 0; r < rows;r++)  {
        let row = board[r];
        row = slide(row);
        board[r]=row;

        for (let c = 0; c < columns; c++)  {
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updateTile(tile, num);
        }
    }
}

function filterZeros(row)  {
    return row.filter(num => num != 0)
}

function slideRight()  {
    for(let r = 0; r < rows;r++)  {
        let row = board[r];
        row.reverse();
        row = slide(row);
        row.reverse();
        board[r]=row;

        for (let c = 0; c < columns; c++)  {
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updateTile(tile, num);
        }
    }
}

function slideUp()  {
    for (let c = 0; c < columns; c++)  {
        let row = [board[0][c], board[1][c], board[2][c], board[3][c]];
        row = slide(row);

        for (let r = 0; r < rows; r++)  {
            board[r][c]=row[r];
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updateTile(tile, num);
        }
    }
}

function slideDown()  {
    for (let c = 0; c < columns; c++)  {
        let row = [board[0][c], board[1][c], board[2][c], board[3][c]];
        row.reverse();
        row = slide(row);
        row.reverse();

        for (let r = 0; r < rows; r++)  {
            board[r][c]=row[r];
            let tile = document.getElementById(r.toString() + "-" + c.toString());
            let num = board[r][c];
            updateTile(tile, num);
        }
    }
}

document.addEventListener("keyup", (e) => {
    if (e.code == "ArrowLeft")  {
        slideLeft();
        setTwoAtRandomPlace();
    }
    else if (e.code == "ArrowRight")  {
        slideRight();
        setTwoAtRandomPlace();
    }
    else if (e.code == "ArrowUp")  {
        slideUp();
        setTwoAtRandomPlace();
    }
    else if (e.code == "ArrowDown")  {
        slideDown();
        setTwoAtRandomPlace();
    }
    document.getElementById("score").innerText = score;

    verifica_game_over();
})

function slide(row)  {
    row = filterZeros(row);

    for (let i = 0; i < row.length - 1; i++)  {
        if (row[i]==row[i+1] )  {
            row[i]=row[i]*2;
            row[i+1] = 0;
            score = score + row[i];
        }
    }

    row = filterZeros(row);

    while (row.length < columns)  {
        row.push(0);
    }

    return row;
}

function tabuleiros_iguais(tab1, tab2)  {
    for(let i = 0; i < rows;i++)  {
        for (let j = 0; j < columns;j++)  {
            if (tab1[i][j] != tab2[i][j])  {
                return false;
            }
        }
    }
    return true;
}

function imprime_tabuleiro_tela(mensagem, tabuleiro)  {
    alert(""+mensagem + "\n ["+tabuleiro[0][0] + ", " + tabuleiro[0][1] + ", " + tabuleiro[0][2] + ", " + tabuleiro[0][3] + "]\n"
    + "["+tabuleiro[1][0] + ", " + tabuleiro[1][1] + ", " + tabuleiro[1][2] + ", " + tabuleiro[1][3] + "]\n"
    + "["+tabuleiro[2][0] + ", " + tabuleiro[2][1] + ", " + tabuleiro[2][2] + ", " + tabuleiro[2][3] + "]\n"
    + "["+tabuleiro[3][0] + ", " + tabuleiro[3][1] + ", " + tabuleiro[3][2] + ", " + tabuleiro[3][3] + "]\n");
}

function slide_teste(row)  {
    row = filterZeros(row);

    for (let i = 0; i < row.length - 1; i++)  {
        if (row[i]==row[i+1] )  {
            row[i]=row[i]*2;
            row[i+1] = 0;
        }
    }

    row = filterZeros(row);

    while (row.length < columns)  {
        row.push(0);
    }

    return row;
}

function copiaArray(tab_original)  {
    let novo_tab = [
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0]
    ];

    for(let i = 0;i<rows;i++)  {
        for(let j=0;j<columns;j++)  {
            novo_tab[i][j] = tab_original[i][j];
        }
    }
    return novo_tab;
}

function slideUp_teste()  {
    for (let c = 0; c < columns; c++)  {
        let row = [board_teste[0][c], board_teste[1][c], board_teste[2][c], board_teste[3][c]];
        row = slide_teste(row);
        board_teste[0][c] = row[0];
        board_teste[1][c] = row[1];
        board_teste[2][c] = row[2];
        board_teste[3][c] = row[3];
    }
}

function slideLeft_teste()  {
    for(let r = 0; r < rows;r++)  {
        let row = board_teste[r];
        row = slide_teste(row);
        board_teste[r]=row;
    }
}

function verifica_game_over()  {
    board_teste = board;

    if (hasEmptyTile())  {
        return false;
    }

    tabuleiro_copia_original = copiaArray(board_teste);

    slideLeft_teste();

    if (!tabuleiros_iguais(board_teste, tabuleiro_copia_original))  {
        board_teste = copiaArray(tabuleiro_copia_original);
        return false;
    }

    board_teste = copiaArray(tabuleiro_copia_original);
    slideUp_teste();

    if (!tabuleiros_iguais(board_teste , tabuleiro_copia_original))  {
        board_teste = copiaArray(tabuleiro_copia_original);
        return false;
    }

    board_teste = copiaArray(tabuleiro_copia_original);

    // ── GAME OVER: integração Django ──
    onGameOver();
    return true;
}

/* ============================================================
   INTEGRAÇÃO DJANGO — Recordes
   (código adicionado — não altera a lógica do jogo acima)
   ============================================================ */

// Garante que onGameOver só executa uma vez por partida
var gameOverDisparado = false;

/**
 * Chamada quando o jogo termina.
 * Verifica via API se a pontuação entra no top 10.
 */
function onGameOver() {
    if (gameOverDisparado) return;
    gameOverDisparado = true;

    const instrucao = document.getElementById("instrucao");
    instrucao.innerText = "Game Over!";
    instrucao.classList.add("game-over-msg");

    if (score <= 0) return;

    fetch(`/api/verifica/?pontuacao=${score}`)
        .then(r => r.json())
        .then(data => {
            if (data.entra) {
                abrirModalRecorde(data.posicao);
            }
        })
        .catch(err => console.error("Erro ao verificar recorde:", err));
}

/**
 * Abre o modal pedindo o nome do jogador.
 */
function abrirModalRecorde(posicao) {
    const overlay = document.getElementById("modal-overlay");
    const posEl   = document.getElementById("modal-posicao");
    const scoreEl = document.getElementById("modal-score");

    posEl.textContent   = posicao + "º lugar";
    scoreEl.textContent = score.toLocaleString("pt-BR");
    overlay.classList.add("show");

    // Foco no campo de nome
    setTimeout(() => document.getElementById("input-nome").focus(), 300);
}

/**
 * Salva o recorde via API e atualiza o ranking na tela.
 */
function salvarRecorde() {
    const nome = document.getElementById("input-nome").value.trim();
    if (!nome) {
        document.getElementById("input-nome").focus();
        return;
    }

    fetch("/api/salva/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, pontuacao: score })
    })
    .then(r => r.json())
    .then(data => {
        if (data.ok) {
            fecharModal();
            atualizarRankingUI(data.recordes);
        }
    })
    .catch(err => console.error("Erro ao salvar recorde:", err));
}

/**
 * Fecha o modal de recorde.
 */
function fecharModal() {
    document.getElementById("modal-overlay").classList.remove("show");
    document.getElementById("input-nome").value = "";
}

/**
 * Atualiza o painel de ranking no DOM sem recarregar a página.
 */
function atualizarRankingUI(recordes) {
    const lista = document.getElementById("ranking-lista");
    lista.innerHTML = "";

    if (recordes.length === 0) {
        lista.innerHTML = '<li class="ranking-empty">Nenhum recorde ainda</li>';
        return;
    }

    recordes.forEach((rec, idx) => {
        const pos = idx + 1;
        const cls = pos === 1 ? "top1" : pos === 2 ? "top2" : pos === 3 ? "top3" : "";
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="rank-pos ${cls}">${pos}º</span>
            <span class="rank-name">${escapeHtml(rec.nome)}</span>
            <span class="rank-score">${Number(rec.pontuacao).toLocaleString("pt-BR")}</span>
        `;
        lista.appendChild(li);
    });
}

function escapeHtml(str) {
    return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

/**
 * Reinicia o jogo sem recarregar a página.
 */
function novaPartida() {
    // Reseta estado do jogo
    score = 0;
    gameOverDisparado = false;
    document.getElementById("score").innerText = "0";

    const instrucao = document.getElementById("instrucao");
    instrucao.innerText = "Use as teclas esquerda, direita, cima ou baixo para fazer uma jogada";
    instrucao.classList.remove("game-over-msg");

    // Limpa o tabuleiro HTML
    const boardEl = document.getElementById("board");
    boardEl.innerHTML = "";

    // Reinicia o jogo
    setGame();
}

/* Permite enviar o nome com Enter no modal */
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("input-nome");
    if (input) {
        input.addEventListener("keyup", e => {
            e.stopPropagation(); // impede que o keyup chegue ao listener do jogo no document
            if (e.key === "Enter") salvarRecorde();
        });
    }
});
