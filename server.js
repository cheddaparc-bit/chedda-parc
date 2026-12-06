/* Chedda Phone — متجر + لوحة إدارة (Express + JSON DB) */
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
fs.mkdirSync(DATA_DIR, { recursive: true });

function seed() {
  const P = (id, name, category, brand, price, cost, stock, emoji, desc, barcode) =>
    ({ id, name, category, brand, price, cost, stock, emoji, desc, barcode, image: '', active: true });
  const products = [
    P(1, 'Samsung Galaxy A16', 'phones', 'Samsung', 38500, 36200, 6, '📱', 'شاشة 6.7" • 128GB • 4RAM', 'CH-1001'),
    P(2, 'Samsung Galaxy A06', 'phones', 'Samsung', 25900, 24100, 8, '📱', 'شاشة 6.7" • 64GB • 4RAM', 'CH-1002'),
    P(3, 'Xiaomi Redmi 14C', 'phones', 'Xiaomi', 24500, 22900, 10, '📱', 'شاشة 6.88" • 128GB • 4RAM', 'CH-1003'),
    P(4, 'Xiaomi Redmi Note 14', 'phones', 'Xiaomi', 41900, 39600, 5, '📱', 'AMOLED 6.67" • 256GB • 8RAM', 'CH-1004'),
    P(5, 'Realme C61', 'phones', 'Realme', 27500, 25800, 4, '📱', 'شاشة 6.74" • 128GB • 6RAM', 'CH-1005'),
    P(6, 'OPPO A3x', 'phones', 'OPPO', 26900, 25200, 4, '📱', 'شاشة 6.67" • 128GB • 4RAM', 'CH-1006'),
    P(7, 'iPhone 13 — 128GB', 'phones', 'Apple', 118000, 112000, 2, '📱', 'أصلي • ضمان سنة • بطارية 100%', 'CH-1007'),
    P(8, 'iPhone 15 — 128GB', 'phones', 'Apple', 189000, 181000, 1, '📱', 'أصلي • ضمان سنة', 'CH-1008'),
    P(9, 'شاحن Samsung أصلي 25W', 'accessories', 'Samsung', 1900, 1450, 25, '🔌', 'شحن سريع Super Fast Charging', 'CH-2001'),
    P(10, 'كابل USB-C شحن سريع', 'accessories', '', 450, 280, 60, '🔗', 'طول 1م • يدعم 3A', 'CH-2002'),
    P(11, 'كابل iPhone Lightning', 'accessories', 'Apple', 550, 350, 30, '🔗', 'طول 1م • جودة عالية', 'CH-2003'),
    P(12, 'سماعات Bluetooth لاسلكية', 'accessories', '', 3200, 2400, 15, '🎧', 'جودة صوت عالية • علبة شحن', 'CH-2004'),
    P(13, 'سماعات سلكية مع ميكروفون', 'accessories', '', 650, 400, 40, '🎧', 'صوت نقي • متوافقة مع الجميع', 'CH-2005'),
    P(14, 'باور بانك 10000mAh', 'accessories', '', 2900, 2200, 12, '🔋', 'شحن سريع 22.5W • منفذان', 'CH-2006'),
    P(15, 'غطاء واقي سيليكون', 'accessories', '', 800, 450, 100, '🛡️', 'متوفر لجميع الموديلات', 'CH-2007'),
    P(16, 'لاصق حماية زجاجي 9H', 'accessories', '', 500, 250, 150, '🛡️', 'تركيب مجاني بالمحل', 'CH-2008'),
    P(17, 'حامل هاتف للسيارة', 'accessories', '', 750, 480, 20, '🚗', 'تثبيت قوي • دوران 360°', 'CH-2009'),
    P(18, 'بطاقة ذاكرة 64GB', 'accessories', '', 1600, 1200, 25, '💾', 'Class 10 • سرعة عالية', 'CH-2010'),
    P(19, 'شريحة Mobilis — عرض Pix', 'sim', 'Mobilis', 500, 350, 50, '📶', 'تفعيل فوري • 500 دج رصيد + إنترنت', 'CH-3001'),
    P(20, 'شريحة Mobilis — 2000 دج', 'sim', 'Mobilis', 1000, 800, 40, '📶', 'رصيد 2000 دج + 20GB إنترنت', 'CH-3002'),
    P(21, 'شريحة Djezzy — Hayla', 'sim', 'Djezzy', 600, 420, 50, '📶', 'مكالمات مجانية + 15GB', 'CH-3003'),
    P(22, 'شريحة Djezzy — عرض خاص', 'sim', 'Djezzy', 1200, 950, 35, '📶', '30GB + مكالمات غير محدودة', 'CH-3004'),
    P(23, 'شريحة Ooredoo — Haya!', 'sim', 'Ooredoo', 500, 350, 50, '📶', 'تفعيل فوري • 10GB + رصيد', 'CH-3005'),
    P(24, 'شريحة Ooredoo — Dima', 'sim', 'Ooredoo', 1500, 1200, 30, '📶', '40GB + مكالمات لكل الشبكات', 'CH-3006')
  ];
  return {
    settings: {
      shopName: 'Chedda Phone',
      tagline: 'هواتف • لواحق • شحن رصيد • شرائح SIM',
      whatsapp: '213550000000',
      phone: '0550 00 00 00',
      address: 'شارع الأمير عبد القادر، وسط المدينة',
      wilaya: 'الجزائر',
      hours: 'كل يوم من 9:00 إلى 20:00',
      deliveryFee: 400,
      currency: 'دج',
      adminPassword: 'chedda2026'
    },
    products, orders: [], sales: [], customers: [], debts: [], suppliers: [],
    counters: { product: 24, order: 1000, sale: 0, customer: 0, debt: 0, supplier: 0 }
  };
}

