const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');

function item(hsn, price, qty = 1) {
  return { id: 1, name: 'Sample product', sku: 'TEST', hsn, price, qty };
}

function sums({ subtotal, discount, tax, total }) {
  return { subtotal, discount, tax, total };
}

test('invoice applies the checkout coupon cap before GST', () => {
  const order = { items: [item('1508', 2240)], coupon: 'SAVE10' };
  assert.deepEqual(sums(invoice.computeInvoiceFigures(order)), {
    subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5
  });
});

test('invoice applies the HSN rate separately to each item without a coupon', () => {
  const order = { items: [item('1006', 100), item('0405', 100)] };
  const figures = invoice.computeInvoiceFigures(order);
  assert.equal(figures.tax, 17);
  assert.deepEqual(figures.rows.map(({ gstPercent, lineTax }) => [gstPercent, lineTax]), [
    [5, 5], [12, 12]
  ]);
});

test('invoice agrees with checkout for an 18% order without a coupon', () => {
  const order = { items: [item('0902', 100)] };
  assert.deepEqual(sums(invoice.computeInvoiceFigures(order)), {
    subtotal: 100, discount: 0, tax: 18, total: 118
  });
});

test('SAVE10 invoice matches the billed order and taxes each discounted line at 5%', () => {
  const order = {
    id: 1002,
    items: [item('1006', 640), item('1512', 190, 2)],
    coupon: 'SAVE10',
    total: 963.9
  };
  const figures = invoice.computeInvoiceFigures(order);
  assert.deepEqual(sums(figures), {
    subtotal: 1020, discount: 102, tax: 45.9, total: 963.9
  });
  assert.deepEqual(figures.rows.map(({ gstPercent, lineTax }) => [gstPercent, lineTax]), [
    [5, 28.8], [5, 17.1]
  ]);
  const html = invoice.render(order);
  assert.match(html, /Invoice Total<\/td><td class="r">₹963\.90/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
