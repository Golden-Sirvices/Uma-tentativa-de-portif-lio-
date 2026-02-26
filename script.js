document.getElementById('calcular').addEventListener('click', () => {
  const operacao = document.getElementById('operacao').value;
  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);
  const resultadoTexto = document.getElementById('resultado-texto');

  if (isNaN(num1)) {
    resultadoTexto.textContent = 'Digite pelo menos o primeiro número';
    return;
  }

  let resultado;

  switch (operacao) {
    case 'subtrair':
      resultado = num1 - (isNaN(num2) ? 0 : num2);
      break;
    case 'multiplicar':
      resultado = num1 * (isNaN(num2) ? 1 : num2);
      break;
    case 'dividir':
      resultado = num2 === 0 ? 'Erro: divisão por zero' : num1 / num2;
      break;
    case 'quadrado':
      resultado = num1 ** 2;
      break;
    case 'cubo':
      resultado = num1 ** 3;
      break;
  }

  resultadoTexto.textContent = resultado;
});
