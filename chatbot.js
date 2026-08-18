/* ZenLabs Hub Chatbot — client-side KB retrieval + /api/chat LLM call.
 *
 * KB format (kb/kb-chunks.json): chunks with TF keywords + global IDF, built
 * from context/*.md by build_kb.py. Retrieval is TF-IDF cosine similarity in
 * the browser (no embeddings, no vector DB). The LLM call goes through the
 * FastAPI /api/chat endpoint so the Azure keys stay server-side.
 */
(function () {
  'use strict';

  var STOP_WORDS = new Set([
    'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'could', 'should', 'may', 'might', 'can', 'shall', 'you', 'your',
    'we', 'our', 'they', 'their', 'it', 'its', 'this', 'that', 'these',
    'those', 'not', 'no', 'nor', 'so', 'if', 'then', 'than', 'too',
    'very', 'just', 'about', 'above', 'after', 'again', 'all', 'also',
    'any', 'because', 'before', 'between', 'both', 'each', 'few', 'more',
    'most', 'other', 'some', 'such', 'only', 'own', 'same', 'into',
    'over', 'under', 'up', 'out', 'off', 'down', 'here', 'there',
    'when', 'where', 'why', 'how', 'which', 'who', 'whom', 'what',
    'through', 'during', 'while', 'use', 'used', 'using', 'one', 'two',
    'as', 'per', 'via', 'within', 'across', 'every',
  ]);

  var MIN_SCORE = 0.04;
  var TOP_K = 5;
  var kbIndex = null;
  var messages = [];
  var isLoading = false;
  var msgCounter = 0;

  function tokenize(text) {
    return text.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter(function (w) { return w.length > 1 && !STOP_WORDS.has(w); });
  }

  function stem(word) {
    if (word.endsWith('ing') && word.length > 5) return word.slice(0, -3);
    if (word.endsWith('tion') && word.length > 6) return word.slice(0, -4);
    if (word.endsWith('ment') && word.length > 6) return word.slice(0, -4);
    if (word.endsWith('ness') && word.length > 6) return word.slice(0, -4);
    if (word.endsWith('able') && word.length > 6) return word.slice(0, -4);
    if (word.endsWith('s') && word.length > 3 && !word.endsWith('ss')) return word.slice(0, -1);
    if (word.endsWith('ed') && word.length > 4) return word.slice(0, -2);
    if (word.endsWith('ly') && word.length > 4) return word.slice(0, -2);
    return word;
  }

  function search(query) {
    if (!kbIndex || !kbIndex.chunks || !kbIndex.chunks.length) return [];
    var stemmed = tokenize(query).map(stem);
    if (!stemmed.length) return [];
    var qtf = {};
    stemmed.forEach(function (t) { qtf[t] = (qtf[t] || 0) + 1; });
    var maxTf = Math.max.apply(null, Object.keys(qtf).map(function (k) { return qtf[k]; }).concat([1]));
    Object.keys(qtf).forEach(function (k) { qtf[k] = qtf[k] / maxTf; });

    var scored = [];
    kbIndex.chunks.forEach(function (chunk) {
      var dot = 0, qNorm = 0, cNorm = 0;
      stemmed.forEach(function (term) {
        var qt = qtf[term] || 0;
        var idf = kbIndex.globalIdf[term] || 0.5;
        var ct = chunk.keywords[term] || 0;
        dot += qt * idf * ct * idf;
        qNorm += (qt * idf) * (qt * idf);
        cNorm += (ct * idf) * (ct * idf);
      });
      if (!cNorm || !qNorm) return;
      var score = (dot / (Math.sqrt(qNorm) * Math.sqrt(cNorm))) * (chunk.boost || 1);
      if (score >= MIN_SCORE) scored.push({ chunk: chunk, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });

    var seen = {};
    var top = [];
    for (var i = 0; i < scored.length; i++) {
      var key = scored[i].chunk.section.slice(0, 60);
      if (seen[key]) continue;
      seen[key] = true;
      top.push(scored[i]);
      if (top.length >= TOP_K) break;
    }
    return top;
  }

  var SYSTEM_PROMPT = [
    'You are the ZenLabs Assistant for the All in One Application Hub. You help users understand the ZenLabs applications in the hub — their purpose, capabilities, architecture, agent pipelines, tech stack and deployment.',
    '',
    'RULES:',
    '- Answer ONLY from the provided context documents below.',
    '- If the context does not contain enough information, say: "I don\'t have enough information on that in my knowledge base. Try asking about a specific application."',
    '- Be concise. Prefer bullet points over long paragraphs.',
    '- Always cite your sources using the [source: filename] format.',
    '- Do not invent features or capabilities not mentioned in the context.',
  ].join('\n');

  function buildMessages(results, history, userText) {
    var system = SYSTEM_PROMPT;
    if (!results.length) {
      system += '\n\nNo relevant context documents were found for this query.';
    } else {
      system += '\n\n' + results.map(function (r, i) {
        return '--- CONTEXT ' + (i + 1) + ' [source: ' + r.chunk.source + '#' + r.chunk.section + '] (relevance: ' +
          Math.round(r.score * 100) + '%) ---\n' + r.chunk.content;
      }).join('\n\n');
    }
    var msgs = [{ role: 'system', content: system }];
    history.slice(-8).forEach(function (m) {
      if (!m.isLoading) msgs.push({ role: m.role, content: m.content });
    });
    msgs.push({ role: 'user', content: userText });
    return msgs;
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ── UI ─────────────────────────────────────────────────── */

  var drawerEl, fabEl, messagesEl, inputEl, sendEl, emptyEl;

  function el(tag, cls, parent) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (parent) parent.appendChild(node);
    return node;
  }

  function iconSvg(inner) {
    var wrap = document.createElement('span');
    wrap.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
    return wrap.firstChild;
  }

  function buildUI() {
    fabEl = el('button', 'chat-fab');
    fabEl.title = 'Ask ZenLabs Assistant';
    fabEl.setAttribute('aria-label', 'Open assistant');
    fabEl.appendChild(iconSvg('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'));
    fabEl.onclick = function () { toggleDrawer(); };

    drawerEl = el('div', 'chat-drawer');
    drawerEl.style.display = 'none';

    var header = el('div', 'chat-drawer-header', drawerEl);
    var brand = el('div', 'chat-brand', header);
    var logo = el('div', 'chat-logo', brand);
    logo.textContent = 'AI';
    var titleWrap = el('div', null, brand);
    var title = el('div', 'chat-title', titleWrap);
    title.textContent = 'ZenLabs Assistant';
    var sub = el('div', 'chat-subtitle', titleWrap);
    sub.textContent = 'Powered by the application knowledge base';

    var actions = el('div', 'chat-header-actions', header);
    var clearBtn = el('button', 'chat-icon-btn', actions);
    clearBtn.title = 'Clear chat';
    clearBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
    clearBtn.onclick = function () { messages = []; renderMessages(); };
    var closeBtn = el('button', 'chat-icon-btn', actions);
    closeBtn.title = 'Close';
    closeBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
    closeBtn.onclick = function () { toggleDrawer(); };

    messagesEl = el('div', 'chat-messages', drawerEl);
    emptyEl = el('div', 'chat-empty', messagesEl);
    var emoji = el('div', 'chat-empty-emoji', emptyEl);
    emoji.textContent = '🤖';
    var et = el('div', 'chat-empty-title', emptyEl);
    et.textContent = 'How can I help you?';
    var es = el('div', 'chat-empty-sub', emptyEl);
    es.textContent = 'Ask me anything about the ZenLabs applications — capabilities, architecture, agents or deployment.';
    var suggestions = [
      'What is Digital Onboarding and how fast can it open a bank account?',
      'What does ZenArc do and which agents are in its pipeline?',
      'How does License Optimizer detect waste and save money?',
      'What is Assure AI and what are its 7 quality pillars?',
      'List the payment-related applications in the hub.',
    ];
    suggestions.forEach(function (q) {
      var b = el('button', 'chat-suggestion', emptyEl);
      b.textContent = q;
      b.onclick = function () { send(q); };
    });

    var inputRow = el('div', 'chat-input-row', drawerEl);
    inputEl = el('input', 'chat-input', inputRow);
    inputEl.type = 'text';
    inputEl.placeholder = 'Ask about an application…';
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendInput();
      }
    });
    sendEl = el('button', 'chat-send', inputRow);
    sendEl.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
    sendEl.onclick = function () { sendInput(); };

    document.body.appendChild(fabEl);
    document.body.appendChild(drawerEl);
    renderMessages();
  }

  function toggleDrawer() {
    var open = drawerEl.style.display !== 'none';
    drawerEl.style.display = open ? 'none' : '';
    if (!open) setTimeout(function () { inputEl.focus(); }, 50);
  }

  function renderMessages() {
    messagesEl.innerHTML = '';
    if (!messages.length) {
      messagesEl.appendChild(emptyEl);
      return;
    }
    messages.forEach(function (m) {
      var row = el('div', 'chat-row ' + m.role, messagesEl);
      var avatar = el('div', 'chat-avatar', row);
      avatar.textContent = m.role === 'user' ? 'U' : 'AI';
      var wrap = el('div', 'chat-bubble-wrap', row);
      var bubble = el('div', 'chat-bubble', wrap);
      if (m.isLoading) {
        var typing = el('div', 'chat-typing', bubble);
        el('span', null, typing); el('span', null, typing); el('span', null, typing);
      } else {
        bubble.innerHTML = esc(m.content);
      }
      if (m.citations && m.citations.length) {
        var cites = el('div', 'chat-citations', wrap);
        m.citations.forEach(function (c) {
          var badge = el('span', 'chat-citation', cites);
          badge.title = c.chunk.source + ' → ' + c.chunk.section;
          badge.innerHTML = '<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg> ' +
            esc(c.chunk.source.replace(/\.md$/i, '').replace(/-/g, ' '));
        });
      }
      var time = el('div', 'chat-time', wrap);
      time.textContent = new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function sendInput() {
    var text = inputEl.value.trim();
    if (!text || isLoading) return;
    inputEl.value = '';
    send(text);
  }

  function send(text) {
    if (isLoading) return;
    messages.push({ id: 'msg-' + Date.now() + '-' + (++msgCounter), role: 'user', content: text, timestamp: Date.now() });
    var placeholder = { id: 'msg-' + Date.now() + '-' + (++msgCounter), role: 'assistant', content: '', timestamp: Date.now(), isLoading: true };
    messages.push(placeholder);
    isLoading = true;
    renderMessages();

    var results = search(text);
    var history = messages.filter(function (m) { return !m.isLoading; });
    var llmMessages = buildMessages(results, history, text);

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: llmMessages }),
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        placeholder.content = data.answer || 'No answer returned.';
        placeholder.citations = results;
        placeholder.isLoading = false;
      })
      .catch(function (err) {
        placeholder.content = err && err.name === 'TypeError' && /fetch/i.test(err.message)
          ? 'Backend is not reachable. Open the hub through the server URL (http://localhost:8090), not as a file. If the server is not running, start it with: python -m uvicorn server:app --port 8090'
          : 'Something went wrong: ' + err.message;
        placeholder.citations = results;
        placeholder.isLoading = false;
      })
      .finally(function () {
        isLoading = false;
        renderMessages();
      });
  }

  function loadKb() {
    return fetch('kb/kb-chunks.json')
      .then(function (r) {
        if (!r.ok) throw new Error('KB not found');
        return r.json();
      })
      .then(function (data) { kbIndex = data; })
      .catch(function () {
        kbIndex = { version: 0, builtAt: '', totalChunks: 0, chunks: [], globalIdf: {} };
      });
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildUI();
    loadKb();
  });
})();
