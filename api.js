// Forbindelsen mellem siderne og bagsiden i Google.
var KK_API = (function () {
  var N = 'kk_session';
  function hent(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function saet(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function kald(a, data) {
    var o = { a: a }; for (var k in data || {}) o[k] = data[k];
    var s = hent(N); if (s) o.s = s;
    return fetch(KK_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o), redirect: 'follow' })
      .then(function (r) { if (!r.ok) throw new Error('net'); return r.json(); });
  }
  return { kald: kald, session: function () { return hent(N); }, gemSession: function (s) { saet(N, s); } };
})();
