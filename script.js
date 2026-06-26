document
.getElementById("formContato")
.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

});

const botaoTema = document.getElementById("temaBtn");

botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        botaoTema.textContent = "☀️ Tema Claro";
    } else {
        botaoTema.textContent = "🌙 Tema Escuro";
    }

});