async function chamar() {
  const id = Math.floor(Math.random() * 7500); // aumenta a faixa de IDs para garantir mais personagens
  const resposta = `https://api.disneyapi.dev/character/${id}`;

  try {
    const resp = await fetch(resposta);
    const obj = await resp.json();

    // Verifica se a resposta tem dados válidos
    if (!obj.data || !obj.data.name) {
      document.getElementById("personagem").innerHTML = "<p>Personagem não encontrado!</p>";
      document.getElementById("nome").innerHTML = "";
      return;
    }

    const person = obj.data;

    // Garante que existe imagem (alguns personagens não têm)
    const imagem = person.imageUrl ? person.imageUrl : "https://via.placeholder.com/200x200?text=Sem+Imagem";

    document.getElementById("personagem").innerHTML = `<img src="${imagem}" alt="${person.name}">`;
    document.getElementById("nome").innerHTML = `O nome do personagem: <strong>${person.name}</strong>`;
  } catch (erro) {
    console.error("Erro ao buscar personagem:", erro);
    document.getElementById("personagem").innerHTML = "<p>Erro ao carregar personagem.</p>";
    document.getElementById("nome").innerHTML = "";
  }
}

// Mostra um personagem ao abrir a página
chamar();
