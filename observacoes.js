// Banco de dados de alunos (o mesmo da chamada.js)
const alunos = [
    { id: 1, nome: "Ana Silva", turma: "100" },
    { id: 2, nome: "Bruno Costa", turma: "100" },
    { id: 3, nome: "Carlos Oliveira", turma: "100" },
    { id: 4, nome: "Daniela Souza", turma: "100" },
    { id: 5, nome: "Eduardo Martins", turma: "100" },
    { id: 6, nome: "Fernanda Lima", turma: "100" },
    { id: 7, nome: "Gabriel Santos", turma: "101" },
    { id: 8, nome: "Heloísa Pereira", turma: "101" },
    { id: 9, nome: "Igor Almeida", turma: "101" },
    { id: 10, nome: "Juliana Castro", turma: "101" },
    { id: 11, nome: "Kaique Nunes", turma: "101" },
    { id: 12, nome: "Larissa Mendes", turma: "102" },
    { id: 13, nome: "Marcos Vinicius", turma: "102" },
    { id: 14, nome: "Natália Ferreira", turma: "102" },
    { id: 15, nome: "Otávio Rocha", turma: "102" },
    { id: 16, nome: "Patrícia Gomes", turma: "102" },
    { id: 17, nome: "Rafael Queiroz", turma: "102" },
    { id: 18, nome: "Sabrina Lopes", turma: "103" },
    { id: 19, nome: "Thiago Neves", turma: "103" },
    { id: 20, nome: "Vanessa Dias", turma: "103" },
    { id: 21, nome: "William Moraes", turma: "103" },
    { id: 22, nome: "Yasmin Ribeiro", turma: "103" },
    { id: 23, nome: "Zélia Campos", turma: "104" },
    { id: 24, nome: "Arthur Toledo", turma: "104" },
    { id: 25, nome: "Bianca Monteiro", turma: "104" },
    { id: 26, nome: "Cauê Pires", turma: "104" },
    { id: 27, nome: "Débora Luz", turma: "104" },
    { id: 28, nome: "Ester Cardoso", turma: "104" },
    { id: 29, nome: "Fábio Cunha", turma: "105" },
    { id: 30, nome: "Giovanna Vasconcelos", turma: "105" },
    { id: 31, nome: "Hugo Medeiros", turma: "105" },
    { id: 32, nome: "Isabela Tavares", turma: "105" },
    { id: 33, nome: "João Paulo", turma: "105" }

];

// Banco de observações
const observacoes = {
    
};

document.addEventListener('DOMContentLoaded', function() {
    renderizarListaAlunos();
    
    // Filtros
    document.getElementById('search').addEventListener('input', filtrarAlunos);
    document.getElementById('turma').addEventListener('change', filtrarAlunos);
});

function renderizarListaAlunos(alunosParaExibir = alunos) {
    const tbody = document.getElementById('lista-alunos');
    tbody.innerHTML = '';

    alunosParaExibir.forEach(aluno => {
        const tr = document.createElement('tr');
        tr.className = 'aluno-row';
        tr.innerHTML = `
            <td class="aluno-nome">${aluno.nome}</td>
            <td class="aluno-turma">${aluno.turma}</td>
        `;
        
        // Adiciona evento de clique para mostrar observações
        tr.addEventListener('click', () => {
            mostrarObservacoes(aluno.id);
        });
        
        tbody.appendChild(tr);
    });
}

function filtrarAlunos() {
    const termo = document.getElementById('search').value.toLowerCase();
    const turmaSelecionada = document.getElementById('turma').value;
    
    const filtrados = alunos.filter(aluno => {
        const nomeMatch = aluno.nome.toLowerCase().includes(termo);
        const turmaMatch = !turmaSelecionada || aluno.turma === turmaSelecionada;
        return nomeMatch && turmaMatch;
    });
    
    renderizarListaAlunos(filtrados);
}

