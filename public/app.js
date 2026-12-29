const tasksList = document.querySelector('#tasks');
const filterForm = document.querySelector('#filter-form');
const createForm = document.querySelector('#create-form');
const cancelForm = document.querySelector('#cancel-form');
const cancelDialog = document.querySelector('#cancel-dialog');
const feedback = document.querySelector('#feedback');
let cancelTarget = '';
let refreshSequence = 0;
let writePending = false;

async function api(path, method = 'GET', payload) {
  const response = await fetch(path, {
    method,
    headers: payload ? { 'Content-Type': 'application/json' } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error?.message || 'Yêu cầu không thành công.');
  return result;
}

function showFeedback(message, isError = false) {
  feedback.textContent = message;
  feedback.classList.toggle('error', isError);
  feedback.hidden = false;
}

function dateLabel(isoDate) {
  return isoDate ? isoDate.split('-').reverse().join('/') : 'Chưa đặt hạn';
}

function button(label, onClick, className) {
  const element = document.createElement('button');
  element.textContent = label;
  element.type = 'button';
  element.className = className;
  element.addEventListener('click', onClick);
  return element;
}

function askToCancel(id, title = '') {
  if (writePending) return;
  cancelTarget = String(id);
  cancelDialog.returnValue = '';
  document.querySelector('#cancel-target').textContent =
    'Việc #' + cancelTarget + (title ? ' · ' + title : '');
  cancelDialog.showModal();
}

function showTask(task, members) {
  const item = document.createElement('li');
  const copy = document.createElement('div');
  const title = document.createElement('h3');
  const details = document.createElement('p');
  const status = document.createElement('span');
  const actions = document.createElement('div');

  title.textContent = '#' + task.id + ' · ' + task.title;
  details.textContent = dateLabel(task.due_date) + ' · ' + (members.get(task.assignee_id) || 'Chưa giao');
  const state = task.cancelled ? 'cancelled' : task.done ? 'done' : 'open';
  status.textContent = { cancelled: 'Đã hủy', done: 'Đã hoàn thành', open: 'Đang mở' }[state];
  status.className = 'badge ' + state;
  copy.append(title, details, status);

  actions.className = 'actions';
  if (state === 'open') {
    actions.append(button('Hoàn thành', () => {
      performWrite(() => api('/tasks/' + task.id + '/complete', 'POST'), 'Đã hoàn thành việc #' + task.id + '.');
    }, 'secondary'));
  }
  actions.append(button('Hủy việc', () => askToCancel(task.id, task.title), 'secondary cancel'));
  item.append(copy, actions);
  return item;
}

async function refreshBoard() {
  const sequence = ++refreshSequence;
  const filters = new URLSearchParams();
  if (filterForm.elements.q.value) filters.set('q', filterForm.elements.q.value);
  if (filterForm.elements.status.value) filters.set('done', filterForm.elements.status.value);
  const [tasks, members, report] = await Promise.all([
    api('/tasks?' + filters), api('/members'), api('/reports/weekly'),
  ]);
  if (sequence !== refreshSequence) return;

  const byId = new Map(members.map(member => [member.id, member.name]));
  tasksList.replaceChildren(...tasks.map(task => showTask(task, byId)));
  document.querySelector('#empty-list').hidden = tasks.length !== 0;
  document.querySelector('#open-count').textContent = report.open_count;
  document.querySelector('#done-count').textContent = report.done_count;

  const assignee = createForm.elements.assigneeId;
  const selected = assignee.value;
  assignee.replaceChildren(new Option('Chưa giao', ''), ...members.map(member =>
    new Option(member.name + ' · ' + member.open_task_count + ' việc mở', member.id)));
  assignee.value = byId.has(Number(selected)) ? selected : '';
}

async function performWrite(work, message) {
  if (writePending) return;
  writePending = true;
  try {
    await work();
    await refreshBoard();
    showFeedback(message);
  } catch (error) {
    showFeedback(error.message, true);
  } finally {
    writePending = false;
  }
}

filterForm.addEventListener('submit', event => {
  event.preventDefault();
  feedback.hidden = true;
  refreshBoard().catch(error => showFeedback(error.message, true));
});
createForm.addEventListener('submit', event => {
  event.preventDefault();
  const { title, dueDate, assigneeId } = createForm.elements;
  const payload = { title: title.value, due_date: dueDate.value || null, assignee_id: Number(assigneeId.value) || null };
  performWrite(async () => {
    await api('/tasks', 'POST', payload);
    createForm.reset();
  }, 'Đã thêm việc.');
});
cancelForm.addEventListener('submit', event => {
  event.preventDefault();
  askToCancel(cancelForm.elements.taskId.value.trim());
});
cancelDialog.addEventListener('close', () => {
  if (cancelDialog.returnValue !== 'confirm') return;
  const id = cancelTarget;
  performWrite(() => api('/tasks/' + encodeURIComponent(id) + '/cancel', 'POST'), 'Đã hủy việc #' + id + '.');
});

refreshBoard().catch(error => showFeedback(error.message, true));
