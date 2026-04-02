import Badge from "../components/badge"
import Text from "../components/text"
import useTasks from "../hooks/use-tasks";

export default function TasksSummary(){
  const { tasksCount, concludedTasksCount, isLoadingTask } = useTasks();

  return <>
    <div className="flex items-center gap-2">
      <Text variant="body-sm-bold" className="text-gray-300">Tarefas Criadas</Text>
      <Badge variant="secondary" loading={isLoadingTask}>{tasksCount}</Badge>
    </div>
    <div className="flex items-center gap-2">
      <Text variant="body-sm-bold" className="text-gray-300">Concluídas</Text>
      <Badge variant="secondary" loading={isLoadingTask}>{concludedTasksCount} de {tasksCount}</Badge>
    </div>
  </>
}