function mostrarObservacoes(alunoId) {
    const aluno = alunos.find(a => a.id === alunoId);
    if (!aluno) return;
    
    // Cria um modal simples para mostrar as observações
    const modal = document.createElement('div');
    modal.className = 'modal-observacoes';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Observações: ${aluno.nome}</h2>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                ${renderObservacoes(alunoId)}
                <div class="nova-observacao">
                    <h3>Adicionar Observação</h3>
                    <textarea id="texto-observacao" placeholder="Digite a observação..."></textarea>
                    <input type="text" id="responsavel-observacao" placeholder="Seu nome/cargo">
                    <button id="salvar-observacao">Salvar</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Fechar modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.remove();
    });
    
    // Salvar nova observação
    modal.querySelector('#salvar-observacao').addEventListener('click', () => {
        const texto = modal.querySelector('#texto-observacao').value;
        const responsavel = modal.querySelector('#responsavel-observacao').value;
        
        if (texto && responsavel) {
            if (!observacoes[alunoId]) observacoes[alunoId] = [];
            
            // Gera um ID único para a nova observação
            const novoId = observacoes[alunoId].length > 0 
                ? Math.max(...observacoes[alunoId].map(o => o.id)) + 1 
                : 1;
            
            observacoes[alunoId].push({
                id: novoId,
                data: new Date().toLocaleDateString('pt-BR'),
                texto: texto,
                responsavel: responsavel
            });
            
            // Atualiza o modal com as novas observações
            modal.querySelector('.modal-body').innerHTML = `
                ${renderObservacoes(alunoId)}
                <div class="nova-observacao">
                    <h3>Adicionar Observação</h3>
                    <textarea id="texto-observacao" placeholder="Digite a observação..."></textarea>
                    <input type="text" id="responsavel-observacao" placeholder="Seu nome/cargo">
                    <button id="salvar-observacao">Salvar</button>
                </div>
            `;
            
            // Reativa os eventos
            modal.querySelector('#salvar-observacao').addEventListener('click', arguments.callee);
        }
    });
}

function renderObservacoes(alunoId) {
    if (!observacoes[alunoId] || observacoes[alunoId].length === 0) {
        return '<p class="sem-observacoes">Nenhuma observação registrada.</p>';
    }
    
    return `
        <div class="observacoes-lista">
            ${observacoes[alunoId].map(obs => `
                <div class="observacao-item" data-obs-id="${obs.id}">
                    <div class="observacao-cabecalho">
                        <span class="observacao-data">${obs.data}</span>
                        <div class="observacao-acoes">
                            <span class="observacao-responsavel">${obs.responsavel}</span>
                            <button class="excluir-observacao" data-obs-id="${obs.id}">
                                <i class="fas fa-trash-alt"></i> Excluir
                            </button>
                        </div>
                    </div>
                    <p class="observacao-texto">${obs.texto}</p>
                </div>
            `).join('')}
        </div>
    `;
}

// Adiciona o evento de deleção globalmente
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('excluir-observacao') || 
        e.target.closest('.excluir-observacao')) {
        
        const button = e.target.classList.contains('excluir-observacao') 
            ? e.target 
            : e.target.closest('.excluir-observacao');
        
        const obsId = parseInt(button.dataset.obsId);
        const alunoId = parseInt(button.closest('.modal-observacoes').dataset.alunoId);
        
        if (confirm('Tem certeza que deseja excluir esta observação?')) {
            // Remove a observação do banco de dados
            observacoes[alunoId] = observacoes[alunoId].filter(obs => obs.id !== obsId);
            
            // Atualiza o modal
            const modal = document.querySelector('.modal-observacoes');
            modal.querySelector('.modal-body').innerHTML = `
                ${renderObservacoes(alunoId)}
                <div class="nova-observacao">
                    <h3>Adicionar Observação</h3>
                    <textarea id="texto-observacao" placeholder="Digite a observação..."></textarea>
                    <input type="text" id="responsavel-observacao" placeholder="Seu nome/cargo">
                    <button id="salvar-observacao">Salvar</button>
                </div>
            `;
        }
    }
});


document.head.appendChild(style);