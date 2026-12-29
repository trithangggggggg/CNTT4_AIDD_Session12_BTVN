const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { startApp } = require('./helpers');
const tasks = require('../data/tasks.json');
const members = require('../data/members.json');

let app;
before(async () => {
  app = await startApp({ tasks, members });
});
after(async () => {
  await app?.close();
});

test('Tiêu chí 15: due_to là ngày không có thật trả INVALID_QUERY', async () => {
  const response = await app.call('GET', '/tasks?due_to=2026-02-30');
  assert.equal(response.status, 400);
  assert.equal(response.body.error.code, 'INVALID_QUERY');
});

test('Tiêu chí 11, 16: khoảng hạn đúng một ngày trả việc #3', async () => {
  const response = await app.call('GET', '/tasks?due_from=2026-12-14&due_to=2026-12-14');
  assert.equal(response.status, 200);
  assert.deepStrictEqual(response.body.map(task => task.id), [3]);
});

test('Tiêu chí 14: assignee_id=0 trả INVALID_QUERY', async () => {
  const response = await app.call('GET', '/tasks?assignee_id=0');
  assert.equal(response.status, 400);
  assert.equal(response.body.error.code, 'INVALID_QUERY');
});

test('Tiêu chí 13: assignee_id ngoài nhóm trả mảng rỗng', async () => {
  const response = await app.call('GET', '/tasks?assignee_id=9');
  assert.equal(response.status, 200);
  assert.deepStrictEqual(response.body, []);
});

test('Tiêu chí 5, 6: ô tìm chỉ có dấu cách trả đủ sáu việc', async () => {
  const response = await app.call('GET', '/tasks?q=%20%20%20');
  assert.equal(response.status, 200);
  assert.deepStrictEqual(response.body.map(task => task.id), [1, 2, 3, 4, 5, 6]);
});
