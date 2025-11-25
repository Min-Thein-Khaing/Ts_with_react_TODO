import { useState, type ChangeEvent, type FC } from "react";
import Button from "../../components/Button";
import useTaskStore from "../../store/useTaskStore";

const TodoInputForm: FC = () => {
  const { tasks, addTask } = useTaskStore();
  const [text, setText] = useState<string>("");
  const handleInputTask = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  const handleAddTask = () => {
    if (text.trim() === "") return;
    addTask(text);
    setText("");
  };
  const handleKeyPress = (e :KeyboardEvent<HTMLInputElement>) => {
    if(e.key === "Enter"){
        handleAddTask()
    }
  }
  return (
    <div className="border-2  w-[500px] p-5 mb-5">
      <div className="flex gap-5">
        <input
          value={text}
          onChange={handleInputTask}
          onKeyUp={handleKeyPress}
          type="text"
          placeholder="Enter task title"
          className="border p-2 w-full  focus:outline-none"
        />
        <Button
          onClick={handleAddTask}
          variant="primary"
          className="text-nowrap"
        >
          Add Task
        </Button>
      </div>
    </div>
  );
};

export default TodoInputForm;
