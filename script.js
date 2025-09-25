let chave = "9aa1a40dff65e11c2419448b43a4ed1d"

function clique(){
    let cidade = document.querySelector(".input-cidade").value;
    buscarCidade(cidade);
}

async function buscarCidade(cidade) {
    let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade +
        "&appid=" +
        chave +
        "&lang=pt_br&units=metric"
    ).then(res => res.json());
    // Atualiza os elementos do HTML com os dados recebidos
    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;
    document.querySelector(".temp").innerHTML = dados.main.temp + " °C";
    document.querySelector(".descricao").innerHTML = "Descrição: " + dados.weather[0].description;
    document.querySelector(".unidade").innerHTML = "Unidade: " + dados.main.temp + " °C";
    const icone = document.querySelector(".icone");
    icone.src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
    icone.style.display = "inline";
    // Exibe os dados do tempo
    document.querySelectorAll('.dados-tempo').forEach(el => el.style.display = 'block');
}

// Oculta os dados ao carregar a página
window.onload = function() {
    document.querySelectorAll('.dados-tempo').forEach(el => el.style.display = 'none');
    const icone = document.querySelector('.icone');
    if (icone) icone.style.display = 'none';
}
