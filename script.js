// Dados simulados para demonstração
const pacientesDemo = [
    {
        nome: "Ana Silva",
        cpf: "111.111.111-11",
        id: "PAC-101",
        medico: "Dr. Roberto Almeida (CRM 45892)",
        convenio: "Unimed Nacional",
    },
    {
        nome: "Carlos Eduardo Souza",
        cpf: "222.222.222-22",
        id: "PAC-202",
        medico: "Dra. Juliana Mendes (CRM 78410)",
        convenio: "Bradesco Saúde",
    }
];

const btnAtivarCamera = document.getElementById('btn-ativar-camera');
const videoFeed = document.getElementById('video-feed');
const cameraPlaceholder = document.getElementById('camera-placeholder');
const btnConsultar = document.getElementById('btn-consultar');
const painelLateral = document.getElementById('painel-lateral');
const divResultado = document.getElementById('resultado-validacao');
const canvasCaptura = document.getElementById('canvas-captura');

let cameraAtiva = false;

// 1. Ligar a webcam
btnAtivarCamera.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoFeed.srcObject = stream;
        videoFeed.style.display = 'block';
        cameraPlaceholder.style.display = 'none';
        btnAtivarCamera.textContent = 'Câmara Ativa';
        btnAtivarCamera.disabled = true;
        btnAtivarCamera.style.backgroundColor = '#4caf50';
        cameraAtiva = true;
    } catch (error) {
        mostrarMensagem('Não foi possível aceder à câmara. Verifique as permissões do navegador.', 'erro');
        console.error(error);
    }
});

// 2. Consultar paciente ao clicar no botão
btnConsultar.addEventListener('click', () => {
    if (!cameraAtiva) {
        mostrarMensagem('Por favor, ligue a câmara antes de consultar o paciente.', 'erro');
        return;
    }

    // Captura um quadro no canvas oculto (simulação do reconhecimento)
    const ctx = canvasCaptura.getContext('2d');
    canvasCaptura.width = videoFeed.videoWidth || 640;
    canvasCaptura.height = videoFeed.videoHeight || 480;
    ctx.drawImage(videoFeed, 0, 0, canvasCaptura.width, canvasCaptura.height);

    // Seleciona um paciente de demonstração
    const paciente = pacientesDemo[0];
    const agora = new Date().toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short'
    });

    // Preenche o painel lateral
    document.getElementById('dado-nome').textContent = paciente.nome;
    document.getElementById('dado-cpf').textContent = paciente.cpf;
    document.getElementById('dado-id').textContent = paciente.id;
    document.getElementById('dado-medico').textContent = paciente.medico;
    document.getElementById('dado-convenio').textContent = paciente.convenio;
    document.getElementById('dado-datahora').textContent = agora;

    // Exibe o painel lateral e a mensagem de sucesso
    painelLateral.classList.remove('painel-oculto');
    mostrarMensagem(`Paciente <strong>${paciente.nome}</strong> identificado com sucesso!`, 'sucesso');
});

function mostrarMensagem(texto, tipo) {
    divResultado.className = `mensagem-oculta ${tipo}`;
    divResultado.innerHTML = texto;
}