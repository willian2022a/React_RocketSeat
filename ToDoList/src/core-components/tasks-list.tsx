import Button from "../components/button";
import PlusIcon from "../assets/icons/Plus-Regular.svg?react"
import TaskItem from "./task-item";
import useTasks from "../hooks/use-tasks";
import useTask from "../hooks/use-task";
import { TaskState, type Task } from "../models/task";

export default function TaskList(){
  const { tasks, isLoadingTask } = useTasks();
  const { prepareTask } = useTask();

  console.log(tasks)

  function handleNewTask(){
    prepareTask()
  }

  return <>
    <section>
      <Button
        icon={PlusIcon}
        className="w-full"
        onClick={handleNewTask}
        disabled={tasks.some((task) => { return task.state === TaskState.Creating }) || isLoadingTask}
        >
        Nova Tarefa
      </Button>
    </section>
    <section className="space-y-2">
      { !isLoadingTask &&
        tasks.map((task) => <TaskItem key={task.id} task={task}/>)
      }
      { isLoadingTask && <>
        <TaskItem task={{} as Task} loading />
        <TaskItem task={{} as Task} loading />
        <TaskItem task={{} as Task} loading />
      </>}
    </section>
  </>
}