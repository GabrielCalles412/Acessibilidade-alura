let tamanhoFonte = parseInt(localStorage.getItem('tamanhoFonte')) || 16;
document.body.style.fontSize = tamanhoFonte + "px";

function alterarFonte(valor) {
    tamanhoFonte += valor;
    if (tamanhoFonte < 12) tamanhoFonte = 12;
    if (tamanhoFonte > 24) tamanhoFonte = 24;
    document.body.style.fontSize = tamanhoFonte + "px";
    localStorage.setItem('tamanhoFonte', tamanhoFonte);
}
