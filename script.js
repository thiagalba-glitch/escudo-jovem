// Banco de dados de alunos
const alunos = [
    // Turma 100 (6 alunos)
    { id: 1, nome: "Ana Silva", turma: "100", presente: true, entrada: "07:42" },
    { id: 2, nome: "Bruno Costa", turma: "100", presente: false, entrada: "-" },
    { id: 3, nome: "Carlos Oliveira", turma: "100", presente: true, entrada: "08:15" },
    { id: 4, nome: "Daniela Souza", turma: "100", presente: false, entrada: "-" },
    { id: 5, nome: "Eduardo Martins", turma: "100", presente: true, entrada: "07:58" },
    { id: 6, nome: "Fernanda Lima", turma: "100", presente: true, entrada: "08:03" },

    // Turma 101 (5 alunos)
    { id: 7, nome: "Gabriel Santos", turma: "101", presente: true, entrada: "07:51" },
    { id: 8, nome: "Heloísa Pereira", turma: "101", presente: false, entrada: "-" },
    { id: 9, nome: "Igor Almeida", turma: "101", presente: true, entrada: "08:22" },
    { id: 10, nome: "Juliana Castro", turma: "101", presente: false, entrada: "-" },
    { id: 11, nome: "Kaique Nunes", turma: "101", presente: true, entrada: "08:05" },

    // Turma 102 (6 alunos)
    { id: 12, nome: "Larissa Mendes", turma: "102", presente: false, entrada: "-" },
    { id: 13, nome: "Marcos Vinicius", turma: "102", presente: true, entrada: "07:45" },
    { id: 14, nome: "Natália Ferreira", turma: "102", presente: true, entrada: "08:12" },
    { id: 15, nome: "Otávio Rocha", turma: "102", presente: false, entrada: "-" },
    { id: 16, nome: "Patrícia Gomes", turma: "102", presente: true, entrada: "08:01" },
    { id: 17, nome: "Rafael Queiroz", turma: "102", presente: true, entrada: "07:59" },

    // Turma 103 (5 alunos)
    { id: 18, nome: "Sabrina Lopes", turma: "103", presente: true, entrada: "08:08" },
    { id: 19, nome: "Thiago Neves", turma: "103", presente: false, entrada: "-" },
    { id: 20, nome: "Vanessa Dias", turma: "103", presente: true, entrada: "07:53" },
    { id: 21, nome: "William Moraes", turma: "103", presente: true, entrada: "08:18" },
    { id: 22, nome: "Yasmin Ribeiro", turma: "103", presente: false, entrada: "-" },

    // Turma 104 (6 alunos)
    { id: 23, nome: "Zélia Campos", turma: "104", presente: true, entrada: "08:00" },
    { id: 24, nome: "Arthur Toledo", turma: "104", presente: true, entrada: "07:47" },
    { id: 25, nome: "Bianca Monteiro", turma: "104", presente: false, entrada: "-" },
    { id: 26, nome: "Cauê Pires", turma: "104", presente: true, entrada: "08:14" },
    { id: 27, nome: "Débora Luz", turma: "104", presente: false, entrada: "-" },
    { id: 28, nome: "Ester Cardoso", turma: "104", presente: true, entrada: "08:06" },

    // Turma 105 (5 alunos)
    { id: 29, nome: "Fábio Cunha", turma: "105", presente: false, entrada: "-" },
    { id: 30, nome: "Giovanna Vasconcelos", turma: "105", presente: true, entrada: "07:55" },
    { id: 31, nome: "Hugo Medeiros", turma: "105", presente: true, entrada: "08:10" },
    { id: 32, nome: "Isabela Tavares", turma: "105", presente: false, entrada: "-" },
    { id: 33, nome: "João Paulo", turma: "105", presente: true, entrada: "08:20" }
];

