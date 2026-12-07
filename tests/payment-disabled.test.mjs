import assert from 'node:assert/strict';
import test from 'node:test';

import payment from '../pages/api/payment.js';
import webhook from '../pages/api/webhook.js';

function call(handler, method) {
  const headers = {};
  const response = {
    statusCode: null,
    body: null,
    setHeader(name, value) { headers[name] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
  handler({ method, body: { status: 'APPROVED', totalPrice: 0 } }, response);
  return { ...response, headers };
}

for (const [name, handler] of [['payment', payment], ['webhook', webhook]]) {
  test(`${name} never confirms a POST`, () => {
    const response = call(handler, 'POST');
    assert.equal(response.statusCode, 503);
    assert.equal(response.body.success, undefined);
    assert.equal(response.body.qrCode, undefined);
    assert.equal(response.headers['Cache-Control'], 'no-store');
  });

  test(`${name} rejects other methods`, () => {
    const response = call(handler, 'GET');
    assert.equal(response.statusCode, 405);
  });
}