let db;
try { db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
catch { db = seed(); fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 1)); }

const save = () => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 1));

/* ترجمات المنتجات الافتراضية — تُضاف مرة واحدة للقواعد الموجودة */
const SEED_I18N = {
  1: { nameFr: 'Samsung Galaxy A16', nameEn: 'Samsung Galaxy A16', descFr: 'Écran 6,7" • 128 Go • 4 Go RAM', descEn: '6.7" display • 128GB • 4GB RAM' },
  2: { nameFr: 'Samsung Galaxy A06', nameEn: 'Samsung Galaxy A06', descFr: 'Écran 6,7" • 64 Go • 4 Go RAM', descEn: '6.7" display • 64GB • 4GB RAM' },
  3: { nameFr: 'Xiaomi Redmi 14C', nameEn: 'Xiaomi Redmi 14C', descFr: 'Écran 6,88" • 128 Go • 4 Go RAM', descEn: '6.88" display • 128GB • 4GB RAM' },
  4: { nameFr: 'Xiaomi Redmi Note 14', nameEn: 'Xiaomi Redmi Note 14', descFr: 'AMOLED 6,67" • 256 Go • 8 Go RAM', descEn: '6.67" AMOLED • 256GB • 8GB RAM' },
  5: { nameFr: 'Realme C61', nameEn: 'Realme C61', descFr: 'Écran 6,74" • 128 Go • 6 Go RAM', descEn: '6.74" display • 128GB • 6GB RAM' },
  6: { nameFr: 'OPPO A3x', nameEn: 'OPPO A3x', descFr: 'Écran 6,67" • 128 Go • 4 Go RAM', descEn: '6.67" display • 128GB • 4GB RAM' },
  7: { nameFr: 'iPhone 13 — 128 Go', nameEn: 'iPhone 13 — 128GB', descFr: 'Original • Garantie 1 an • Batterie 100%', descEn: 'Original • 1-year warranty • 100% battery' },
  8: { nameFr: 'iPhone 15 — 128GB', nameEn: 'iPhone 15 — 128GB', descFr: 'Original • Garantie 1 an', descEn: 'Original • 1-year warranty' },
  9: { nameFr: 'Chargeur Samsung 25W original', nameEn: 'Original Samsung 25W charger', descFr: 'Charge rapide Super Fast Charging', descEn: 'Super Fast Charging' },
  10: { nameFr: 'Câble USB-C charge rapide', nameEn: 'USB-C fast charging cable', descFr: '1 m • 3A', descEn: '1 m • 3A' },
  11: { nameFr: 'Câble iPhone Lightning', nameEn: 'iPhone Lightning cable', descFr: '1 m • haute qualité', descEn: '1 m • high quality' },
  12: { nameFr: 'Écouteurs Bluetooth sans fil', nameEn: 'Wireless Bluetooth earbuds', descFr: 'Son haute qualité • boîtier de charge', descEn: 'High-quality sound • charging case' },
  13: { nameFr: 'Écouteurs filaires avec micro', nameEn: 'Wired earphones with mic', descFr: 'Son clair • universels', descEn: 'Clear sound • universal' },
  14: { nameFr: 'Power bank 10000 mAh', nameEn: '10000mAh power bank', descFr: 'Charge rapide 22,5W • 2 ports', descEn: '22.5W fast charging • 2 ports' },
  15: { nameFr: 'Coque silicone de protection', nameEn: 'Silicone protective case', descFr: 'Disponible pour tous les modèles', descEn: 'Available for all models' },
  16: { nameFr: 'Verre trempé 9H', nameEn: '9H tempered glass', descFr: 'Pose gratuite en boutique', descEn: 'Free installation in store' },
  17: { nameFr: 'Support téléphone voiture', nameEn: 'Car phone holder', descFr: 'Fixation solide • rotation 360°', descEn: 'Strong mount • 360° rotation' },
  18: { nameFr: 'Carte mémoire 64 Go', nameEn: '64GB memory card', descFr: 'Class 10 • haute vitesse', descEn: 'Class 10 • high speed' },
  19: { nameFr: 'Puce Mobilis — offre Pix', nameEn: 'Mobilis SIM — Pix offer', descFr: 'Activation immédiate • 500 DA de crédit + internet', descEn: 'Instant activation • 500 DA credit + data' },
  20: { nameFr: 'Puce Mobilis — 2000 DA', nameEn: 'Mobilis SIM — 2000 DA', descFr: '2000 DA de crédit + 20 Go', descEn: '2000 DA credit + 20GB data' },
  21: { nameFr: 'Puce Djezzy — Hayla', nameEn: 'Djezzy SIM — Hayla', descFr: 'Appels gratuits + 15 Go', descEn: 'Free calls + 15GB data' },
  22: { nameFr: 'Puce Djezzy — offre spéciale', nameEn: 'Djezzy SIM — special offer', descFr: '30 Go + appels illimités', descEn: '30GB + unlimited calls' },
  23: { nameFr: 'Puce Ooredoo — Haya!', nameEn: 'Ooredoo SIM — Haya!', descFr: 'Activation immédiate • 10 Go + crédit', descEn: 'Instant activation • 10GB + credit' },
  24: { nameFr: 'Puce Ooredoo — Dima', nameEn: 'Ooredoo SIM — Dima', descFr: '40 Go + appels tous réseaux', descEn: '40GB + all-network calls' }
};
let _mig = false;
for (const p of db.products) { const tr = SEED_I18N[p.id]; if (tr && !p.nameFr) { Object.assign(p, tr); _mig = true; } }
if (_mig) save();
const nextId = k => { db.counters[k] = (db.counters[k] || 0) + 1; return db.counters[k]; };
const now = () => new Date().toISOString();

