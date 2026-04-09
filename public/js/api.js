// ============================================================
// api.js — Dados de desigualdade em tempo real (World Bank)
// Endpoint: api.worldbank.org — gratuito, sem chave de API
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    buscarDadosAPI(); // Carrega Brasil por padrão ao abrir a página
});

async function buscarDadosAPI() {
    const div    = document.getElementById('api-resultado');
    const pais   = document.getElementById('paisSelect').value;

    div.innerHTML = '<p class="api-loading">Buscando dados...</p>';

    try {
        // SI.POV.GINI = Índice Gini (0 = total igualdade / 100 = total desigualdade)
        const url = `https://api.worldbank.org/v2/country/${pais}/indicator/SI.POV.GINI?format=json&mrv=5&per_page=5`;
        const res  = await fetch(url);
        const data = await res.json();

        const registros = data[1];
        const comValor  = registros ? registros.filter(r => r.value !== null) : [];

        if (comValor.length === 0) {
            div.innerHTML = '<p class="api-loading">Dados não disponíveis para este país.</p>';
            return;
        }

        const rec  = comValor[0];
        const gini = rec.value.toFixed(1);

        // Calcula largura da barra (Gini vai de 0 a 100, mas na prática até ~65)
        const pct = Math.min((rec.value / 65) * 100, 100).toFixed(0);

        // Define cor da barra conforme nível do Gini
        let corBarra = '#22C55E'; // verde = baixo
        if (rec.value >= 35) corBarra = '#F59E0B'; // amarelo = médio
        if (rec.value >= 45) corBarra = '#C01D6A'; // rosa = alto

        div.innerHTML = `
            <div class="gini-card">
                <p class="gini-pais">${rec.country.value}</p>
                <div class="gini-row">
                    <span class="gini-label">Índice Gini</span>
                    <span class="gini-val">${gini}</span>
                </div>
                <div class="gini-row">
                    <span class="gini-label">Ano de referência</span>
                    <span class="gini-val">${rec.date}</span>
                </div>
                <div class="gini-bar-wrap">
                    <div class="gini-bar-bg">
                        <div class="gini-bar-fill" style="width:${pct}%; background:${corBarra};"></div>
                    </div>
                    <div class="gini-bar-labels">
                        <span>0 — igualdade</span>
                        <span>desigualdade — 65+</span>
                    </div>
                </div>
                <p class="gini-obs">
                    Valores acima de 40 são considerados altos. O Brasil historicamente
                    fica entre 50 e 55 — um dos maiores do mundo.
                </p>
            </div>
        `;

    } catch (err) {
        console.error('Erro na API:', err);
        div.innerHTML = '<p class="api-loading">Erro ao buscar dados. Verifique sua conexão.</p>';
    }
}
