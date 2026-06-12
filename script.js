const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

function saibaMais() {
    document
        .getElementById("sobre")
        .scrollIntoView({ behavior: "smooth" });
}

const form = document.getElementById("formContato");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value;

    document.getElementById("resultado").innerHTML =
        `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;

    form.reset();
});