const tokens = new Map();
const app = express();
app.use(express.json({ limit: '2mb' }));

function auth(req, res, next) {
  const t = (req.headers.authorization || '').replace('Bearer ', '');
  if (tokens.has(t) && tokens.get(t) > Date.now()) return next();
  res.status(401).json({ error: 'غير مصرح — سجّل الدخول من جديد' });
}

/* ---------- عام ---------- */
app.get('/api/health', (req, res) => res.json({ ok: true, shop: db.settings.shopName }));

app.post('/api/login', (req, res) => {
  if ((req.body || {}).password === db.settings.adminPassword) {
    const t = crypto.randomBytes(24).toString('hex');
    tokens.set(t, Date.now() + 7 * 24 * 3600 * 1000);
    res.json({ token: t });
  } else res.status(403).json({ error: 'كلمة المرور خاطئة' });
});

app.get('/api/settings', (req, res) => {
  const s = { ...db.settings }; delete s.adminPassword; res.json(s);
});

app.get('/api/products', (req, res) => res.json(db.products.filter(p => p.active !== false)));

/* إنشاء طلب من واجهة الزبائن (منتجات / شحن رصيد) */
app.post('/api/orders', (req, res) => {
  const b = req.body || {}; const c = b.customer || {};
  if (!c.name || !c.phone) return res.status(400).json({ error: 'الاسم ورقم الهاتف مطلوبان' });
  const type = b.type === 'recharge' ? 'recharge' : 'products';
  let items = [], total = 0;
  if (type === 'recharge') {
    const r = b.recharge || {}; const amount = Number(r.amount);
    if (!r.operator || !r.number || !(amount >= 50)) return res.status(400).json({ error: 'بيانات الشحن غير مكتملة (أقل مبلغ 50 دج)' });
    items = [{ name: 'شحن رصيد ' + r.operator, price: amount, qty: 1, emoji: '⚡', meta: { number: String(r.number), operator: r.operator } }];
    total = amount;
  } else {
    if (!Array.isArray(b.items) || !b.items.length) return res.status(400).json({ error: 'السلة فارغة' });
    for (const it of b.items) {
      const p = db.products.find(x => x.id === Number(it.id));
      if (!p || p.active === false) return res.status(400).json({ error: 'منتج غير موجود' });
      const qty = Math.max(1, Math.min(99, Number(it.qty) || 1));
      items.push({ productId: p.id, name: p.name, price: p.price, qty, emoji: p.emoji });
      total += p.price * qty;
      p.stock = Math.max(0, (p.stock || 0) - qty);
    }
  }
  const delivery = (type !== 'recharge' && b.delivery === 'delivery') ? 'delivery' : 'pickup';
  const fee = delivery === 'delivery' ? (Number(db.settings.deliveryFee) || 0) : 0;
  total += fee;
  const order = {
    id: nextId('order'), type,
    customer: { name: String(c.name), phone: String(c.phone), wilaya: c.wilaya || '', address: c.address || '' },
    items, delivery, deliveryFee: fee, total,
    status: 'new', channel: b.channel === 'whatsapp' ? 'whatsapp' : 'web',
    note: b.note || '', createdAt: now()
  };
  db.orders.unshift(order); save();
  res.json({ ok: true, order });
});

