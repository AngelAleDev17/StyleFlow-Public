// ============================================================
// STYLEFLOW BOT — Asistente IA con acceso a Supabase
// Incluir en todas las páginas DESPUÉS de config.js:
//   <script src="../styleflow-bot.js"></script>
// o desde la raíz:
//   <script src="StyleFlow/styleflow-bot.js"></script>
// ============================================================

(function () {
  'use strict';

  // ── Detectar prefijo de ruta relativa ──────────────────────
  const path = window.location.pathname;
  const depth = (path.match(/\//g) || []).length;
  const prefix = depth <= 2 ? 'StyleFlow/' : '../';

  // ── Inyectar estilos ───────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --bot-terra:  #C46E43;
      --bot-dark:   #1a1a1a;
      --bot-bg:     #faf9f7;
      --bot-border: #e8e2d9;
      --bot-shadow: 0 20px 60px rgba(0,0,0,0.18);
      --bot-radius: 16px;
    }

    /* ── Botón flotante ── */
    #sf-bot-fab {
      position: fixed; bottom: 24px; right: 24px; z-index: 9998;
      width: 56px; height: 56px; border-radius: 50%;
      background: var(--bot-terra); color: #fff;
      border: none; cursor: pointer;
      box-shadow: 0 4px 20px rgba(196,110,67,0.45);
      font-size: 1.4rem; display: flex; align-items: center; justify-content: center;
      transition: transform .2s, box-shadow .2s;
    }
    #sf-bot-fab:hover { transform: scale(1.08); box-shadow: 0 6px 28px rgba(196,110,67,0.55); }
    #sf-bot-fab .sf-bot-badge {
      position: absolute; top: -3px; right: -3px;
      width: 16px; height: 16px; border-radius: 50%;
      background: #ef4444; border: 2px solid #fff;
      display: none;
    }
    #sf-bot-fab .sf-bot-badge.show { display: block; }

    /* ── Ventana del chat ── */
    #sf-bot-window {
      position: fixed; bottom: 90px; right: 24px; z-index: 9999;
      width: 380px; max-width: calc(100vw - 32px);
      height: 560px; max-height: calc(100vh - 110px);
      background: var(--bot-bg); border: 1px solid var(--bot-border);
      border-radius: var(--bot-radius); box-shadow: var(--bot-shadow);
      display: flex; flex-direction: column;
      transform: scale(0.92) translateY(12px); opacity: 0;
      pointer-events: none;
      transition: transform .25s cubic-bezier(.34,1.56,.64,1), opacity .2s;
    }
    #sf-bot-window.open {
      transform: scale(1) translateY(0); opacity: 1; pointer-events: all;
    }

    /* ── Header ── */
    .sf-bot-header {
      background: var(--bot-dark); color: #fff;
      padding: 14px 16px; border-radius: var(--bot-radius) var(--bot-radius) 0 0;
      display: flex; align-items: center; gap: 10px; flex-shrink: 0;
    }
    .sf-bot-avatar {
      width: 36px; height: 36px; border-radius: 50%;
      background: var(--bot-terra);
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem; flex-shrink: 0;
    }
    .sf-bot-header-info { flex: 1; min-width: 0; }
    .sf-bot-header-name { font-weight: 600; font-size: .9rem; }
    .sf-bot-header-status { font-size: .72rem; color: rgba(255,255,255,.6); display: flex; align-items: center; gap: 4px; }
    .sf-bot-header-status::before { content:''; width:6px; height:6px; border-radius:50%; background:#22c55e; display:inline-block; }
    .sf-bot-close {
      background: none; border: none; color: rgba(255,255,255,.6);
      cursor: pointer; font-size: 1.1rem; padding: 4px; line-height: 1;
      transition: color .15s;
    }
    .sf-bot-close:hover { color: #fff; }

    /* ── Chips de acceso rápido ── */
    .sf-bot-chips {
      padding: 10px 12px 6px; display: flex; gap: 6px; flex-wrap: wrap; flex-shrink: 0;
      border-bottom: 1px solid var(--bot-border);
    }
    .sf-bot-chip {
      background: #fff; border: 1px solid var(--bot-border);
      border-radius: 20px; padding: 4px 10px;
      font-size: .72rem; cursor: pointer; color: var(--bot-dark);
      transition: all .15s; white-space: nowrap;
    }
    .sf-bot-chip:hover { background: var(--bot-terra); color: #fff; border-color: var(--bot-terra); }

    /* ── Mensajes ── */
    .sf-bot-messages {
      flex: 1; overflow-y: auto; padding: 14px 12px;
      display: flex; flex-direction: column; gap: 10px;
      scroll-behavior: smooth;
    }
    .sf-bot-messages::-webkit-scrollbar { width: 4px; }
    .sf-bot-messages::-webkit-scrollbar-thumb { background: var(--bot-border); border-radius: 4px; }

    .sf-bot-msg {
      max-width: 88%; display: flex; flex-direction: column; gap: 3px;
    }
    .sf-bot-msg.bot { align-self: flex-start; }
    .sf-bot-msg.user { align-self: flex-end; }

    .sf-bot-bubble {
      padding: 9px 12px; border-radius: 12px;
      font-size: .83rem; line-height: 1.5;
    }
    .sf-bot-msg.bot .sf-bot-bubble {
      background: #fff; border: 1px solid var(--bot-border);
      color: var(--bot-dark); border-bottom-left-radius: 4px;
    }
    .sf-bot-msg.user .sf-bot-bubble {
      background: var(--bot-terra); color: #fff; border-bottom-right-radius: 4px;
    }

    /* Tabla dentro del bot */
    .sf-bot-table-wrap { overflow-x: auto; margin-top: 6px; }
    .sf-bot-table {
      width: 100%; border-collapse: collapse; font-size: .75rem;
    }
    .sf-bot-table th {
      background: var(--bot-dark); color: #fff;
      padding: 5px 8px; text-align: left; font-weight: 600;
    }
    .sf-bot-table td {
      padding: 4px 8px; border-bottom: 1px solid var(--bot-border);
      color: var(--bot-dark);
    }
    .sf-bot-table tr:last-child td { border-bottom: none; }
    .sf-bot-table tr:nth-child(even) td { background: #f5f2ee; }

    /* Loader pulsante */
    .sf-bot-typing {
      display: flex; gap: 4px; padding: 10px 12px;
      background: #fff; border: 1px solid var(--bot-border);
      border-radius: 12px; border-bottom-left-radius: 4px;
      width: fit-content;
    }
    .sf-bot-typing span {
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--bot-terra); display: inline-block;
      animation: sfBotBounce .9s infinite;
    }
    .sf-bot-typing span:nth-child(2) { animation-delay: .15s; }
    .sf-bot-typing span:nth-child(3) { animation-delay: .3s; }
    @keyframes sfBotBounce {
      0%,60%,100% { transform: translateY(0); }
      30% { transform: translateY(-5px); }
    }

    /* ── Input ── */
    .sf-bot-input-area {
      padding: 10px 12px; border-top: 1px solid var(--bot-border);
      display: flex; gap: 8px; align-items: flex-end; flex-shrink: 0;
      background: #fff; border-radius: 0 0 var(--bot-radius) var(--bot-radius);
    }
    #sf-bot-input {
      flex: 1; border: 1px solid var(--bot-border); border-radius: 10px;
      padding: 8px 12px; font-size: .83rem; resize: none;
      font-family: inherit; color: var(--bot-dark); background: var(--bot-bg);
      outline: none; max-height: 80px; line-height: 1.4;
      transition: border-color .15s;
    }
    #sf-bot-input:focus { border-color: var(--bot-terra); }
    #sf-bot-send {
      width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
      background: var(--bot-terra); color: #fff; border: none; cursor: pointer;
      font-size: 1rem; display: flex; align-items: center; justify-content: center;
      transition: background .15s;
    }
    #sf-bot-send:hover { background: #b05e35; }
    #sf-bot-send:disabled { background: #ccc; cursor: not-allowed; }

    @media (max-width: 420px) {
      #sf-bot-window { right: 8px; left: 8px; width: auto; bottom: 80px; }
      #sf-bot-fab { bottom: 16px; right: 16px; }
    }
  `;
  document.head.appendChild(style);

  // ── HTML del bot ───────────────────────────────────────────
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <button id="sf-bot-fab" aria-label="Abrir asistente StyleFlow">
      🤖<span class="sf-bot-badge" id="sf-bot-badge"></span>
    </button>

    <div id="sf-bot-window" role="dialog" aria-label="Asistente StyleFlow">
      <div class="sf-bot-header">
        <div class="sf-bot-avatar">✦</div>
        <div class="sf-bot-header-info">
          <div class="sf-bot-header-name">Asistente StyleFlow</div>
          <div class="sf-bot-header-status">En línea · IA + Base de datos</div>
        </div>
        <button class="sf-bot-close" id="sf-bot-close" aria-label="Cerrar">✕</button>
      </div>

      <div class="sf-bot-chips" id="sf-bot-chips">
        <button class="sf-bot-chip" data-q="¿Cuántos productos hay en total?">📦 Productos</button>
        <button class="sf-bot-chip" data-q="Muestra las últimas 5 órdenes">🛒 Órdenes</button>
        <button class="sf-bot-chip" data-q="¿Cuáles son los mejores vendedores?">⭐ Vendedores</button>
        <button class="sf-bot-chip" data-q="¿Qué categorías tienen más productos?">🏷️ Categorías</button>
        <button class="sf-bot-chip" data-q="¿Cuántos usuarios están registrados?">👥 Usuarios</button>
        <button class="sf-bot-chip" data-q="Muestra productos con stock bajo (menos de 10 unidades)">⚠️ Stock bajo</button>
      </div>

      <div class="sf-bot-messages" id="sf-bot-msgs"></div>

      <div class="sf-bot-input-area">
        <textarea id="sf-bot-input" placeholder="Pregunta sobre productos, órdenes, usuarios…" rows="1"></textarea>
        <button id="sf-bot-send" aria-label="Enviar">➤</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);

  // ── Referencias ────────────────────────────────────────────
  const fab    = document.getElementById('sf-bot-fab');
  const win    = document.getElementById('sf-bot-window');
  const close  = document.getElementById('sf-bot-close');
  const msgs   = document.getElementById('sf-bot-msgs');
  const input  = document.getElementById('sf-bot-input');
  const send   = document.getElementById('sf-bot-send');
  const badge  = document.getElementById('sf-bot-badge');
  const chips  = document.getElementById('sf-bot-chips');

  let isOpen    = false;
  let isBusy    = false;
  let unread    = 0;
  let history   = []; // historial de conversación para contexto

  // ── Abrir / cerrar ─────────────────────────────────────────
  fab.addEventListener('click', () => {
    isOpen = !isOpen;
    win.classList.toggle('open', isOpen);
    fab.innerHTML = isOpen
      ? `✕<span class="sf-bot-badge" id="sf-bot-badge"></span>`
      : `🤖<span class="sf-bot-badge ${unread ? 'show' : ''}" id="sf-bot-badge"></span>`;
    if (isOpen) { unread = 0; input.focus(); scrollBottom(); }
  });
  close.addEventListener('click', () => {
    isOpen = false; win.classList.remove('open');
    fab.innerHTML = `🤖<span class="sf-bot-badge" id="sf-bot-badge"></span>`;
  });

  // ── Chips de acceso rápido ─────────────────────────────────
  chips.addEventListener('click', e => {
    const chip = e.target.closest('.sf-bot-chip');
    if (chip) sendMessage(chip.dataset.q);
  });

  // ── Input ──────────────────────────────────────────────────
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 80) + 'px';
  });
  send.addEventListener('click', () => sendMessage());

  // ── Helpers de UI ──────────────────────────────────────────
  function scrollBottom() {
    setTimeout(() => msgs.scrollTop = msgs.scrollHeight, 50);
  }

  function addMsg(role, html) {
    const div = document.createElement('div');
    div.className = `sf-bot-msg ${role}`;
    div.innerHTML = `<div class="sf-bot-bubble">${html}</div>`;
    msgs.appendChild(div);
    scrollBottom();
    if (role === 'bot' && !isOpen) { unread++; badge.classList.add('show'); }
    return div;
  }

  function showTyping() {
    const d = document.createElement('div');
    d.className = 'sf-bot-msg bot'; d.id = 'sf-typing';
    d.innerHTML = `<div class="sf-bot-typing"><span></span><span></span><span></span></div>`;
    msgs.appendChild(d); scrollBottom(); return d;
  }

  function removeTyping() {
    const t = document.getElementById('sf-typing');
    if (t) t.remove();
  }

  // ── Consultar Supabase ─────────────────────────────────────
  async function fetchContext(question) {
    const q = question.toLowerCase();
    let context = '';

    try {
      // Estadísticas generales siempre útiles
      const [prods, ords, users, cats] = await Promise.all([
        sb.from('producto').select('*', { count: 'exact', head: true }).eq('activo', true),
        sb.from('orden').select('*', { count: 'exact', head: true }),
        sb.from('usuario').select('*', { count: 'exact', head: true }),
        sb.from('categoria').select('nombre').eq('activa', true)
      ]);

      context += `ESTADÍSTICAS GENERALES:\n`;
      context += `- Productos activos: ${prods.count || 0}\n`;
      context += `- Órdenes totales: ${ords.count || 0}\n`;
      context += `- Usuarios registrados: ${users.count || 0}\n`;
      context += `- Categorías: ${(cats.data || []).map(c => c.nombre).join(', ')}\n\n`;

      // Datos específicos según la pregunta
      if (q.includes('orden') || q.includes('compra') || q.includes('venta') || q.includes('reciente')) {
        const { data } = await sb.from('orden')
          .select('id_orden, estado, total_final, fecha_creacion, usuario:comprador(usuario(nombre, email))')
          .order('fecha_creacion', { ascending: false })
          .limit(8);
        if (data?.length) {
          context += `ÚLTIMAS ÓRDENES:\n`;
          data.forEach(o => {
            context += `- Orden ${o.id_orden.slice(0,8)}… | Estado: ${o.estado} | Total: $${Number(o.total_final).toFixed(2)} | Fecha: ${new Date(o.fecha_creacion).toLocaleDateString('es-MX')}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('product') || q.includes('catalogo') || q.includes('catálogo') || q.includes('stock') || q.includes('precio')) {
        const { data } = await sb.from('producto')
          .select('nombre, tipo_producto, precio_base, activo, sku_variante(stock_disponible)')
          .eq('activo', true).order('fecha_publicacion', { ascending: false }).limit(10);
        if (data?.length) {
          context += `PRODUCTOS RECIENTES:\n`;
          data.forEach(p => {
            const stock = (p.sku_variante || []).reduce((s, v) => s + (v.stock_disponible || 0), 0);
            context += `- ${p.nombre} | Tipo: ${p.tipo_producto} | Precio: $${p.precio_base} | Stock total: ${stock}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('stock bajo') || q.includes('agotad') || q.includes('sin existencia')) {
        const { data } = await sb.from('sku_variante')
          .select('talla, color, stock_disponible, producto(nombre, tipo_producto)')
          .lt('stock_disponible', 10).order('stock_disponible').limit(10);
        if (data?.length) {
          context += `SKUs CON STOCK BAJO (< 10 unidades):\n`;
          data.forEach(s => {
            context += `- ${s.producto?.nombre} | Talla: ${s.talla || '—'} | Color: ${s.color || '—'} | Stock: ${s.stock_disponible}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('vendedor') || q.includes('tienda') || q.includes('mejor')) {
        const { data } = await sb.from('vendedor')
          .select('nombre_tienda, calificacion_promedio, total_ventas, tienda_verificada')
          .order('calificacion_promedio', { ascending: false }).limit(8);
        if (data?.length) {
          context += `TOP VENDEDORES:\n`;
          data.forEach(v => {
            context += `- ${v.nombre_tienda} | ⭐ ${v.calificacion_promedio} | Ventas: $${Number(v.total_ventas).toFixed(0)} | ${v.tienda_verificada ? '✓ Verificado' : 'No verificado'}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('usuario') || q.includes('comprador') || q.includes('cliente') || q.includes('registrado')) {
        const { data } = await sb.from('usuario')
          .select('nombre, email, tipo, estado, fecha_registro')
          .order('fecha_registro', { ascending: false }).limit(8);
        if (data?.length) {
          context += `USUARIOS RECIENTES:\n`;
          data.forEach(u => {
            context += `- ${u.nombre} | ${u.email} | Tipo: ${u.tipo} | Estado: ${u.estado}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('categor') || q.includes('tipo')) {
        const { data } = await sb.from('categoria')
          .select('nombre, id_categoria').eq('activa', true);
        if (data?.length) {
          // Contar productos por categoría
          for (const cat of data.slice(0, 8)) {
            const { count } = await sb.from('producto')
              .select('*', { count: 'exact', head: true })
              .eq('id_categoria', cat.id_categoria).eq('activo', true);
            cat.count = count || 0;
          }
          context += `CATEGORÍAS CON CONTEO:\n`;
          data.slice(0,8).sort((a,b) => b.count - a.count).forEach(c => {
            context += `- ${c.nombre}: ${c.count} productos\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('devolucion') || q.includes('devolución') || q.includes('retorno')) {
        const { data } = await sb.from('devolucion')
          .select('motivo, estado, cantidad, reembolso_monto, fecha_solicitud')
          .order('fecha_solicitud', { ascending: false }).limit(6);
        if (data?.length) {
          context += `DEVOLUCIONES RECIENTES:\n`;
          data.forEach(d => {
            context += `- Motivo: ${d.motivo} | Estado: ${d.estado} | Reembolso: $${d.reembolso_monto || 0}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('cupon') || q.includes('cupón') || q.includes('descuento')) {
        const { data } = await sb.from('cupon')
          .select('codigo, tipo_descuento, valor, usos_actuales, usos_maximos, activo')
          .eq('activo', true).limit(8);
        if (data?.length) {
          context += `CUPONES ACTIVOS:\n`;
          data.forEach(c => {
            context += `- ${c.codigo} | ${c.tipo_descuento}: ${c.tipo_descuento === 'PORCENTAJE' ? c.valor + '%' : '$' + c.valor} | Usos: ${c.usos_actuales}/${c.usos_maximos}\n`;
          });
          context += '\n';
        }
      }

      if (q.includes('pago') || q.includes('ingreso') || q.includes('revenue') || q.includes('dinero')) {
        const { data } = await sb.from('pago')
          .select('metodo, monto, estado')
          .eq('estado', 'PROCESADO');
        if (data?.length) {
          const total = data.reduce((s, p) => s + Number(p.monto), 0);
          const porMetodo = {};
          data.forEach(p => { porMetodo[p.metodo] = (porMetodo[p.metodo] || 0) + Number(p.monto); });
          context += `RESUMEN DE PAGOS PROCESADOS:\n`;
          context += `- Total ingresos: $${total.toLocaleString('es-MX', {minimumFractionDigits:2})}\n`;
          context += `- Por método:\n`;
          Object.entries(porMetodo).forEach(([m, v]) => {
            context += `  · ${m}: $${v.toLocaleString('es-MX', {minimumFractionDigits:2})}\n`;
          });
          context += '\n';
        }
      }

    } catch (e) {
      console.warn('[StyleFlow Bot] Error al consultar BD:', e);
    }

    return context;
  }

  // ── Enviar mensaje ─────────────────────────────────────────
  async function sendMessage(text) {
    const msg = (text || input.value).trim();
    if (!msg || isBusy) return;

    input.value = ''; input.style.height = 'auto';
    addMsg('user', escHtml(msg));
    history.push({ role: 'user', content: msg });

    isBusy = true; send.disabled = true;
    const typing = showTyping();

    // Obtener contexto de la BD
    const dbContext = await fetchContext(msg);

    // Llamar a Claude API
    try {
      const systemPrompt = `Eres el asistente IA de StyleFlow, una plataforma de moda mexicana.
Tu función es ayudar con navegación, consultas de base de datos y soporte al usuario.

DATOS ACTUALES DE LA BASE DE DATOS:
${dbContext}

INSTRUCCIONES:
- Responde siempre en español, de forma concisa y útil (máximo 3 párrafos)
- Cuando tengas datos tabulares, usa formato HTML con clase "sf-bot-table-wrap" y "sf-bot-table"
- Usa emojis con moderación para hacer las respuestas más visuales
- Si el usuario pregunta por navegación, indica las rutas disponibles:
  · Catálogo: modulo2/2.1_catalogo.html
  · Mis órdenes: modulo3/3.5_mis_ordenes.html
  · Mi perfil: modulo1/1.3_perfil.html
  · Panel admin: modulo4/4.3_panel_admin.html
  · Publicar producto: modulo2/2.4_publicar.html
- Para datos que no tengas, sé honesto y sugiere dónde encontrarlos
- Formato de precios siempre en MXN con símbolo $`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: systemPrompt,
          messages: history.slice(-8) // últimos 8 mensajes para contexto
        })
      });

      const data = await response.json();
      const reply = data.content?.[0]?.text || 'No pude procesar tu pregunta. Intenta de nuevo.';

      removeTyping();
      addMsg('bot', reply);
      history.push({ role: 'assistant', content: reply });

      // Mantener historial manejable
      if (history.length > 20) history = history.slice(-16);

    } catch (e) {
      removeTyping();
      addMsg('bot', '⚠️ Error de conexión. Verifica tu internet e intenta de nuevo.');
      console.error('[StyleFlow Bot]', e);
    }

    isBusy = false; send.disabled = false; input.focus();
  }

  function escHtml(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // ── Mensaje de bienvenida ──────────────────────────────────
  setTimeout(() => {
    addMsg('bot', `¡Hola! 👋 Soy el asistente de <strong>StyleFlow</strong>.<br>
Tengo acceso en tiempo real a la base de datos. Puedo ayudarte con:<br>
• 📦 Consultar productos, stock y precios<br>
• 🛒 Revisar órdenes y pagos<br>
• 👥 Información de usuarios y vendedores<br>
• 🗺️ Navegar por la plataforma<br><br>
¿En qué te puedo ayudar?`);
  }, 600);

})();