function calcular() {
  const entrada = document.getElementById("hora").value;
  const [hora, minuto] = entrada.split(":").map(Number);

  const data = new Date();
  data.setHours(hora);
  data.setMinutes(minuto);
  data.setMinutes(data.getMinutes() + 100);

  const horaFinal = data.getHours().toString().padStart(2, "0");
  const minutoFinal = data.getMinutes().toString().padStart(2, "0");

  document.getElementById("resultado").innerText = `Novo horário: ${horaFinal}:${minutoFinal}`;
}

function resetar() {
  document.getElementById("hora").value = "";         // Limpa o campo de entrada
  document.getElementById("resultado").innerText = ""; // Limpa o resultado
}