/* ---------- الإدارة ---------- */
app.get('/api/admin/all', auth, (req, res) => {
  const s = { ...db.settings }; delete s.adminPassword;
  res.json({ settings: s, products: db.products, orders: db.orders, sales: db.sales, customers: db.customers, debts: db.debts, suppliers: db.suppliers });
});

app.put('/api/settings', auth, (req, res) => {
  const b = req.body || {};
  const allowed = ['shopName', 'tagline', 'whatsapp', 'phone', 'address', 'wilaya', 'hours', 'deliveryFee', 'currency'];
  for (const k of allowed) if (b[k] !== undefined) db.settings[k] = b[k];
  if (b.newPassword && String(b.newPassword).length >= 4) db.settings.adminPassword = String(b.newPassword);
  save(); res.json({ ok: true });
});

app.post('/api/products', auth, (req, res) => {
  const b = req.body || {};
  if (!b.name || !(Number(b.price) >= 0)) return res.status(400).json({ error: 'الاسم والسعر مطلوبان' });
  const p = {
    id: nextId('product'), name: b.name, category: b.category || 'accessories', brand: b.brand || '',
    price: Number(b.price) || 0, cost: Number(b.cost) || 0, stock: Number(b.stock) || 0,
    emoji: b.emoji || '📦', desc: b.desc || '', barcode: b.barcode || '', image: b.image || '', active: true,
    nameFr: b.nameFr || '', nameEn: b.nameEn || '', descFr: b.descFr || '', descEn: b.descEn || ''
  };
  db.products.push(p); save(); res.json({ ok: true, product: p });
});

