export const addtask = (task) => {
  return { type: "addtask", payload: task,};
}

export const modifytask = (task) => {
  return { type: "modifytask", payload: task,};
}

export const deletetask = (id) => {
  return { type: "deletetask", payload: id,};
}