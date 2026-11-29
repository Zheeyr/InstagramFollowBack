/*
 * Instagram — abonnements qui ne te suivent pas en retour.
 * Version lecture seule, sans dépendance, sans collecte externe.
 *
 * Usage : connecté sur https://www.instagram.com, ouvrir la console du navigateur
 * (F12 > Console), puis coller l'INTEGRALITE de ce script.
 *
 * Sécurité : uniquement des requêtes GET vers www.instagram.com ; aucun POST,
 * unfollow, mot de passe, stockage local, service tiers ou code téléchargé.
 * Attention : endpoints Instagram non officiels, pouvant changer ou être limités.
 */
(async () => {
  'use strict';

  const HOST = 'https://www.instagram.com';
  const PANEL_ID = 'ig-verification-followback-safe';
  const PAGE_SIZE = 50;
  const MAX_PAGES_PER_LIST = 250;
  const WAIT_BETWEEN_PAGES_MS = 1700;
  const LONG_PAUSE_EVERY = 12;
  const LONG_PAUSE_MS = 18000;

  if (location.origin !== HOST) {
    alert('Ouvre https://www.instagram.com et connecte-toi avant de lancer ce script.');
    return;
  }
  if (document.getElementById(PANEL_ID)) {
    alert('Le vérificateur est déjà ouvert.');
    return;
  }

  const cookieValue = (name) => {
    const entry = document.cookie.split('; ').find(part => part.startsWith(name + '='));
    return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
  };
  const userId = cookieValue('ds_user_id');
  if (!userId || !/^\d+$/.test(userId)) {
    alert('Impossible de lire ton identifiant de session Instagram (ds_user_id). Rien n’a été exécuté. Utilise plutôt l’export JSON officiel d’Instagram.');
    return;
  }

  // Crée les éléments avec textContent : aucun HTML externe n'est interprété.
  const make = (tag, text, parent) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  };
  const panel = make('section');
  panel.id = PANEL_ID;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Vérificateur Instagram, lecture seule');
  Object.assign(panel.style, {
    position: 'fixed', inset: 'auto 16px 16px auto', width: 'min(460px, calc(100vw - 32px))',
    maxHeight: '85vh', overflow: 'auto', zIndex: '2147483647',
    color: '#f5f5f5', background: '#151515', border: '1px solid #525252',
    borderRadius: '12px', padding: '16px', boxShadow: '0 12px 40px #000a',
    font: '14px system-ui, sans-serif', lineHeight: '1.5'
  });
  const heading = make('h2', 'Qui ne me suit pas en retour ?', panel);
  heading.style.cssText = 'font-size:18px;font-weight:700;margin:0 0 8px';
  const note = make('p', 'Lecture seule : aucune action sur tes abonnements. Les résultats restent dans ce navigateur.', panel);
  note.style.cssText = 'margin:0 0 10px;color:#c5c5c5';
  const status = make('p', 'Initialisation…', panel);
  status.setAttribute('aria-live', 'polite');
  const controls = make('div', undefined, panel);
  controls.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin:8px 0';
  const button = (label) => {
    const el = make('button', label, controls);
    el.type = 'button';
    el.style.cssText = 'background:#313131;border:1px solid #666;color:white;padding:7px 10px;border-radius:7px;cursor:pointer';
    return el;
  };
  const stop = button('Arrêter');
  const close = button('Fermer');
  const copy = button('Copier les pseudos');
  const csv = button('Exporter CSV');
  copy.disabled = csv.disabled = true;
  const search = make('input', undefined, panel);
  search.placeholder = 'Filtrer les résultats…';
  search.setAttribute('aria-label', 'Filtrer les comptes');
  search.style.cssText = 'box-sizing:border-box;width:100%;margin:8px 0;padding:9px;color:white;background:#242424;border:1px solid #666;border-radius:7px';
  search.disabled = true;
  const resultsBox = make('div', undefined, panel);
  resultsBox.style.cssText = 'max-height:40vh;overflow:auto';
  document.body.appendChild(panel);

  const controller = new AbortController();
  let stopped = false;
  let completed = false;
  let unmatched = [];
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const cancel = () => { stopped = true; controller.abort(); };
  stop.onclick = () => { cancel(); status.textContent = 'Analyse arrêtée. Aucune conclusion partielle affichée.'; stop.disabled = true; };
  close.onclick = () => { cancel(); panel.remove(); };

  const normalizeIds = user => [user.pk, user.pk_id, user.id]
    .filter(x => x !== undefined && x !== null && String(x).trim() !== '')
    .map(x => String(x));

  async function getAll(kind) {
    const all = new Map();
    let next = null;
    const seenCursors = new Set();

    for (let page = 1; page <= MAX_PAGES_PER_LIST; page++) {
      if (stopped) throw new Error('Analyse annulée');
      status.textContent = `${kind === 'followers' ? 'Abonnés' : 'Abonnements'} : page ${page}, ${all.size} comptes récupérés…`;

      const url = new URL(`${HOST}/api/v1/friendships/${userId}/${kind}/`);
      url.searchParams.set('count', String(PAGE_SIZE));
      if (next) url.searchParams.set('max_id', next);

      const response = await fetch(url.toString(), {
        method: 'GET',
        credentials: 'same-origin',
        redirect: 'error',
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'X-IG-App-ID': '936619743392459',
          'X-ASBD-ID': '129477',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
      if (!response.ok) {
        throw new Error(`Instagram a répondu HTTP ${response.status} (${kind}). Si c'est 429 ou 403, arrête les essais et réessaie un autre jour.`);
      }
      const data = await response.json();
      if (!data || data.status === 'fail' || !Array.isArray(data.users)) {
        throw new Error(`Réponse Instagram inattendue (${kind}). Analyse non fiable.`);
      }
      if (data.users.length === 0 && data.has_more !== false && data.next_max_id) {
        throw new Error(`Page vide avec pages suivantes annoncées (${kind}).`);
      }
      for (const user of data.users) {
        const ids = normalizeIds(user);
        const username = typeof user.username === 'string' ? user.username.trim() : '';
        if (!ids.length || !username) throw new Error(`Compte sans identifiant/pseudo (${kind}).`);
        all.set(ids[0], { ids, username, fullname: String(user.full_name || '') });
      }

      const cursor = data.next_max_id;
      if (data.has_more === false) return [...all.values()];
      if (!cursor) {
        // En cas d'ambiguïté, on refuse de conclure à partir d'une liste partielle.
        if (data.has_more === true || data.users.length >= PAGE_SIZE) {
          throw new Error(`Pagination incomplète ou ambiguë (${kind}).`);
        }
        return [...all.values()];
      }
      const asString = String(cursor);
      if (seenCursors.has(asString)) throw new Error(`Pagination répétée (${kind}).`);
      seenCursors.add(asString);
      next = asString;
      if (page >= MAX_PAGES_PER_LIST) throw new Error(`Limite de sécurité atteinte (${MAX_PAGES_PER_LIST} pages de ${kind}). Aucun résultat incomplet n'est présenté.`);
      await sleep(page % LONG_PAUSE_EVERY === 0 ? LONG_PAUSE_MS : WAIT_BETWEEN_PAGES_MS);
    }
    throw new Error(`Fin de boucle imprévue (${kind}).`);
  }

  const escCSV = value => '"' + String(value).replaceAll('"', '""') + '"';
  const exportCSV = rows => {
    // Prefixe les cellules pour éviter l'interprétation de formules dans Excel.
    const safeCell = v => /^[=+@\-\t\r]/.test(String(v)) ? "'" + v : v;
    return ['pseudo,nom,url', ...rows.map(u =>
      [safeCell(u.username), safeCell(u.fullname), `${HOST}/${encodeURIComponent(u.username)}/`]
        .map(escCSV).join(','))].join('\r\n');
  };
  const download = (filename, content, mime) => {
    const url = URL.createObjectURL(new Blob(['\uFEFF', content], { type: mime }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    panel.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };

  function render() {
    resultsBox.replaceChildren();
    const q = search.value.toLowerCase();
    const matches = unmatched.filter(u => `${u.username} ${u.fullname}`.toLowerCase().includes(q));
    const visible = matches.slice(0, 250);
    make('p', `${matches.length} résultat(s) correspondant à la recherche sur ${unmatched.length}. ${matches.length > 250 ? 'Seuls les 250 premiers sont affichés, mais le CSV contient la liste complète.' : ''}`, resultsBox);
    for (const user of visible) {
      const row = make('div', undefined, resultsBox);
      row.style.cssText = 'border-bottom:1px solid #444;padding:6px 0';
      const a = make('a', `@${user.username}`, row);
      a.href = `${HOST}/${encodeURIComponent(user.username)}/`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:#8ac8ff;text-decoration:underline';
      if (user.fullname) make('div', user.fullname, row).style.color = '#bbb';
    }
  }
  search.oninput = render;
  copy.onclick = async () => {
    if (!completed) return;
    try {
      await navigator.clipboard.writeText(unmatched.map(u => u.username).join('\n'));
      status.textContent = 'Pseudos copiés dans le presse-papiers.';
    } catch (e) {
      status.textContent = 'Copie impossible via le presse-papiers. Utilise Exporter CSV.';
    }
  };
  csv.onclick = () => {
    if (!completed) return;
    download('instagram-ne-me-suivent-pas.csv', exportCSV(unmatched), 'text/csv;charset=utf-8');
  };

  try {
    const followers = await getAll('followers');
    const following = await getAll('following');
    if (stopped) throw new Error('Analyse annulée');

    const followerIds = new Set(followers.flatMap(user => user.ids));
    const followerNames = new Set(followers.map(user => user.username.toLowerCase()));
    unmatched = following.filter(user =>
      !user.ids.some(id => followerIds.has(id)) && !followerNames.has(user.username.toLowerCase())
    ).sort((a, b) => a.username.localeCompare(b.username, 'fr'));

    completed = true;
    status.textContent = `Terminé : ${followers.length} abonnés, ${following.length} abonnements. ${unmatched.length} compte(s) ne te suivent pas en retour.`;
    stop.disabled = true;
    copy.disabled = csv.disabled = search.disabled = false;
    render();
  } catch (error) {
    if (!stopped) {
      status.textContent = `Analyse interrompue : ${error.message}. Aucun résultat partiel affiché.`;
      console.warn('Vérificateur Instagram :', error);
    }
    stop.disabled = true;
  }
})();
