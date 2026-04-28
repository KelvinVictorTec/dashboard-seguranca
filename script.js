let dados = JSON.parse(localStorage.getItem("dados")) || [];

function registrar(){
  let data = document.getElementById("data").value;
  let tipo = document.getElementById("tipo").value;
  let setor = document.getElementById("setor").value;

  if(!data || !setor){
    alert("Preencha todos os campos!");
    return;
  }

  dados.push({data, tipo, setor});

  localStorage.setItem("dados", JSON.stringify(dados));

  atualizar();
}