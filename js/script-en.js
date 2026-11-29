// Select both search bars and all news articles
const barrasPesquisa = document.querySelectorAll('input[name="barraPesquisa"]');
const noticias = document.querySelectorAll("figure");

// Configure each search bar
barrasPesquisa.forEach(function (barra) {
  const resultados = barra.parentElement.querySelector(".resultadosBusca");

  barra.addEventListener("input", function () {
    const pesquisa = barra.value.toLowerCase().trim();
    resultados.innerHTML = "";

    if (pesquisa === "") {
      resultados.classList.remove("ativo");
      return;
    }

    let quantidadeResultados = 0;

    noticias.forEach(function (noticia) {
      const legenda = noticia.querySelector("figcaption");

      const textoNoticia = (legenda ? legenda.textContent : noticia.textContent)
        .replace(/\s+/g, " ")
        .trim();

      if (textoNoticia.toLowerCase().includes(pesquisa)) {
        const resultado = document.createElement("button");

        resultado.type = "button";
        resultado.classList.add("resultadoBusca");
        resultado.textContent = textoNoticia;

        resultado.addEventListener("click", function () {
          noticia.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

          resultados.classList.remove("ativo");
        });

        resultados.appendChild(resultado);
        quantidadeResultados++;
      }
    });

    if (quantidadeResultados === 0) {
      const mensagem = document.createElement("p");

      mensagem.classList.add("semResultado");
      mensagem.textContent = "No news found";

      resultados.appendChild(mensagem);
    }

    resultados.classList.add("ativo");
  });
});

// Close the result lists when clicking outside the search fields
document.addEventListener("click", function (evento) {
  barrasPesquisa.forEach(function (barra) {
    const campo = barra.closest(".campoPesquisa");

    if (!campo.contains(evento.target)) {
      const resultados = campo.querySelector(".resultadosBusca");
      resultados.classList.remove("ativo");
    }
  });
});