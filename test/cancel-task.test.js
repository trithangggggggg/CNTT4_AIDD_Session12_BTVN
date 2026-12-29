const assert = require('node:assert/strict');
const test = require('node:test');
const { startApp } = require('./helpers');
const legacyTasks = require('../data/tasks.json');

async function appFor(context, tasks = legacyTasks) {
  const app = await startApp({ tasks });
  context.after(() => app.close());
  return app;
}

test('C1: hủy việc đang mở, giữ dòng dữ liệu do V1 tạo', async (context) => {
  const app = await appFor(context);
  const expected = { ...legacyTasks[1], cancelled: true };
  const response = await app.call('POST', '/tasks/2/cancel');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, expected);
  assert.deepEqual(await app.call('GET', '/tasks/2'), { status: 200, body: expected });
  assert.deepEqual(app.readTasks(), [legacyTasks[0], expected, ...legacyTasks.slice(2)]);
});

test('C2: từ chối hủy việc đã hoàn thành và giữ nguyên dữ liệu', async (context) => {
  const app = await appFor(context);
  const response = await app.call('POST', '/tasks/1/cancel');
  assert.equal(response.status, 409);
  assert.equal(response.body.error.code, 'TASK_STATE_CONFLICT');
  assert.deepEqual(app.readTasks(), legacyTasks);
});

test('C3: lần hủy thứ hai bị từ chối và không tạo thêm dòng', async (context) => {
  const app = await appFor(context);
  assert.equal((await app.call('POST', '/tasks/2/cancel')).status, 200);
  const afterFirst = app.readTasks();
  const response = await app.call('POST', '/tasks/2/cancel');
  assert.equal(response.status, 409);
  assert.equal(response.body.error.code, 'TASK_STATE_CONFLICT');
  assert.deepEqual(app.readTasks(), afterFirst);
});

test('C4: số việc sai hoặc không tồn tại bị từ chối', async (context) => {
  const app = await appFor(context);
  const invalid = await app.call('POST', '/tasks/0/cancel');
  assert.equal(invalid.status, 400);
  assert.equal(invalid.body.error.code, 'INVALID_ID');
  const missing = await app.call('POST', '/tasks/999/cancel');
  assert.equal(missing.status, 404);
  assert.equal(missing.body.error.code, 'TASK_NOT_FOUND');
  assert.deepEqual(app.readTasks(), legacyTasks);
});

test('C6: không thể đánh dấu hoàn thành việc đã hủy', async (context) => {
  const tasks = [{ ...legacyTasks[1], cancelled: true }];
  const app = await appFor(context, tasks);
  const response = await app.call('POST', '/tasks/2/complete');
  assert.equal(response.status, 409);
  assert.equal(response.body.error.code, 'TASK_STATE_CONFLICT');
  assert.deepEqual(app.readTasks(), tasks);
});
