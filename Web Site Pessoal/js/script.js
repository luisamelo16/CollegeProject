// Efeito máquina de escrever
const texto = "Bem-vindo ao nosso site!";
const elemento = document.getElementById('typewriter');
let i = 0;
const velocidade = 100;

function digitar() {
    if (i < texto.length) {
        elemento.innerHTML += texto.charAt(i);
        i++;
        setTimeout(digitar, velocidade);
    } else {
        document.querySelector('.cursor').style.animation = 'blink 0.7s infinite';
    }
}

// Carrossel
const track = document.getElementById('carrosselTrack');
const fotos = document.querySelectorAll('.container-foto');
const indicadores = document.querySelectorAll('.carrossel-indicador');
const totalFotos = fotos.length;
let currentIndex = 0;
let intervalo;

function atualizarCarrossel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Atualiza indicadores
    indicadores.forEach((ind, i) => {
        ind.classList.toggle('ativo', i === currentIndex);
    });
}

function moverCarrossel(direcao) {
    clearInterval(intervalo);
    currentIndex = (currentIndex + direcao + totalFotos) % totalFotos;
    atualizarCarrossel();
    iniciarCarrossel();
}

function irParaFoto(index) {
    clearInterval(intervalo);
    currentIndex = index;
    atualizarCarrossel();
    iniciarCarrossel();
}

function iniciarCarrossel() {
    intervalo = setInterval(() => {
        moverCarrossel(1);
    }, 4000);
}

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(digitar, 1000);

    document.querySelectorAll('.foto-sombra-interna').forEach(item => {
        item.style.width = '260px';
        item.style.height = '260px';
    });

    iniciarCarrossel();
});

function sendMailtoForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const messages = document.getElementById('form-messages');
    
    // Reset messages
    messages.className = '';
    messages.textContent = '';
    
    // Validação básica
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const contactSelected = document.querySelector('input[name="contact"]:checked');
    
    if (!name || !email || !message) {
        messages.className = 'error';
        messages.textContent = 'Por favor, preencha todos os campos obrigatórios.';
        return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        messages.className = 'error';
        messages.textContent = 'Por favor, insira um e-mail válido.';
        return;
    }
    
    if (!contactSelected) {
        messages.className = 'error';
        messages.textContent = 'Por favor, selecione um contato.';
        return;
    }
    
    // Obter o e-mail do destinatário do atributo data-email
    const recipientEmail = contactSelected.getAttribute('data-email');
    const contactName = contactSelected.value;
    
    // Construir corpo do e-mail
    const body = `Nome: ${name}%0D%0A` +
                 `E-mail: ${email}%0D%0A` +
                 `Assunto: ${subject}%0D%0A%0D%0A` +
                 `Mensagem:%0D%0A${message}%0D%0A%0D%0A` +
                 `Destinatário selecionado: ${contactName}`;
    
    // Codificar o assunto
    const encodedSubject = encodeURIComponent(subject || `Mensagem para ${contactName}`);
    
    // Mostrar mensagem de sucesso
    messages.className = 'success';
    messages.textContent = `Preparando mensagem para ${contactName}...`;
    
    // Abrir cliente de e-mail com o destinatário específico
    setTimeout(() => {
        window.location.href = `mailto:${recipientEmail}?subject=${encodedSubject}&body=${body}`;
    }, 1000);
    
    // Opcional: Resetar o formulário após 5 segundos
    setTimeout(() => {
        form.reset();
        messages.className = '';
        messages.textContent = '';
    }, 5000);
}