app.put('/api/products/:id', auth, (req, res) => {
  const p = db.products.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).json({ error: 'غير موجود' });
  const b = req.body || {};
  for (const k of ['name', 'category', 'brand', 'emoji', 'desc', 'barcode', 'image', 'nameFr', 'nameEn', 'descFr', 'descEn']) if (b[k] !== undefined) p[k] = b[k];
  for (const k of ['price', 'cost', 'stock']) if (b[k] !== undefined) p[k] = Number(b[k]) || 0;
  save(); res.json({ ok: true, product: p });
});

app.delete('/api/products/:id', auth, (req, res) => {
  db.products = db.products.filter(x => x.id !== Number(req.params.id));
  save(); res.json({ ok: true });
});

app.put('/api/orders/:id', auth, (req, res) => {
  const o = db.orders.find(x => x.id === Number(req.params.id));
  if (!o) return res.status(404).json({ error: 'غير موجود' });
  const st = req.body.status;
  if (!['new', 'processing', 'done', 'cancelled'].includes(st)) return res.status(400).json({ error: 'حالة غير صالحة' });
  if (st === 'cancelled' && o.status !== 'cancelled' && o.type === 'products') {
    for (const it of o.items) { const p = db.products.find(x => x.id === it.productId); if (p) p.stock += it.qty; }
  }
  if (o.status === 'cancelled' && st !== 'cancelled' && o.type === 'products') {
    for (const it of o.items) { const p = db.products.find(x => x.id === it.productId); if (p) p.stock = Math.max(0, p.stock - it.qty); }
  }
  o.status = st; o.updatedAt = now(); save(); res.json({ ok: true, order: o });
});

/* نقطة البيع */
app.post('/api/sales', auth, (req, res) => {
  const b = req.body || {};
  if (!Array.isArray(b.items) || !b.items.length) return res.status(400).json({ error: 'السلة فارغة' });
  let total = 0, cost = 0; const items = [];
  for (const it of b.items) {
    const p = db.products.find(x => x.id === Number(it.id));
    if (!p) return res.status(404).json({ error: 'منتج غير موجود' });
    const qty = Math.max(1, Number(it.qty) || 1);
    const price = it.price !== undefined ? Number(it.price) : p.price;
    items.push({ productId: p.id, name: p.name, price, qty, emoji: p.emoji });
    total += price * qty; cost += (p.cost || 0) * qty;
    p.stock = Math.max(0, (p.stock || 0) - qty);
  }
  const payment = b.payment === 'debt' ? 'debt' : 'cash';
  const paid = payment === 'debt' ? Math.min(total, Number(b.paid) || 0) : total;
  const sale = {
    id: nextId('sale'), items, total, cost, paid, payment,
    customerId: b.customerId || null, customerName: b.customerName || 'زبون نقدي', createdAt: now()
  };
  db.sales.unshift(sale);
  if (payment === 'debt' && total - paid > 0) {
    db.debts.unshift({
      id: nextId('debt'), customerId: sale.customerId, customerName: sale.customerName,
      amount: total - paid, paid: 0, note: 'فاتورة بيع #' + sale.id, createdAt: now(), payments: []
    });
  }
  save(); res.json({ ok: true, sale });
});

