// TennisTavoloManager - pronostico.js  (PWA cloud)
// 21/11 (versione 1.6.2): il pronostico di un incontro delle nostre squadre
// e la formazione migliore, calcolati dal PC (forza degli atleti) e arrivati
// con la tabella pronostici (sync.js: tenuta per intero in 'meta', come i
// tornei). Si apre dalla scheda dell'incontro ("📈 Pronostico", solo se il
// PC ne ha mandato uno: con "Pronostici sui telefoni" spento non c'e') e
// disegna dentro #inCorpo. Disegno in comune.js (prHtml), uguale alla PWA
// in rete locale. Solo lettura, anche senza rete.

let pr = null;          // uid dell'incontro aperto

// Il pronostico dell'incontro, o null
async function prDi(uidIncontro) {
    const elenco = (await metaLeggi('pronostici')) || [];
    return elenco.find(r => r.incontro_uid === uidIncontro && !r.eliminato) || null;
}

async function prApri(uid) {
    const c = $('#inCorpo');
    if (!c) return;
    const [riga, inc] = await Promise.all([prDi(uid), leggi('incontri', uid)]);
    let dati = null;
    try { dati = riga ? JSON.parse(riga.dati) : null; } catch { dati = null; }
    if (!dati) { pr = null; inScheda(uid); return; }
    pr = uid;
    const finale = inc?.stato === 'Terminato' && inc.punti_casa != null ? [inc.punti_casa, inc.punti_ospite] : null;
    c.innerHTML = prHtml(dati, riga.calcolato_il, finale, 'Incontro');
    window.scrollTo(0, 0);
    $('#prIndietro').onclick = () => { pr = null; inScheda(uid); };
}
