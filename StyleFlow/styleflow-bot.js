// ============================================================
// STYLEFLOW BOT — Asistente inteligente con Supabase
// Sin dependencia de API externa — funciona 100% en el browser
// ============================================================
(function () {
  'use strict';

  const style = document.createElement('style');
  style.textContent = `
    :root {
      --bot-terra:#C46E43; --bot-dark:#1a1a1a; --bot-bg:#faf9f7;
      --bot-border:#e8e2d9; --bot-shadow:0 20px 60px rgba(0,0,0,0.18);
      --bot-radius:16px;
    }
    #sf-bot-fab {
      position:fixed; bottom:24px; right:24px; z-index:9998;
      width:56px; height:56px; border-radius:50%;
      background:var(--bot-terra); color:#fff; border:none; cursor:pointer;
      box-shadow:0 4px 20px rgba(196,110,67,0.45);
      font-size:1.4rem; display:flex; align-items:center; justify-content:center;
      transition:transform .2s,box-shadow .2s;
    }
    #sf-bot-fab:hover{transform:scale(1.08);}
    #sf-bot-badge {
      position:absolute; top:-3px; right:-3px; width:16px; height:16px;
      border-radius:50%; background:#ef4444; border:2px solid #fff; display:none;
    }
    #sf-bot-badge.show{display:block;}
    #sf-bot-window {
      position:fixed; bottom:90px; right:24px; z-index:9999;
      width:380px; max-width:calc(100vw - 32px);
      height:560px; max-height:calc(100vh - 110px);
      background:var(--bot-bg); border:1px solid var(--bot-border);
      border-radius:var(--bot-radius); box-shadow:var(--bot-shadow);
      display:flex; flex-direction:column;
      transform:scale(0.92) translateY(12px); opacity:0; pointer-events:none;
      transition:transform .25s cubic-bezier(.34,1.56,.64,1),opacity .2s;
    }
    #sf-bot-window.open{transform:scale(1) translateY(0);opacity:1;pointer-events:all;}
    .sf-bot-header {
      background:var(--bot-dark); color:#fff; padding:14px 16px;
      border-radius:var(--bot-radius) var(--bot-radius) 0 0;
      display:flex; align-items:center; gap:10px; flex-shrink:0;
    }
    .sf-bot-avatar {
      width:36px; height:36px; border-radius:50%; background:var(--bot-terra);
      display:flex; align-items:center; justify-content:center; font-size:1rem; flex-shrink:0;
    }
    .sf-bot-header-info{flex:1;min-width:0;}
    .sf-bot-header-name{font-weight:600;font-size:.9rem;}
    .sf-bot-header-status{font-size:.72rem;color:rgba(255,255,255,.6);display:flex;align-items:center;gap:4px;}
    .sf-bot-header-status::before{content:'';width:6px;height:6px;border-radius:50%;background:#22c55e;display:inline-block;}
    .sf-bot-close{background:none;border:none;color:rgba(255,255,255,.6);cursor:pointer;font-size:1.1rem;padding:4px;}
    .sf-bot-close:hover{color:#fff;}
    .sf-bot-chips {
      padding:10px 12px 6px; display:flex; gap:6px; flex-wrap:wrap; flex-shrink:0;
      border-bottom:1px solid var(--bot-border); background:#fff;
    }
    .sf-bot-chip {
      background:#fff; border:1px solid var(--bot-border); border-radius:20px;
      padding:4px 10px; font-size:.72rem; cursor:pointer; color:var(--bot-dark);
      transition:all .15s; white-space:nowrap;
    }
    .sf-bot-chip:hover{background:var(--bot-terra);color:#fff;border-color:var(--bot-terra);}
    .sf-bot-messages {
      flex:1; overflow-y:auto; padding:14px 12px;
      display:flex; flex-direction:column; gap:10px; scroll-behavior:smooth;
    }
    .sf-bot-messages::-webkit-scrollbar{width:4px;}
    .sf-bot-messages::-webkit-scrollbar-thumb{background:var(--bot-border);border-radius:4px;}
    .sf-bot-msg{max-width:90%;display:flex;flex-direction:column;gap:3px;}
    .sf-bot-msg.bot{align-self:flex-start;}
    .sf-bot-msg.user{align-self:flex-end;}
    .sf-bot-bubble{padding:9px 12px;border-radius:12px;font-size:.83rem;line-height:1.55;}
    .sf-bot-msg.bot .sf-bot-bubble{background:#fff;border:1px solid var(--bot-border);color:var(--bot-dark);border-bottom-left-radius:4px;}
    .sf-bot-msg.user .sf-bot-bubble{background:var(--bot-terra);color:#fff;border-bottom-right-radius:4px;}
    .sf-bot-table-wrap{overflow-x:auto;margin-top:8px;border-radius:8px;border:1px solid var(--bot-border);}
    .sf-bot-table{width:100%;border-collapse:collapse;font-size:.75rem;}
    .sf-bot-table th{background:var(--bot-dark);color:#fff;padding:6px 8px;text-align:left;font-weight:600;}
    .sf-bot-table td{padding:5px 8px;border-bottom:1px solid var(--bot-border);color:var(--bot-dark);}
    .sf-bot-table tr:last-child td{border-bottom:none;}
    .sf-bot-table tr:nth-child(even) td{background:#f5f2ee;}
    .sf-bot-typing{display:flex;gap:4px;padding:10px 12px;background:#fff;border:1px solid var(--bot-border);border-radius:12px;border-bottom-left-radius:4px;width:fit-content;}
    .sf-bot-typing span{width:6px;height:6px;border-radius:50%;background:var(--bot-terra);display:inline-block;animation:sfBotBounce .9s infinite;}
    .sf-bot-typing span:nth-child(2){animation-delay:.15s;}
    .sf-bot-typing span:nth-child(3){animation-delay:.3s;}
    @keyframes sfBotBounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}
    .sf-bot-input-area {
      padding:10px 12px; border-top:1px solid var(--bot-border);
      display:flex; gap:8px; align-items:flex-end; flex-shrink:0;
      background:#fff; border-radius:0 0 var(--bot-radius) var(--bot-radius);
    }
    #sf-bot-input {
      flex:1; border:1px solid var(--bot-border); border-radius:10px;
      padding:8px 12px; font-size:.83rem; resize:none; font-family:inherit;
      color:var(--bot-dark); background:var(--bot-bg); outline:none;
      max-height:80px; line-height:1.4; transition:border-color .15s;
    }
    #sf-bot-input:focus{border-color:var(--bot-terra);}
    #sf-bot-send {
      width:36px; height:36px; border-radius:10px; flex-shrink:0;
      background:var(--bot-terra); color:#fff; border:none; cursor:pointer;
      font-size:1rem; display:flex; align-items:center; justify-content:center;
      transition:background .15s;
    }
    #sf-bot-send:hover{background:#b05e35;}
    #sf-bot-send:disabled{background:#ccc;cursor:not-allowed;}
    .sf-bot-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;}
    .sf-bot-stat{background:#f5f2ee;border-radius:8px;padding:8px 10px;text-align:center;}
    .sf-bot-stat-num{font-size:1.2rem;font-weight:700;color:var(--bot-terra);}
    .sf-bot-stat-label{font-size:.68rem;color:#666;margin-top:2px;}
    .sf-bot-link{color:var(--bot-terra);text-decoration:none;font-weight:600;}
    .sf-bot-link:hover{text-decoration:underline;}
    @media(max-width:420px){
      #sf-bot-window{right:8px;left:8px;width:auto;bottom:80px;}
      #sf-bot-fab{bottom:16px;right:16px;}
    }
  `;
  document.head.appendChild(style);

  document.body.insertAdjacentHTML('beforeend', `
    <button id="sf-bot-fab" aria-label="Asistente StyleFlow">
      🤖<span class="sf-bot-badge" id="sf-bot-badge"></span>
    </button>
    <div id="sf-bot-window" role="dialog" aria-label="Asistente StyleFlow">
      <div class="sf-bot-header">
        <div class="sf-bot-avatar">✦</div>
        <div class="sf-bot-header-info">
          <div class="sf-bot-header-name">Asistente StyleFlow</div>
          <div class="sf-bot-header-status">En línea · Base de datos en tiempo real</div>
        </div>
        <button class="sf-bot-close" id="sf-bot-close">✕</button>
      </div>
      <div class="sf-bot-chips" id="sf-bot-chips">
        <button class="sf-bot-chip" data-q="resumen">📊 Resumen</button>
        <button class="sf-bot-chip" data-q="ordenes">🛒 Órdenes</button>
        <button class="sf-bot-chip" data-q="productos">📦 Productos</button>
        <button class="sf-bot-chip" data-q="vendedores">⭐ Vendedores</button>
        <button class="sf-bot-chip" data-q="stock">⚠️ Stock bajo</button>
        <button class="sf-bot-chip" data-q="usuarios">👥 Usuarios</button>
        <button class="sf-bot-chip" data-q="pagos">💰 Ingresos</button>
        <button class="sf-bot-chip" data-q="ayuda">🗺️ Navegar</button>
      </div>
      <div class="sf-bot-messages" id="sf-bot-msgs"></div>
      <div class="sf-bot-input-area">
        <textarea id="sf-bot-input" placeholder="Pregunta sobre productos, órdenes, usuarios…" rows="1"></textarea>
        <button id="sf-bot-send">➤</button>
      </div>
    </div>
  `);

  const fab   = document.getElementById('sf-bot-fab');
  const win   = document.getElementById('sf-bot-window');
  const msgs  = document.getElementById('sf-bot-msgs');
  const input = document.getElementById('sf-bot-input');
  const send  = document.getElementById('sf-bot-send');
  const badge = document.getElementById('sf-bot-badge');
  const chips = document.getElementById('sf-bot-chips');
  let isOpen = false, isBusy = false, unread = 0;

  // ── Abrir / cerrar ─────────────────────────────────────────
  fab.addEventListener('click', () => {
    isOpen = !isOpen;
    win.classList.toggle('open', isOpen);
    fab.innerHTML = isOpen
      ? `✕<span class="sf-bot-badge" id="sf-bot-badge"></span>`
      : `🤖<span class="sf-bot-badge${unread?' show':''}" id="sf-bot-badge"></span>`;
    if (isOpen) { unread = 0; input.focus(); scrollBottom(); }
  });
  document.getElementById('sf-bot-close').addEventListener('click', () => {
    isOpen = false; win.classList.remove('open');
    fab.innerHTML = `🤖<span class="sf-bot-badge" id="sf-bot-badge"></span>`;
  });

  chips.addEventListener('click', e => {
    const c = e.target.closest('.sf-bot-chip');
    if (c) handleIntent(c.dataset.q);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleInput(); }
  });
  input.addEventListener('input', () => {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 80) + 'px';
  });
  send.addEventListener('click', handleInput);

  function scrollBottom() { setTimeout(() => msgs.scrollTop = msgs.scrollHeight, 50); }

  function addMsg(role, html) {
    const d = document.createElement('div');
    d.className = `sf-bot-msg ${role}`;
    d.innerHTML = `<div class="sf-bot-bubble">${html}</div>`;
    msgs.appendChild(d); scrollBottom();
    if (role === 'bot' && !isOpen) { unread++; document.getElementById('sf-bot-badge').classList.add('show'); }
  }

  function showTyping() {
    const d = document.createElement('div');
    d.className = 'sf-bot-msg bot'; d.id = 'sf-typing';
    d.innerHTML = `<div class="sf-bot-typing"><span></span><span></span><span></span></div>`;
    msgs.appendChild(d); scrollBottom();
  }
  function removeTyping() { const t = document.getElementById('sf-typing'); if (t) t.remove(); }

  function esc(s) {
    return String(s || '—').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function fmt(n) { return '$' + Number(n||0).toLocaleString('es-MX',{minimumFractionDigits:2}); }
  function fmtDate(s) { return s ? new Date(s).toLocaleDateString('es-MX') : '—'; }

  function table(cols, rows) {
    if (!rows || !rows.length) return '<em>Sin resultados.</em>';
    const th = cols.map(c => `<th>${esc(c)}</th>`).join('');
    const trs = rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    return `<div class="sf-bot-table-wrap"><table class="sf-bot-table"><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }

  function stats(items) {
    const cells = items.map(([num, label]) =>
      `<div class="sf-bot-stat"><div class="sf-bot-stat-num">${num}</div><div class="sf-bot-stat-label">${label}</div></div>`
    ).join('');
    return `<div class="sf-bot-stat-grid">${cells}</div>`;
  }

  // ── Detectar intención desde texto libre ───────────────────
  function detectIntent(text) {
    const q = text.toLowerCase();
    if (q.match(/resumen|dashboard|general|estadística|estadistica|total/)) return 'resumen';
    if (q.match(/orden|compra|pedido|reciente/)) return 'ordenes';
    if (q.match(/product|catalogo|catálogo|artículo|articulo/)) return 'productos';
    if (q.match(/vendedor|tienda|seller/)) return 'vendedores';
    if (q.match(/stock|inventario|agotad|existencia|bajo/)) return 'stock';
    if (q.match(/usuario|comprador|cliente|registrado|cuenta/)) return 'usuarios';
    if (q.match(/pago|ingreso|revenue|dinero|factura|cobro/)) return 'pagos';
    if (q.match(/cupon|cupón|descuento|promo/)) return 'cupones';
    if (q.match(/devolucion|devolución|retorno|reembolso/)) return 'devoluciones';
    if (q.match(/categoría|categoria|tipo de product/)) return 'categorias';
    if (q.match(/calificacion|calificación|reseña|resena|rating/)) return 'calificaciones';
    if (q.match(/envío|envio|transport|guia|guía|seguimiento/)) return 'envios';
    if (q.match(/naveg|ir a|cómo llego|donde|dónde|página|pagina|panel|admin/)) return 'ayuda';
    return 'libre';
  }

  function handleInput() {
    const txt = input.value.trim();
    if (!txt || isBusy) return;
    addMsg('user', esc(txt));
    input.value = ''; input.style.height = 'auto';
    const intent = detectIntent(txt);
    handleIntent(intent, txt);
  }

  // ── Router de intenciones ──────────────────────────────────
  async function handleIntent(intent, rawText) {
    if (isBusy) return;
    isBusy = true; send.disabled = true; showTyping();

    try {
      switch (intent) {
        case 'resumen':      await respResumen(); break;
        case 'ordenes':      await respOrdenes(); break;
        case 'productos':    await respProductos(); break;
        case 'vendedores':   await respVendedores(); break;
        case 'stock':        await respStock(); break;
        case 'usuarios':     await respUsuarios(); break;
        case 'pagos':        await respPagos(); break;
        case 'cupones':      await respCupones(); break;
        case 'devoluciones': await respDevoluciones(); break;
        case 'categorias':   await respCategorias(); break;
        case 'calificaciones': await respCalificaciones(); break;
        case 'envios':       await respEnvios(); break;
        case 'ayuda':        await respAyuda(); break;
        default:             await respLibre(rawText); break;
      }
    } catch (e) {
      console.error('[Bot]', e);
      removeTyping();
      addMsg('bot', '⚠️ No pude obtener datos. Verifica la conexión a Supabase.');
    }

    isBusy = false; send.disabled = false;
  }

  // ── Respuestas ─────────────────────────────────────────────

  async function respResumen() {
    const [p, o, u, v, pa, dev] = await Promise.all([
      sb.from('producto').select('*',{count:'exact',head:true}).eq('activo',true),
      sb.from('orden').select('*',{count:'exact',head:true}),
      sb.from('usuario').select('*',{count:'exact',head:true}),
      sb.from('vendedor').select('*',{count:'exact',head:true}),
      sb.from('pago').select('monto').eq('estado','PROCESADO'),
      sb.from('devolucion').select('*',{count:'exact',head:true}).eq('estado','SOLICITADO'),
    ]);
    const ingresos = (pa.data||[]).reduce((s,x)=>s+Number(x.monto),0);
    const {data:pendientes} = await sb.from('orden').select('*',{count:'exact',head:true}).eq('estado','PENDIENTE');
    removeTyping();
    addMsg('bot',
      `📊 <strong>Resumen general de StyleFlow</strong>`
      + stats([
          [p.count||0,'Productos activos'],
          [o.count||0,'Órdenes totales'],
          [u.count||0,'Usuarios registrados'],
          [v.count||0,'Vendedores'],
          [fmt(ingresos),'Ingresos procesados'],
          [dev.count||0,'Devoluciones pendientes'],
        ])
    );
  }

  async function respOrdenes() {
    const {data} = await sb.from('orden')
      .select('id_orden,estado,total_final,fecha_creacion')
      .order('fecha_creacion',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(o=>[
      o.id_orden.slice(0,8)+'…', o.estado, fmt(o.total_final), fmtDate(o.fecha_creacion)
    ]);
    addMsg('bot', `🛒 <strong>Últimas 10 órdenes</strong>`
      + table(['ID','Estado','Total','Fecha'], rows));
  }

  async function respProductos() {
    const {data} = await sb.from('producto')
      .select('nombre,tipo_producto,precio_base,sku_variante(stock_disponible)')
      .eq('activo',true).order('fecha_publicacion',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(p=>[
      p.nombre, p.tipo_producto, fmt(p.precio_base),
      (p.sku_variante||[]).reduce((s,v)=>s+(v.stock_disponible||0),0)
    ]);
    addMsg('bot', `📦 <strong>Últimos 10 productos publicados</strong>`
      + table(['Nombre','Tipo','Precio','Stock total'], rows));
  }

  async function respVendedores() {
    const {data} = await sb.from('vendedor')
      .select('nombre_tienda,calificacion_promedio,total_ventas,tienda_verificada')
      .order('calificacion_promedio',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(v=>[
      v.nombre_tienda,
      '⭐ '+v.calificacion_promedio,
      fmt(v.total_ventas),
      v.tienda_verificada ? '✓ Verificado' : 'No verificado'
    ]);
    addMsg('bot', `⭐ <strong>Top vendedores por calificación</strong>`
      + table(['Tienda','Rating','Ventas','Estado'], rows));
  }

  async function respStock() {
    const {data} = await sb.from('sku_variante')
      .select('talla,color,stock_disponible,producto(nombre,tipo_producto)')
      .lt('stock_disponible',10).order('stock_disponible').limit(12);
    removeTyping();
    const rows = (data||[]).map(s=>[
      s.producto?.nombre||'—', s.talla||'—', s.color||'—', s.stock_disponible
    ]);
    addMsg('bot',
      `⚠️ <strong>SKUs con stock crítico (menos de 10 unidades)</strong>`
      + table(['Producto','Talla','Color','Stock'], rows)
    );
  }

  async function respUsuarios() {
    const {data} = await sb.from('usuario')
      .select('nombre,email,tipo,estado,fecha_registro')
      .order('fecha_registro',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(u=>[u.nombre,u.email,u.tipo,u.estado,fmtDate(u.fecha_registro)]);
    addMsg('bot', `👥 <strong>Últimos 10 usuarios registrados</strong>`
      + table(['Nombre','Email','Tipo','Estado','Registro'], rows));
  }

  async function respPagos() {
    const {data} = await sb.from('pago').select('metodo,monto,estado,fecha_pago')
      .order('fecha_pago',{ascending:false}).limit(10);
    const {data:procesados} = await sb.from('pago').select('monto').eq('estado','PROCESADO');
    const total = (procesados||[]).reduce((s,p)=>s+Number(p.monto),0);
    removeTyping();
    const rows = (data||[]).map(p=>[p.metodo, fmt(p.monto), p.estado, fmtDate(p.fecha_pago)]);
    addMsg('bot',
      `💰 <strong>Pagos recientes</strong> · Total procesado: <strong>${fmt(total)}</strong>`
      + table(['Método','Monto','Estado','Fecha'], rows)
    );
  }

  async function respCupones() {
    const {data} = await sb.from('cupon')
      .select('codigo,tipo_descuento,valor,usos_actuales,usos_maximos,activo')
      .order('usos_actuales',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(c=>[
      c.codigo,
      c.tipo_descuento==='PORCENTAJE' ? c.valor+'%' : fmt(c.valor),
      c.usos_actuales+'/'+c.usos_maximos,
      c.activo ? '✓ Activo' : '✗ Inactivo'
    ]);
    addMsg('bot', `🎟️ <strong>Cupones de descuento</strong>`
      + table(['Código','Descuento','Usos','Estado'], rows));
  }

  async function respDevoluciones() {
    const {data} = await sb.from('devolucion')
      .select('motivo,estado,cantidad,reembolso_monto,fecha_solicitud')
      .order('fecha_solicitud',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(d=>[
      d.motivo, d.estado, d.cantidad, fmt(d.reembolso_monto), fmtDate(d.fecha_solicitud)
    ]);
    addMsg('bot', `↩️ <strong>Devoluciones recientes</strong>`
      + table(['Motivo','Estado','Cant.','Reembolso','Fecha'], rows));
  }

  async function respCategorias() {
    const {data:cats} = await sb.from('categoria').select('id_categoria,nombre').eq('activa',true);
    const rows = [];
    for (const c of (cats||[]).slice(0,12)) {
      const {count} = await sb.from('producto').select('*',{count:'exact',head:true})
        .eq('id_categoria',c.id_categoria).eq('activo',true);
      rows.push([c.nombre, count||0]);
    }
    rows.sort((a,b)=>b[1]-a[1]);
    removeTyping();
    addMsg('bot', `🏷️ <strong>Categorías por número de productos</strong>`
      + table(['Categoría','Productos'], rows));
  }

  async function respCalificaciones() {
    const {data} = await sb.from('calificacion')
      .select('puntuacion,comentario,fecha,vendedor(nombre_tienda)')
      .order('fecha',{ascending:false}).limit(8);
    removeTyping();
    const rows = (data||[]).map(c=>[
      c.vendedor?.nombre_tienda||'—',
      '⭐'.repeat(c.puntuacion),
      (c.comentario||'').slice(0,40)+(c.comentario?.length>40?'…':''),
      fmtDate(c.fecha)
    ]);
    addMsg('bot', `🌟 <strong>Últimas calificaciones</strong>`
      + table(['Tienda','Puntuación','Comentario','Fecha'], rows));
  }

  async function respEnvios() {
    const {data} = await sb.from('envio')
      .select('transportista,numero_guia,estado_envio,fecha_estimada,fecha_real')
      .order('fecha_estimada',{ascending:false}).limit(10);
    removeTyping();
    const rows = (data||[]).map(e=>[
      e.transportista||'—', e.numero_guia||'—', e.estado_envio,
      fmtDate(e.fecha_estimada), fmtDate(e.fecha_real)
    ]);
    addMsg('bot', `🚚 <strong>Envíos recientes</strong>`
      + table(['Transportista','Guía','Estado','Est. entrega','Entregado'], rows));
  }

  async function respAyuda() {
    removeTyping();
    addMsg('bot', `🗺️ <strong>Guía de navegación StyleFlow</strong><br><br>
<strong>Para compradores:</strong><br>
• <a class="sf-bot-link" href="StyleFlow/modulo2/2.1_catalogo.html">📦 Catálogo</a> — Ver todos los productos<br>
• <a class="sf-bot-link" href="StyleFlow/modulo3/3.1_carrito.html">🛒 Carrito</a> — Tu carrito de compras<br>
• <a class="sf-bot-link" href="StyleFlow/modulo3/3.5_mis_ordenes.html">📋 Mis órdenes</a> — Historial de compras<br>
• <a class="sf-bot-link" href="StyleFlow/modulo1/1.3_perfil.html">👤 Mi perfil</a> — Datos de tu cuenta<br><br>
<strong>Para vendedores:</strong><br>
• <a class="sf-bot-link" href="StyleFlow/modulo2/2.3_mis_productos.html">🏪 Mis productos</a><br>
• <a class="sf-bot-link" href="StyleFlow/modulo2/2.4_publicar.html">➕ Publicar producto</a><br>
• <a class="sf-bot-link" href="StyleFlow/modulo3/3.7_ordenes_vendedor.html">📦 Órdenes recibidas</a><br><br>
<strong>Administración:</strong><br>
• <a class="sf-bot-link" href="StyleFlow/modulo4/4.3_panel_admin.html">⚙️ Panel admin</a><br>
• <a class="sf-bot-link" href="StyleFlow/modulo6/6.3_panel_admin.html">↩️ Gestión devoluciones</a>`);
  }

  async function respLibre(txt) {
    // Intenta responder con datos relevantes + respuesta genérica
    const q = (txt||'').toLowerCase();
    removeTyping();

    // Búsqueda de producto por nombre
    if (q.length > 3) {
      const {data} = await sb.from('producto')
        .select('nombre,tipo_producto,precio_base,sku_variante(stock_disponible)')
        .ilike('nombre', `%${txt}%`).eq('activo',true).limit(5);
      if (data?.length) {
        const rows = data.map(p=>[
          p.nombre, p.tipo_producto, fmt(p.precio_base),
          (p.sku_variante||[]).reduce((s,v)=>s+(v.stock_disponible||0),0)
        ]);
        addMsg('bot', `🔍 Encontré estos productos relacionados con "<strong>${esc(txt)}</strong>":`
          + table(['Nombre','Tipo','Precio','Stock'], rows));
        return;
      }
    }

    addMsg('bot', `No encontré información específica sobre "<strong>${esc(txt)}</strong>".<br><br>
Puedo ayudarte con:<br>
• 📊 <strong>Resumen</strong> general de la plataforma<br>
• 🛒 <strong>Órdenes</strong>, pagos y devoluciones<br>
• 📦 <strong>Productos</strong>, stock y categorías<br>
• 👥 <strong>Usuarios</strong> y vendedores<br><br>
Usa los botones de arriba o escribe algo como <em>"muestra las últimas órdenes"</em>.`);
  }

  // ── Bienvenida ─────────────────────────────────────────────
  setTimeout(() => {
    addMsg('bot', `¡Hola! 👋 Soy el asistente de <strong>StyleFlow</strong>.<br>
Consulto la base de datos en tiempo real. Toca un botón o escribe tu pregunta.`);
  }, 500);

})();