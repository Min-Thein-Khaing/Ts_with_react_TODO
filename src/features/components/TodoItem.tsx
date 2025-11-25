import { Trash2 } from "lucide-react"
import Button from "../../components/Button"
import type { TaskProps } from "../../types/ComponentsType"
import type { FC } from "react"
import useTaskStore from "../../store/useTaskStore"

type TodoItemProps = {
  task : TaskProps,
}

const TodoItem : FC<TodoItemProps>  = ({task:{id, title, completed}}) => {
    const {removeTask, toggleTask} = useTaskStore()
    const handleDeleteTask = ()=> {
        removeTask(id)
    }
    const handleToggleTask = ()=> {
        toggleTask(id)
    }
  return (
    <div className="border flex justify-between items-center w-[500px] p-3 mb-3">
      <div className="flex gap-5 items-center justify-center   ">
        <input onClick={handleToggleTask}  type="checkbox" checked={completed} />
        <p className={`${completed ? "line-through" : ""} text-sm "`}>{title}</p>
      </div>
      <Button onClick={handleDeleteTask} variant="outline" className="">
        <Trash2 size={10} />
      </Button>
    </div>
  )
}

export default TodoItem