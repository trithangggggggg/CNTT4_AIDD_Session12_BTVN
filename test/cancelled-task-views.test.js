const assert = require('node:assert/strict');
const test = require('node:test');
const { createApp } = require('../src/server');
const { startApp } = require('./helpers');

const tasks = [
  { id: 1, title: 'Hoàn thành báo cáo cũ', assignee_id: 2, due_date: '2026-12-14', done: true },
  { id: 2, title: 'Chuẩn bị dữ liệu cũ', assignee_id: 2, due_date: '2026-12-15', done: false },
  { id: 3, title: 'Hủy buổi thử', assignee_id: 2, due_date: '2026-12-16', done: false, cancelled: true },
];

async function appFor(context) {
  const app = await startApp({ tasks, today: '2026-12-14' });
  context.after(() => app.close());
  return app;
}

test('C5, C6: done=false chỉ trả việc đang mở; việc đã hủy còn tra được', async (context) => {
  const app = await appFor(context);
  const all = await app.call('GET', '/tasks');
  assert.deepEqual(all, { status: 200, body: tasks });
  const open = await app.call('GET', '/tasks?done=false');
  assert.deepEqual(open, { status: 200, body: [tasks[1]] });
  const history = await app.call('GET', '/tasks?q=huy');
  assert.deepEqual(history, { status: 200, body: [tasks[2]] });
  assert.deepEqual(await app.call('GET', '/tasks?done=true'), { status: 200, body: [tasks[0]] });
});

test('C5: số việc mở theo thành viên bỏ qua việc đã hủy', async (context) => {
  const app = await appFor(context);
  const response = await app.call('GET', '/members');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body.map(member => [member.id, member.open_task_count]), [[1, 0], [2, 1], [3, 0]]);
});

test('C5: báo cáo tuần bỏ việc đã hủy khỏi số việc mở và danh sách hạn', async (context) => {
  const app = await appFor(context);
  const response = await app.call('GET', '/reports/weekly');
  assert.equal(response.status, 200);
  assert.equal(response.body.done_count, 1);
  assert.equal(response.body.open_count, 1);
  assert.deepEqual(response.body.due_this_week.map(task => task.id), [2]);
});

test('C1–C6: trang trình duyệt và script giao diện được phục vụ cùng API', async (context) => {
  const server = createApp();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const page = await fetch(base + '/');
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type'), /^text\/html/);
  assert.match(await page.text(), /src="\/app\.js"/);
  const script = await fetch(base + '/app.js');
  assert.equal(script.status, 200);
  assert.match(script.headers.get('content-type'), /javascript/);
});
