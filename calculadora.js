function adicionar(valor) {// Função para adicionar um valor ao visor
  document.getElementById('visor').value += valor; // Pega o elemento com id "visor" e adiciona o valor ao final
}


function limpar() {// Função para limpar o visor
  document.getElementById('visor').value = ''; // Define o valor do visor como vazio (apaga tudo)
}

function apagar() {// Função para apagar o último caractere
  var visor = document.getElementById('visor'); // Pega o elemento do visor
  visor.value = visor.value.slice(0, -1); // Remove o último caractere da string exibida
}

function calcular() {// Função para calcular o resultado
  var visor = document.getElementById('visor'); // Pega o elemento do visor
  try {
    // Usa a função eval() para calcular o resultado da expressão digitada
    visor.value = eval(visor.value);
  } catch (error) {
    // Se houver erro na expressão, mostra "Erro" no visor
    visor.value = 'Erro';
  }
}
