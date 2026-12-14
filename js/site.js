/* Recherche et filtres adaptés de Portfolio-Demo par Cao Tri DO (licence ISC). */
(function () {
    const $ = (id) => document.getElementById(id);
    const list = $('list'), q = $('q'), btns = document.querySelectorAll('.f'), count = $('count'), none = $('none'), themeBtn = $('themeBtn');
    let filter = 'all';
    const esc = (t) => { const s = document.createElement('span'); s.textContent = t; return s.innerHTML; };
    const card = (p) => `<article class="card" style="--c:${esc(p.color)}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.alt || '')}" loading="lazy">` : ''}
        <div class="cb"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><p class="ctx">${esc(p.contexte)}</p><h3>${esc(p.titre)}</h3>
        <p class="role-l"><b>Mon rôle :</b> ${esc(p.role)}</p><p>${esc(p.description)}</p>
        ${p.chiffre ? `<p><span class="kpi">${esc(p.chiffre)}</span> <span class="ctx">${esc(p.legende)}</span></p>` : ''}
        <p class="tools">${esc(p.outils)}</p>${p.lien ? `<a class="lnk" href="${esc(p.lien)}">${esc(p.lienLabel || 'Voir')}</a>` : ''}</div></article>`;
    function apply() {
        const t = q.value.toLowerCase().trim(); let n = 0;
        list.querySelectorAll('.card').forEach((el, i) => {
            const p = PROJECTS[i], txt = [p.titre, p.contexte, p.role, p.description, p.outils].join(' ').toLowerCase();
            const ok = (filter === 'all' || p.categorie === filter) && (!t || txt.includes(t));
            el.hidden = !ok; if (ok) n++;
        });
        count.textContent = n + (n > 1 ? ' projets' : ' projet'); none.hidden = n !== 0;
    }
    list.innerHTML = PROJECTS.map(card).join('');
    q.addEventListener('input', apply);
    btns.forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; btns.forEach((o) => o.setAttribute('aria-pressed', String(o === b))); apply(); }));
    $('reset').addEventListener('click', () => { q.value = ''; btns[0].click(); q.focus(); });
    document.querySelectorAll('[data-email]').forEach((a) => (a.href = 'mailto:' + PROFILE.email));
    ['github', 'linkedin', 'cv'].forEach((k) => document.querySelectorAll(`[data-profile="${k}"]`).forEach((a) => (PROFILE[k] ? (a.href = PROFILE[k]) : (a.hidden = true))));
    const get = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
    function theme(t) { document.documentElement.setAttribute('data-theme', t); themeBtn.textContent = t === 'dark' ? 'Mode clair' : 'Mode sombre'; try { localStorage.setItem('theme', t); } catch {} }
    theme(get() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    themeBtn.addEventListener('click', () => theme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
    $('year').textContent = new Date().getFullYear();
    apply();
})();
