const password = document.querySelector("#password");
const meter = document.querySelector("#meter");
const score = document.querySelector("#score");
const tips = document.querySelector("#tips");

function evaluatePassword() {
  const value = password.value;
  const checks = [
    [value.length >= 12, "Use pelo menos 12 caracteres."],
    [/[A-Z]/.test(value), "Adicione letras maiúsculas."],
    [/[a-z]/.test(value), "Adicione letras minúsculas."],
    [/\d/.test(value), "Adicione números."],
    [/[^A-Za-z0-9]/.test(value), "Adicione símbolos."],
    [!/(123|senha|password|admin)/i.test(value), "Evite padrões óbvios."]
  ];
  const ok = checks.filter(([passed]) => passed).length;
  const points = Math.round((ok / checks.length) * 100);
  meter.value = points;
  score.textContent = `${points}/100`;
  tips.innerHTML = checks.filter(([passed]) => !passed).map(([, tip]) => `<li>${tip}</li>`).join("") || "<li>Boa para laboratório. Use gerenciador de senhas na vida real.</li>";
}

function updateRisk() {
  const count = document.querySelectorAll(".flag:checked").length;
  document.querySelector("#risk").textContent = `Risco: ${count >= 3 ? "alto" : count >= 1 ? "médio" : "baixo"}`;
}

function scanLogs() {
  const lines = document.querySelector("#logs").value.split("\n");
  const failed = lines.filter((line) => /failed|erro|negado|unauthorized/i.test(line));
  const ips = failed.map((line) => line.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/)?.[0]).filter(Boolean);
  const counts = ips.reduce((map, ip) => ({ ...map, [ip]: (map[ip] || 0) + 1 }), {});
  const suspicious = Object.entries(counts).filter(([, count]) => count >= 3);
  document.querySelector("#result").textContent = `Falhas encontradas: ${failed.length}
IPs recorrentes: ${JSON.stringify(counts, null, 2)}
Alerta: ${suspicious.length ? "possível brute force defensivo detectado" : "sem padrão crítico"}`;
}

password.addEventListener("input", evaluatePassword);
document.querySelectorAll(".flag").forEach((flag) => flag.addEventListener("change", updateRisk));
document.querySelector("#scan").addEventListener("click", scanLogs);
evaluatePassword();
scanLogs();
