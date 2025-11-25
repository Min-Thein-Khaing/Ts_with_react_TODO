import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TaskItemProps, TaskProps } from "../types/ComponentsType";

type TaskStore = {
  tasks: TaskItemProps;
  addTask: (task: string) => void;
  removeTask: (id: number) => void;
  toggleTask: (id: number) => void;
};

const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [
        { id: 1, title: "Sample Task", completed: false },
        { id: 2, title: "Another Task", completed: true },
        { id: 3, title: "Third Task", completed: false },
      ],

      addTask: (task: string) => {
        const newTask: TaskProps = {
          id: Date.now(),
          title: task,
          completed: false,
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      removeTask: (id: number) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      toggleTask: (id: number) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        })),
    }),
    {
      name: "task-storage",
      // ✅ explicitly typed
    }
  )
);

export default useTaskStore;
