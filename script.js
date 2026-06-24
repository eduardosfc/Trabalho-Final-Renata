function gravarClique(event) {
    event.preventDefault(); 
    
    const mensagemElemento = document.getElementById("mensagem");
    
    mensagemElemento.textContent = "Abrindo perfil... Excelente escolha! 🚀";
    mensagemElemento.style.color = "#14b8a6"; 
    mensagemElemento.style.fontWeight = "bold";

    setTimeout(function() {
        window.location.href = "sobre.html";
    }, 600); 
}