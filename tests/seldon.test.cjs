const { methods } = require('../dist/index.cjs');
const docs = require('../docs.json');

test.each([
  "exportprivateauditreport",
  "forgetprivateviewkey",
  "importprivateviewkey",
  "scanprivateaudit",
  "verifyprivatepaymentproof",
  "exportprivateauditkey",
  "exportprivateviewkey",
  "getprivatepaymentproof",
  "prepareprivatedeposit"
])('Seldon RPC %s is documented and exported', method => {
  expect(methods[method]).toBe(method);
  expect(docs[method]).toMatch(new RegExp('^' + method + ' '));
});

test('SLA1 recipients and transparent script restrictions', () => {
  expect(docs.getnewprivateaddress).toContain('SLA1');
  expect(docs.privatedeposit).toContain('Legacy P2PKH is excluded');
  expect(docs.privatewithdraw).toContain('ecdsa_v3_address');
});