function renderizarTabela(alunosParaExibir = alunos) {
    const tbody = document.getElementById('alunos-body');
    tbody.innerHTML = '';

    alunosParaExibir.forEach(aluno => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><a href="observacoes.html?id=${aluno.id}" class="aluno-link">${aluno.nome}</a></td>
            <td>${aluno.turma}</td>
            <td><span class="status ${aluno.presente ? 'presente' : 'falta'}">
                ${aluno.presente ? 'Presente' : 'Falta'}
            </span></td>
            <td>${aluno.entrada}</td>
            <td><input type="checkbox" ${aluno.presente ? 'checked' : ''} data-id="${aluno.id}"></td>
        `;
        tbody.appendChild(tr);
    });

    // Adiciona eventos aos checkboxes
    document.querySelectorAll('#alunos-body input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const id = parseInt(this.dataset.id);
            const aluno = alunos.find(a => a.id === id);
            aluno.presente = this.checked;
            renderizarTabela(alunosFiltrados); // Atualiza mantendo os filtros
        });
    });

    atualizarTodasEstatisticas();
}

// Filtros
let alunosFiltrados = [...alunos];

document.getElementById('search').addEventListener('input', function() {
    const termo = this.value.toLowerCase();
    filtrarAlunos(termo);
});

document.getElementById('turma').addEventListener('change', function() {
    filtrarAlunos(document.getElementById('search').value.toLowerCase());
});

// Função de filtro corrigida
function filtrarAlunos(termoBusca = '') {
    const turmaSelecionada = document.getElementById('turma').value;
    
    alunosFiltrados = alunos.filter(aluno => {
        const correspondeNome = aluno.nome.toLowerCase().includes(termoBusca);
        const correspondeTurma = !turmaSelecionada || aluno.turma === turmaSelecionada;
        return correspondeNome && correspondeTurma;
    });
    
    renderizarTabela(alunosFiltrados);
}


// Inicialização corrigida
document.addEventListener('DOMContentLoaded', function() {
    // Mostra todos os alunos inicialmente
    alunosFiltrados = [...alunos];
    renderizarTabela(alunosFiltrados);
    
    // Configura eventos
    document.getElementById('search').addEventListener('input', function() {
        filtrarAlunos(this.value.toLowerCase());
    });
    
    document.getElementById('turma').addEventListener('change', function() {
        filtrarAlunos(document.getElementById('search').value.toLowerCase());
    });
});

// Botões de ação
document.getElementById('marcar-todos').addEventListener('click', function() {
    const todosPresentes = confirm("Marcar TODOS os alunos como presentes?");
    
    if (todosPresentes) {
        alunosFiltrados.forEach(alunoFiltrado => {
            const alunoOriginal = alunos.find(a => a.id === alunoFiltrado.id);
            alunoOriginal.presente = true;
        });
        renderizarTabela(alunosFiltrados);
        atualizarTodasEstatisticas();
    }
});

document.getElementById('salvar-chamada').addEventListener('click', function() {
    // Simulação de salvamento
    console.log("Dados salvos:", alunos);
    
    // Feedback visual
    this.textContent = "✓ Salvo!";
    this.classList.add('salvo');
    setTimeout(() => {
        this.textContent = "💾 Salvar Chamada";
        this.classList.remove('salvo');
    }, 2000);
});

// No final do arquivo, substitua a função atualizarDashboard por:

function atualizarDashboard() {
    const total = alunos.length;
    const presentes = alunos.filter(a => a.presente).length;
    const percentual = presentes / total;
    
    // Atualiza números
    document.getElementById('total-alunos').textContent = total;
    document.getElementById('presencas').textContent = `${Math.round(percentual * 100)}%`;
    
    // Barra de progresso
    const progressBar = document.getElementById('progress-bar');
    const percentDisplay = document.getElementById('progress-percent');
    
    progressBar.style.transform = `scaleX(${percentual})`;
    percentDisplay.textContent = `${Math.round(percentual * 100)}%`;
    percentDisplay.style.color = percentual > 0.5 ? '#28a745' : '#dc3545';
}


// Adicione esta nova função
function atualizarEstatisticasPorTurma() {
    const turmasContainer = document.getElementById('turmas-stats');
    turmasContainer.innerHTML = '';

    // Agrupa alunos por turma
    const turmas = {};
    alunos.forEach(aluno => {
        if (!turmas[aluno.turma]) {
            turmas[aluno.turma] = [];
        }
        turmas[aluno.turma].push(aluno);
    });

    // Cria um card para cada turma
    for (const turma in turmas) {
        const alunosTurma = turmas[turma];
        const presentes = alunosTurma.filter(a => a.presente).length;
        const percentual = Math.round((presentes / alunosTurma.length) * 100);

        const turmaCard = document.createElement('div');
        turmaCard.className = 'turma-card';
        turmaCard.innerHTML = `
            <div class="turma-header">
                <span class="turma-title">Turma ${turma}</span>
                <span class="turma-total">${alunosTurma.length} alunos</span>
            </div>
            <div class="progress-bar-container mini">
                <div class="progress-bar" style="transform: scaleX(${percentual / 100})"></div>
            </div>
            <div class="turma-stats">
                <span>${presentes}</span>
                <span>Presentes</span>
                <span>${alunosTurma.length - presentes}</span>
                <span>Faltas</span>
                <span>${percentual}%</span>
                <span>Presença</span>
            </div>
        `;
        turmasContainer.appendChild(turmaCard);
    }
}

// Chame esta função junto com atualizarDashboard
function atualizarTodasEstatisticas() {
    atualizarDashboard();
    atualizarEstatisticasPorTurma();
}

// Substitua todas as chamadas de atualizarDashboard por:
atualizarTodasEstatisticas();   



