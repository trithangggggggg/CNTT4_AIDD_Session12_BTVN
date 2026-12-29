// Rows written before cancellation have no cancelled field.
function isOpenTask(task) {
  return !task.done && task.cancelled !== true;
}

module.exports = { isOpenTask };
