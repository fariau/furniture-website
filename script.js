/* Faria Living - cart, products, checkout and chatbot */
var FREE_SHIP = 150000, SHIP_FEE = 2500;
var P = [
  { id: 1, n: 'Luna Sofa', p: 249999, c: 'Living Room', r: '4.8 (528)', best: 1, img: 'images/product-sofa.jpg', k: 'sofa|couch|luna', d: 'A deep, cloud-soft sofa in a warm woven fabric with solid oak legs. Built to be lived in, with removable covers for easy cleaning.', s: [['2-Seater', -40000], ['3-Seater', 0], ['L-Shape', 70000]], col: [['Linen', '#E4D9C8'], ['Camel', '#B2967D'], ['Sage', '#9AA58A']] },
  { id: 2, n: 'Oak Dining Chair', p: 54999, c: 'Dining Room', r: '4.7 (94)', best: 1, img: 'images/product-chair.jpg', k: 'dining chair|oak chair|^chair|chairs', d: 'Solid oak frame with a gently curved back and a comfortable padded seat. Sturdy, light and easy to move.', s: [['Standard', 0]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226']] },
  { id: 3, n: 'Reno Coffee Table', p: 97999, c: 'Living Room', r: '4.8 (210)', best: 1, img: 'images/product-table.jpg', k: 'coffee|reno|table', d: 'A round table in solid wood with a fluted base. The calm centrepiece for any living room.', s: [['80 cm', -15000], ['100 cm', 0]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226']] },
  { id: 4, n: 'Nordic Bed Frame', p: 219999, c: 'Bedroom', r: '4.9 (143)', best: 1, img: 'images/product-bed.jpg', k: 'bed frame|bed|nordic', d: 'A low wooden bed frame with a soft upholstered headboard. Quiet, simple and made to last.', s: [['Single', -50000], ['Queen', 0], ['King', 40000]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226'], ['Ivory', '#EDE6DA']] },
  { id: 5, n: 'Arc Table Lamp', p: 12999, c: 'Lighting', r: '4.6 (77)', best: 0, img: 'images/cat-lighting.jpg', k: 'lamp|light|arc', d: 'A warm, soft-glowing table lamp with a woven shade. Adds a cosy mood to any corner.', s: [['Standard', 0]], col: [['Brass', '#C9A35F'], ['Black', '#2A1E16'], ['Cream', '#EDE6DA']] },
  { id: 6, n: 'Fern Ceramic Planter', p: 6499, c: 'Decor', r: '4.7 (120)', best: 0, img: 'images/cat-decor.jpg', k: 'planter|plant|pot|fern|decor', d: 'A hand-finished ceramic planter with a matte glaze. Brings a little green calm indoors.', s: [['Small', -2000], ['Medium', 0], ['Large', 3500]], col: [['Cream', '#EDE6DA'], ['Terracotta', '#B5703F'], ['Sage', '#9AA58A']] },
  { id: 7, n: 'Pine Sideboard', p: 89999, c: 'Storage', r: '4.8 (66)', best: 0, img: 'images/cat-storage.jpg', k: 'sideboard|cabinet|storage|pine', d: 'A roomy sideboard in natural pine with soft-close doors and adjustable shelves.', s: [['120 cm', -15000], ['160 cm', 0]], col: [['Natural Pine', '#D9B98C'], ['Walnut', '#6B4226'], ['White', '#F1ECE4']] },
  { id: 8, n: 'Ergo Task Chair', p: 44999, c: 'Office', r: '4.5 (88)', best: 0, img: 'images/cat-office.jpg', k: 'task chair|office chair|ergo|desk chair', d: 'Supportive lumbar curve, adjustable height and breathable fabric for long working days.', s: [['Standard', 0]], col: [['Charcoal', '#3A3A3A'], ['Beige', '#D9C7AE'], ['Sage', '#9AA58A']] },
  { id: 9, n: 'Teak Outdoor Chair', p: 38999, c: 'Outdoor', r: '4.7 (52)', best: 0, img: 'images/cat-outdoor.jpg', k: 'outdoor|teak|garden|patio', d: 'Weather-resistant teak with a relaxed shape. Made for balconies, patios and gardens.', s: [['Standard', 0]], col: [['Teak', '#A9754A'], ['Grey', '#8E8A84']] },
  { id: 10, n: 'Walnut Dining Table', p: 189999, c: 'Dining Room', r: '4.9 (61)', best: 0, img: 'images/insta-4.jpg', k: 'dining table|walnut|dining', d: 'A solid walnut table with softly rounded edges. Brings the whole family together.', s: [['4-Seater', -40000], ['6-Seater', 0], ['8-Seater', 50000]], col: [['Walnut', '#6B4226'], ['Natural Oak', '#C9A06F']] },
  { id: 11, n: 'Haven Armchair', p: 129999, c: 'Living Room', r: '4.9 (38)', best: 0, img: 'images/small-changes.jpg', k: 'armchair|haven|lounge|accent', d: 'A sculpted lounge chair with channelled boucle upholstery, a walnut frame and brass-tipped legs.', s: [['Standard', 0]], col: [['Beige', '#D9C7AE'], ['Camel', '#B2967D'], ['Cocoa', '#7D5A44']] },
  { id: 12, n: 'Cloud Linen Bedding Set', p: 18999, c: 'Bedroom', r: '4.8 (97)', best: 0, img: 'images/promo-bedroom.jpg', k: 'bedding|linen|sheet|duvet|quilt', d: 'Washed linen duvet cover and pillowcases. Soft from the first night and softer with every wash.', s: [['Single', -4000], ['Queen', 0], ['King', 3000]], col: [['Linen', '#E4D9C8'], ['Sage', '#9AA58A'], ['Clay', '#B98D6B']] },
  { id: 13, n: 'Curve Chaise Lounge', p: 159999, c: 'Living Room', r: '4.9 (44)', best: 0, img: 'images/insta-1.jpg', k: 'chaise|curve chaise|lounge', d: 'A sculptural curved chaise in soft boucle. Made for slow mornings, reading and doing absolutely nothing.', s: [['Standard', 0]], col: [['Ivory', '#EDE6DA'], ['Camel', '#B2967D']] },
  { id: 14, n: 'Cloud Curve Sofa', p: 279999, c: 'Living Room', r: '4.8 (73)', best: 0, img: 'images/insta-2.jpg', k: 'sofa|cloud curve|curved', d: 'A rounded, generous sofa with deep seats and soft cushions. The cosy heart of a calm living room.', s: [['2-Seater', -50000], ['3-Seater', 0]], col: [['Ivory', '#EDE6DA'], ['Sand', '#D9C7AE'], ['Cocoa', '#7D5A44']] },
  { id: 15, n: 'Arch Console Table', p: 74999, c: 'Storage', r: '4.7 (35)', best: 0, img: 'images/insta-3.jpg', k: 'console|arch', d: 'A slim wooden console with clean lines. Perfect for an entryway, a vase and your keys.', s: [['100 cm', -10000], ['140 cm', 0]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226']] },
  { id: 16, n: 'Rattan Swing Chair', p: 84999, c: 'Outdoor', r: '4.8 (29)', best: 0, img: 'images/insta-6.jpg', k: 'swing|rattan', d: 'A hand-woven rattan swing chair for balconies and sunrooms. Relaxed, airy and made to hang.', s: [['Standard', 0]], col: [['Natural Rattan', '#C9A06F'], ['Black', '#2A1E16']] },
  { id: 17, n: 'Round Dining Set', p: 169999, c: 'Dining Room', r: '4.7 (48)', best: 0, img: 'images/cat-dining.jpg', k: 'round dining|dining set', d: 'A round oak table with matching chairs. Great for small spaces and big conversations.', s: [['4-Seater', 0], ['6-Seater', 40000]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226']] },
  { id: 18, n: 'Sand Loveseat', p: 119999, c: 'Living Room', r: '4.6 (57)', best: 0, img: 'images/cat-living.jpg', k: 'sofa|loveseat|sand', d: 'A compact two-seater with plush cushions and wooden legs. Easy to place, easy to love.', s: [['2-Seater', 0], ['3-Seater', 45000]], col: [['Sand', '#D9C7AE'], ['Sage', '#9AA58A'], ['Linen', '#E4D9C8']] },
  { id: 19, n: 'Linen Platform Bed', p: 189999, c: 'Bedroom', r: '4.8 (62)', best: 0, img: 'images/cat-bedroom.jpg', k: 'platform|linen bed|bed', d: 'A low platform bed with a linen headboard and built-in side tables. Calm, grounded and cosy.', s: [['Single', -45000], ['Queen', 0], ['King', 35000]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226'], ['Ivory', '#EDE6DA']] },
  { id: 20, n: 'Oak Dining Set', p: 229999, c: 'Dining Room', r: '4.9 (41)', best: 0, img: 'images/story.jpg', k: 'oak dining set|dining set', d: 'A solid oak table with upholstered chairs. Made for long dinners with the people you love.', s: [['6-Seater', 0], ['8-Seater', 50000]], col: [['Natural Oak', '#C9A06F'], ['Walnut', '#6B4226']] }
];
var CATS = [['Living Room', '🛋️'], ['Bedroom', '🛏️'], ['Dining Room', '🍽️'], ['Office', '💺'], ['Storage', '🗄️'], ['Lighting', '💡'], ['Decor', '🪴'], ['Outdoor', '⛱️']];
var IMG = { cats: ['images/cat-living.jpg', 'images/cat-bedroom.jpg', 'images/cat-dining.jpg', 'images/cat-office.jpg', 'images/cat-storage.jpg', 'images/cat-lighting.jpg', 'images/cat-decor.jpg', 'images/cat-outdoor.jpg'] };
var cart = {}, liked = {}, cat = null, all = false, cur = null;
var $ = function (s) { return document.querySelector(s) };
function money(n) { return 'Rs. ' + Math.round(n).toLocaleString('en-US') }
function pOf(id) { return P.filter(function (p) { return p.id == id })[0] }
function defSize(p) { for (var i = 0; i < p.s.length; i++)if (p.s[i][1] === 0) return i; return 0 }
function unit(p, si) { return p.p + p.s[si][1] }
function keyOf(id, si, ci) { return id + '|' + si + '|' + ci }
function parse(k) { var a = k.split('|'), p = pOf(a[0]), si = +a[1]; return { p: p, si: si, ci: +a[2], u: unit(p, si) } }
function addItem(id, si, ci, q) { var k = keyOf(id, si, ci); cart[k] = (cart[k] || 0) + (q || 1); drawCart() }
function cartTotal() { var t = 0; Object.keys(cart).forEach(function (k) { t += parse(k).u * cart[k] }); return t }
function shipFee(t) { return (t === 0 || t >= FREE_SHIP) ? 0 : SHIP_FEE }
function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show') }, 1800) }
function bar() { $('#catbar').innerHTML = CATS.map(function (c, i) { return '<button data-cat="' + c[0] + '" aria-pressed="' + (cat === c[0]) + '"><span class="circ"><img src="' + IMG.cats[i] + '" alt=""></span>' + c[0] + '</button>' }).join('') }
function shop() {
  var l = cat ? P.filter(function (x) { return x.c === cat }) : (all ? P : P.filter(function (x) { return x.best }));
  $('#shoptitle').textContent = cat ? cat : (all ? 'All furniture' : 'Our most loved furniture');
  $('#products').innerHTML = l.length ? l.map(function (x) { return '<article class="card" data-open="' + x.id + '"><div class="img"><span class="badge">' + (x.best ? 'Bestseller' : 'New') + '</span><img src="' + x.img + '" alt="' + x.n + '"><button class="heart" data-like="' + x.id + '" aria-label="Save ' + x.n + '" aria-pressed="' + !!liked[x.id] + '">' + (liked[x.id] ? '♥' : '♡') + '</button></div><div class="b"><h3><button class="tl" data-open="' + x.id + '">' + x.n + '</button></h3><div class="price">' + money(x.p) + '</div><div class="stars">★★★★★ <span style="color:var(--mute)">' + x.r + '</span></div><button class="add" data-add="' + x.id + '">ADD TO CART</button></div></article>' }).join('') : '<p>New pieces for this category are coming soon.</p>';
}
function drawCart() {
  var ks = Object.keys(cart), n = 0, t = 0;
  $('#items').innerHTML = ks.length ? ks.map(function (k) { var o = parse(k), q = cart[k]; n += q; t += o.u * q; return '<div class="it"><span><img src="' + o.p.img + '" alt=""> ' + o.p.n + '<br><small>' + (o.p.s.length > 1 ? o.p.s[o.si][0] + ' · ' : '') + o.p.col[o.ci][0] + ' · ' + money(o.u) + '</small></span><span class="qty"><button data-dec="' + k + '" aria-label="Decrease">−</button> ' + q + ' <button data-inc="' + k + '" aria-label="Increase">+</button></span></div>' }).join('') : '<p style="color:var(--mute)">Your cart is empty. Add a piece you like.</p>';
  $('#count').textContent = n; $('#total').textContent = money(t);
}
/* ---- product popup ---- */
function openModal(id) { $('#' + id).classList.add('open'); document.body.classList.add('lock') }
function closeModals() { document.querySelectorAll('.modal.open').forEach(function (m) { m.classList.remove('open') }); document.body.classList.remove('lock') }
function openProduct(id) { var p = pOf(id); cur = { p: p, si: defSize(p), ci: 0, q: 1 }; renderPM(); openModal('pm'); var c = $('#pm .mx'); if (c) c.focus() }
function renderPM(sel) {
  var p = cur.p, u = unit(p, cur.si);
  $('#pm .mbox').innerHTML = '<button class="mx" data-close aria-label="Close">×</button><div class="pimg"><img src="' + p.img + '" alt="' + p.n + '"></div><div class="pinfo"><span class="ptag">' + p.c + '</span><h2 id="pmt">' + p.n + '</h2><div class="stars">★★★★★ <span style="color:var(--mute)">' + p.r + '</span></div><div class="pprice">' + money(u) + '</div><p class="pd">' + p.d + '</p>' +
    (p.s.length > 1 ? '<div class="og"><b>Size:</b>' + p.s.map(function (s, i) { return '<button class="opt" data-size="' + i + '" aria-pressed="' + (i === cur.si) + '">' + s[0] + '</button>' }).join('') + '</div>' : '') +
    '<div class="og"><b>Colour:</b> ' + p.col[cur.ci][0] + '<span class="sw">' + p.col.map(function (c, i) { return '<button class="swb" data-col="' + i + '" aria-pressed="' + (i === cur.ci) + '" aria-label="' + c[0] + '" style="background:' + c[1] + '"></button>' }).join('') + '</span></div>' +
    '<div class="og"><b>Qty:</b><span class="qty"><button data-q="-1" aria-label="Less">−</button> ' + cur.q + ' <button data-q="1" aria-label="More">+</button></span></div>' +
    '<div class="pact"><button class="btn" data-padd>Add to cart · ' + money(u * cur.q) + '</button></div><p class="pnote">Free shipping over ' + money(FREE_SHIP) + ' · 30-day returns</p></div>';
  if (sel) { var e = $('#pm ' + sel); if (e) e.focus() }
}
/* ---- checkout ---- */
function renderCK() {
  var ks = Object.keys(cart), t = cartTotal(), f = shipFee(t);
  $('#cksum').innerHTML = '<h3 style="margin-bottom:10px">Order summary</h3>' + ks.map(function (k) { var o = parse(k); return '<div class="sl"><span>' + cart[k] + ' × ' + o.p.n + '<br><small style="color:var(--mute)">' + (o.p.s.length > 1 ? o.p.s[o.si][0] + ' · ' : '') + o.p.col[o.ci][0] + '</small></span><span>' + money(o.u * cart[k]) + '</span></div>' }).join('') + '<div class="sl"><span>Subtotal</span><span>' + money(t) + '</span></div><div class="sl"><span>Shipping</span><span>' + (f ? money(f) : 'Free') + '</span></div><div class="sl t"><span>Total</span><span>' + money(t + f) + '</span></div>';
}
function renderPay() {
  var v = $('#ckf input[name=pay]:checked').value, h = $('#payinfo');
  if (v === 'cod') h.innerHTML = '<span>Pay in cash when your order is delivered. No advance payment is needed.</span>';
  else if (v === 'bank') h.innerHTML = '<span><b>Bank transfer details</b><br>Bank: YOUR BANK NAME<br>Account title: Faria Living<br>Account no: 0000-0000000000<br>IBAN: PK00 XXXX 0000 0000 0000 0000<br>Please use your order number as the payment reference.</span>';
  else h.innerHTML = '<span>Card payment is a demo here. No payment gateway is connected, and nothing is saved or sent.</span><input required inputmode="numeric" autocomplete="cc-number" placeholder="Card number" pattern="[0-9 ]{15,19}" aria-label="Card number"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><input required autocomplete="cc-exp" placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/[0-9]{2}" aria-label="Expiry date"><input required inputmode="numeric" autocomplete="cc-csc" placeholder="CVC" pattern="[0-9]{3,4}" aria-label="CVC"></div>';
}
function openCheckout() { $('#ckf').reset(); $('#ckv').style.display = ''; $('#cks').style.display = 'none'; renderCK(); renderPay(); openModal('ck') }
$('#ckf').onsubmit = function (e) {
  e.preventDefault();
  var f = e.target, ins = f.querySelectorAll('input'), name = ins[0].value.trim(), phone = ins[1].value.trim(), t = cartTotal(), tot = t + shipFee(t), v = f.querySelector('input[name=pay]:checked').value, no = 'FL-' + Math.floor(100000 + Math.random() * 900000);
  var msg = { cod: 'Please keep ' + money(tot) + ' ready to pay in cash on delivery.', bank: 'Please transfer ' + money(tot) + ' to our bank account and use ' + no + ' as the payment reference.', card: 'Card payment is a demo in this store, so no payment was taken.' }[v];
  var d = document.createElement('div'); d.className = 'ok';
  function add(tag, txt, cls) { var x = document.createElement(tag); if (cls) x.className = cls; x.textContent = txt; d.appendChild(x); return x }
  add('div', '✓', 'tick'); add('h2', 'Thank you, ' + name.split(' ')[0] + '!'); add('p', 'Your order ' + no + ' has been placed.'); add('p', 'Total: ' + money(tot)).style.fontWeight = '600'; add('p', msg); add('p', 'We will contact you on ' + phone + ' to confirm delivery.').style.color = 'var(--mute)';
  var b = add('button', 'Continue shopping', 'btn'); b.setAttribute('data-close', '');
  var s = $('#cks'); s.innerHTML = ''; s.appendChild(d); $('#ckv').style.display = 'none'; s.style.display = 'block';
  cart = {}; drawCart();
};
document.addEventListener('change', function (e) { if (e.target.name === 'pay') renderPay() });
document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') e.target.style.visibility = 'hidden' }, true);
document.addEventListener('click', function (e) {
  if (e.target.classList && e.target.classList.contains('modal')) { closeModals(); return }
  var t = e.target.closest('[data-add],[data-inc],[data-dec],[data-like],[data-cat],[data-all],[data-open],[data-close],[data-size],[data-col],[data-q],[data-padd]');
  if (t) {
    var d = t.dataset;
    if (d.add) { addItem(d.add, defSize(pOf(d.add)), 0, 1); toast('Added to cart') }
    else if (d.open) { openProduct(d.open) }
    else if (d.close !== undefined) { closeModals() }
    else if (d.size !== undefined) { cur.si = +d.size; renderPM('[data-size="' + d.size + '"]') }
    else if (d.col !== undefined) { cur.ci = +d.col; renderPM('[data-col="' + d.col + '"]') }
    else if (d.q !== undefined) { cur.q = Math.max(1, Math.min(10, cur.q + +d.q)); renderPM('[data-q="' + d.q + '"]') }
    else if (d.padd !== undefined) { addItem(cur.p.id, cur.si, cur.ci, cur.q); closeModals(); toast('Added to cart'); $('#drawer').classList.add('open') }
    else if (d.inc) { cart[d.inc]++; drawCart() }
    else if (d.dec) { if (--cart[d.dec] < 1) delete cart[d.dec]; drawCart() }
    else if (d.like) { liked[d.like] = !liked[d.like]; shop() }
    else if (d.cat !== undefined) { cat = (cat === d.cat && t.tagName === 'BUTTON') ? null : d.cat; bar(); shop(); if (t.tagName === 'BUTTON') $('#shop').scrollIntoView({ behavior: 'smooth' }) }
    else if (d.all !== undefined) { cat = null; all = true; bar(); shop() }
  }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModals(); $('#drawer').classList.remove('open') } });
$('#open').onclick = function () { $('#drawer').classList.add('open') };
$('#close').onclick = function () { $('#drawer').classList.remove('open') };
$('#checkout').onclick = function () { if (!Object.keys(cart).length) return toast('Your cart is empty'); $('#drawer').classList.remove('open'); openCheckout() };
$('#nl').onsubmit = function (e) { e.preventDefault(); toast('Subscribed. Thank you!'); e.target.reset() };
var hd = document.querySelector('.hdr'); function sc() { hd.classList.toggle('scrolled', window.scrollY > 40) } addEventListener('scroll', sc, { passive: true }); sc();
bar(); shop(); drawCart();

/* ---- Chatbot: edit the replies below to match your store ---- */
var FAQ = {
  ship: 'We offer free shipping on orders over Rs. 150,000. Smaller orders ship for a flat fee of Rs. 2,500, and delivery usually takes 5-7 working days.',
  ret: 'You can return any item within 30 days, hassle-free. Items should be unused and in their original packaging.',
  pay: 'We accept all major cards and secure online payments. Your payment details are always encrypted.',
  track: 'To track your order, open the confirmation email and click "Track order", or send us your order number and we will check it for you.',
  contact: 'You can reach our team at hello@farialiving.com, Monday to Saturday, 10am to 7pm.',
  eco: 'Our furniture uses sustainable, ethically sourced materials like responsibly harvested oak and recycled fabrics, and is built to last.',
  deal: 'Join our community with the newsletter at the bottom of the page for exclusive offers and early access to new arrivals.'
};
(function () {
  var box = document.getElementById('cb'), btn = document.getElementById('cbtn'), log = document.getElementById('cblog'), inp = document.getElementById('cbin'), started = false;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e }
  function say(role, text, acts) { var m = el('div', 'm ' + role, text); if (acts && acts.length) { var a = el('div', 'acts'); acts.forEach(function (b) { var k = el('button', '', b[0]); k.type = 'button'; k.onclick = b[1]; a.appendChild(k) }); m.appendChild(a) } log.appendChild(m); log.scrollTop = log.scrollHeight }
  function bot(text, acts) { var t = el('div', 'm bot typing', '...'); log.appendChild(t); log.scrollTop = log.scrollHeight; setTimeout(function () { t.remove(); say('bot', text, acts) }, 450) }
  function addCart(p) { addItem(p.id, defSize(p), 0, 1); toast('Added to cart') }
  function openCart() { document.getElementById('drawer').classList.add('open') }
  function card(p) { return p.n + ' - ' + money(p.p) + '\nRated ' + p.r }
  function prodActs(p) { return [['Add to cart', function () { addCart(p); bot('Added ' + p.n + ' to your cart.', [['View cart', openCart]]) }], ['View details', function () { openProduct(p.id) }]] }
  function reply(q) {
    q = q.toLowerCase();
    var found = P.filter(function (p) { return new RegExp(p.k).test(q) });
    if (/^(hi|hello|hey|salam|assalam|hola)\b/.test(q)) return bot('Hello! Welcome to Faria Living. How can I help you today?');
    if (/thank|shukriya|thx/.test(q)) return bot('You are most welcome! Anything else I can help with?');
    if (/ship|deliver|dispatch/.test(q)) return bot(FAQ.ship);
    if (/return|refund|exchange|wapas/.test(q)) return bot(FAQ.ret);
    if (/track|order status|where is my order/.test(q)) return bot(FAQ.track);
    if (/contact|email|phone|call|whatsapp|human|support|hours|agent/.test(q)) return bot(FAQ.contact);
    if (/sustain|\beco|material|wood|green/.test(q)) return bot(FAQ.eco);
    if (/discount|offer|sale|coupon|deal/.test(q)) return bot(FAQ.deal);
    if (/pay|cash|cod|checkout/.test(q)) return bot(FAQ.pay);
    if (/add|buy|want|purchase/.test(q) && found.length) { if (found.length > 1) return bot('Which one would you like to add?', found.slice(0, 5).map(function (p) { return [p.n, function () { addCart(p); bot('Added ' + p.n + ' to your cart.', [['View cart', openCart]]) }] })); addCart(found[0]); return bot('Done! I added ' + found[0].n + ' (' + money(found[0].p) + ') to your cart.', [['View cart', openCart]]) }
    var c = CATS.filter(function (x) { return q.indexOf(x[0].toLowerCase()) > -1 || (x[0] === 'Decor' && /decor/.test(q)) })[0];
    if (c) { cat = c[0]; bar(); shop(); var n = P.filter(function (p) { return p.c === c[0] }).length; document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); return bot(n ? 'Here are our ' + c[0] + ' pieces. I have scrolled to them for you.' : 'New ' + c[0] + ' pieces are coming soon. Meanwhile, take a look at our bestsellers!') }
    if (/cart|basket/.test(q)) { var ks = Object.keys(cart); if (!ks.length) return bot('Your cart is empty. Want to see our bestsellers?', [['Show bestsellers', function () { ask('bestsellers') }]]); var lines = ks.map(function (k) { var o = parse(k); return cart[k] + ' x ' + o.p.n + ' (' + o.p.col[o.ci][0] + ')' }); return bot('In your cart:\n' + lines.join('\n') + '\nTotal: ' + money(cartTotal()), [['Open cart', openCart], ['Checkout', function () { $('#checkout').click() }]]) }
    if (found.length === 1) { var p = found[0]; return bot(card(p) + '\n' + p.d, prodActs(p)) }
    if (found.length > 1 && !/price|cost|qeemat|daam|how much|kitne|list/.test(q)) return bot('I found a few options. Which one would you like to see?', found.slice(0, 5).map(function (p) { return [p.n, function () { openProduct(p.id) }] }))
    if (/price|cost|qeemat|daam|how much|kitne|product|best|popular|show|furniture|recommend|list|catalog/.test(q)) { var bl = P.filter(function (p) { return p.best }); return bot('Our bestsellers:\n' + bl.map(function (p) { return p.n + ' - ' + money(p.p) }).join('\n') + '\nWe also have pieces for every room.', bl.map(function (p) { return ['View ' + p.n.split(' ')[0], function () { openProduct(p.id) }] }).concat([['See all', function () { all = true; cat = null; bar(); shop(); $('#shop').scrollIntoView({ behavior: 'smooth' }) }]])) }
    bot('I am not sure I understood that. I can help with products, prices, shipping, returns, order tracking and your cart. You can also reach our team: ' + FAQ.contact);
  }
  function ask(t) { say('user', t); reply(t) }
  ['Bestsellers', 'Shipping', 'Returns', 'Track order', 'Talk to support'].forEach(function (t) { var b = el('button', '', t); b.type = 'button'; b.onclick = function () { ask(t) }; document.getElementById('cbchips').appendChild(b) });
  function toggle(o) { box.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); if (o) { if (!started) { started = true; say('bot', 'Hi, I am the Faria Living assistant. Ask me about our furniture, prices, shipping or returns.') } inp.focus() } }
  btn.onclick = function () { toggle(!box.classList.contains('open')) };
  document.getElementById('cbx').onclick = function () { toggle(false); btn.focus() };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) toggle(false) });
  document.getElementById('cbform').onsubmit = function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; inp.value = ''; ask(v) };
})();