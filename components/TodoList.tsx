import { ITask } from "@/type/type";
import Buttons from "./Buttons";

interface TodoListProps {
  task: ITask[];
}

const TodoList: React.FC<TodoListProps> = ({ task }) => {
  return (
    <div className="w-full  bg-white flex justify-center py-5">
      <ul className="flex flex-col gap-5">
        {task.map((item) => {
          return (
            <li className="w-[320px] bg-black py-1.5 px-2.5  [box-shadow:4.5px_5.5px_0_var(--color-base-300)] flex items-center justify-between" key={item.id}>
              <p className="text-white text-2xl text-shadow-[2px_2px_0_var(--color-base-300)]">{item.task}</p>
              <Buttons task={item} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TodoList;
