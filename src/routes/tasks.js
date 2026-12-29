// Các route của việc: xem, thêm, hoàn thành và hủy việc.
const { sendJson, sendError, readJsonBody } = require('../utils/http');
const { parseId, cleanTitle } = require('../utils/input');
const { isValidDate } = require('../utils/date');
const { parseTaskFilter, filterTasks } = require('../utils/task-filter');
const { readTasks, writeTasks, readMembers, findTask } = require('../store');

function handleListTasks(req, res, params, query) {
  const { filter, error } = parseTaskFilter(query);
  if (error) return sendError(res, 400, 'INVALID_QUERY', error);
  sendJson(res, 200, filterTasks(readTasks(), filter));
}

function handleGetTask(req, res, params) {
  const id = parseId(params[0]);
  if (id === null) return sendError(res, 400, 'INVALID_ID', 'Số của việc phải là số nguyên dương.');
  const task = findTask(readTasks(), id);
  if (!task) return sendError(res, 404, 'TASK_NOT_FOUND', `Không có việc #${id}.`);
  sendJson(res, 200, task);
}

async function handleCreateTask(req, res) {
  const body = await readJsonBody(req);
  if (body === null) return sendError(res, 400, 'INVALID_JSON', 'Thân yêu cầu phải là một object JSON.');
  const title = cleanTitle(body.title);
  if (title === null) return sendError(res, 400, 'INVALID_TITLE', 'Tên việc không được rỗng.');
  const dueDate = body.due_date ?? null;
  if (dueDate !== null && !isValidDate(dueDate)) {
    return sendError(res, 400, 'INVALID_DATE', 'Hạn phải là ngày có thật, dạng YYYY-MM-DD.');
  }
  const assigneeId = body.assignee_id ?? null;
  if (assigneeId !== null && !readMembers().some(m => m.id === assigneeId)) {
    return sendError(res, 400, 'INVALID_ASSIGNEE', `Không có thành viên #${assigneeId}.`);
  }
  const tasks = readTasks();
  const id = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const task = { id, title, assignee_id: assigneeId, due_date: dueDate, done: false };
  tasks.push(task);
  writeTasks(tasks);
  sendJson(res, 201, task);
}

function handleCompleteTask(req, res, params) {
  const id = parseId(params[0]);
  if (id === null) return sendError(res, 400, 'INVALID_ID', 'Số của việc phải là số nguyên dương.');
  const tasks = readTasks();
  const task = findTask(tasks, id);
  if (!task) return sendError(res, 404, 'TASK_NOT_FOUND', `Không có việc #${id}.`);
  if (task.cancelled === true) {
    return sendError(res, 409, 'TASK_STATE_CONFLICT', 'Việc đã được hủy.');
  }
  task.done = true;
  writeTasks(tasks);
  sendJson(res, 200, task);
}

function handleCancelTask(req, res, params) {
  const id = parseId(params[0]);
  if (id === null) return sendError(res, 400, 'INVALID_ID', 'Số của việc phải là số nguyên dương.');
  const tasks = readTasks();
  const task = findTask(tasks, id);
  if (!task) return sendError(res, 404, 'TASK_NOT_FOUND', `Không có việc #${id}.`);
  if (task.done) {
    return sendError(res, 409, 'TASK_STATE_CONFLICT', 'Việc đã hoàn thành nên không thể hủy.');
  }
  if (task.cancelled === true) {
    return sendError(res, 409, 'TASK_STATE_CONFLICT', 'Việc đã được hủy.');
  }
  task.cancelled = true;
  writeTasks(tasks);
  sendJson(res, 200, task);
}

module.exports = { handleListTasks, handleGetTask, handleCreateTask, handleCompleteTask, handleCancelTask };
