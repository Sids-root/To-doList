const input = document.getElementById('tarefaInput');
const btn = document.getElementById('btnAdicionar');
const lista = document.getElementById('listaTarefas');

// Tenta ler as tarefas salvas
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || []; // Se não houver tarefas salvas, inicializa como um array vazio

// Mostra as tarefas que já estavam salvas
tarefas.forEach(function (tarefa) {
    const li = document.createElement('li');
    li.textContent = tarefa;
    lista.appendChild(li);
});

btn.addEventListener('click', function () {
    const texto = input.value.trim();

    if (texto === '') {
        return;
    }

    // Adiciona no array
    tarefas.push(texto);

    // Salva o array atualizado
    localStorage.setItem('tarefas', JSON.stringify(tarefas)); // Salva o array atualizado no localStorage

    // Mostra na tela
    const li = document.createElement('li');
    li.textContent = texto;
    lista.appendChild(li);

    // Limpa o input
    input.value = '';
});
