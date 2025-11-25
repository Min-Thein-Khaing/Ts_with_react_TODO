import useTaskStore from "../../store/useTaskStore";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { tasks } = useTaskStore();

  return (
    <div>
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TodoList;

