// Selecionando os elementos do menu mobile
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Adicionando evento de clique no ícone hambúrguer
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Fechar o menu automaticamente ao clicar em um link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Animação de Surgimento (Fade-in) ao rolar a página
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Quando a seção entrar na tela do usuário
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { 
    threshold: 0.1 // O efeito dispara quando 10% do elemento estiver visível
});

// Aplica o observador em todas as tags que possuem a classe 'fade-in'
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});