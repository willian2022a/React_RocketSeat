export const TASKS_KEY = "task"


export const TaskState = {
  Creating : 'creating',
  Created : 'created'
}

export type TaskState = (typeof TaskState)[keyof typeof TaskState]

export interface Task {
  id: string;
  title: string;
  concluded?:boolean;
  state: TaskState;
}