/* العملاء */
app.post('/api/customers', auth, (req, res) => {
  const b = req.body || {};
  if (!b.name) return res.status(400).json({ error: 'الاسم مطلوب' });
  const c = { id: nextId('customer'), name: b.name, phone: b.phone || '', note: b.note || '', createdAt: now() };
  db.customers.push(c); save(); res.json({ ok: true, customer: c });
});
app.put('/api/customers/:id', auth, (req, res) => {
  const c = db.customers.find(x => x.id === Number(req.params.id));
  if (!c) return res.status(404).json({ error: 'غير موجود' });
  Object.assign(c, { name: req.body.name ?? c.name, phone: req.body.phone ?? c.phone, note: req.body.note ?? c.note });
  save(); res.json({ ok: true });
});
app.delete('/api/customers/:id', auth, (req, res) => {
  db.customers = db.customers.filter(x => x.id !== Number(req.params.id)); save(); res.json({ ok: true });
});

/* الديون */
app.post('/api/debts', auth, (req, res) => {
  const b = req.body || {};
  if (!b.customerName || !(Number(b.amount) > 0)) return res.status(400).json({ error: 'الاسم والمبلغ مطلوبان' });
  const d = { id: nextId('debt'), customerId: b.customerId || null, customerName: b.customerName, amount: Number(b.amount), paid: 0, note: b.note || '', createdAt: now(), payments: [] };
  db.debts.unshift(d); save(); res.json({ ok: true, debt: d });
});
app.post('/api/debts/:id/pay', auth, (req, res) => {
  const d = db.debts.find(x => x.id === Number(req.params.id));
  if (!d) return res.status(404).json({ error: 'غير موجود' });
  const amt = Number(req.body.amount);
  if (!(amt > 0)) return res.status(400).json({ error: 'مبلغ غير صالح' });
  d.paid += amt; d.payments.push({ amount: amt, date: now() });
  save(); res.json({ ok: true, debt: d });
});
app.delete('/api/debts/:id', auth, (req, res) => {
  db.debts = db.debts.filter(x => x.id !== Number(req.params.id)); save(); res.json({ ok: true });
});

/* الموردون */
app.post('/api/suppliers', auth, (req, res) => {
  const b = req.body || {};
  if (!b.name) return res.status(400).json({ error: 'الاسم مطلوب' });
  const s = { id: nextId('supplier'), name: b.name, phone: b.phone || '', category: b.category || '', note: b.note || '', createdAt: now() };
  db.suppliers.push(s); save(); res.json({ ok: true });
});
app.put('/api/suppliers/:id', auth, (req, res) => {
  const s = db.suppliers.find(x => x.id === Number(req.params.id));
  if (!s) return res.status(404).json({ error: 'غير موجود' });
  Object.assign(s, { name: req.body.name ?? s.name, phone: req.body.phone ?? s.phone, category: req.body.category ?? s.category, note: req.body.note ?? s.note });
  save(); res.json({ ok: true });
});
app.delete('/api/suppliers/:id', auth, (req, res) => {
  db.suppliers = db.suppliers.filter(x => x.id !== Number(req.params.id)); save(); res.json({ ok: true });
});

app.get('/api/admin/export', auth, (req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename="chedda-backup.json"');
  res.json(db);
});

/* رفع صور المنتجات */
app.post('/api/upload', auth, express.raw({ type: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'], limit: '8mb' }), (req, res) => {
  if (!Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({ error: 'لم يتم رفع صورة صالحة' });
  const ct = req.headers['content-type'] || '';
  const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : ct.includes('gif') ? 'gif' : 'jpg';
  const name = 'p-' + Date.now() + '-' + crypto.randomBytes(4).toString('hex') + '.' + ext;
  fs.writeFileSync(path.join(UPLOAD_DIR, name), req.body);
  res.json({ ok: true, url: '/uploads/products/' + name });
});

app.get('/admin', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'admin.html')));
app.use('/uploads/products', express.static(UPLOAD_DIR));
app.use(express.static(PUBLIC_DIR));

app.use((err, req, res, next) => { console.error(err); res.status(500).json({ error: 'خطأ في الخادم' }); });

app.listen(PORT, '0.0.0.0', () => console.log('✅ Chedda Phone running on http://0.0.0.0:' + PORT));
