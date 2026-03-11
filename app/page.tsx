import AddTask from "@/components/AddTask";
import { Contrail_One } from "next/font/google";
import { getAllTodos } from "@/api";
import TodoList from "@/components/TodoList";

const banger = Contrail_One({
  variable: "--font-bangers",
  subsets: ["latin"],
  weight: "400",
});

export default async function Home() {
  const tasks = await getAllTodos();
  return (
    <div className={`min-h-screen w-full ${banger.className}`}>
      <div className="w-full bg-black h-[45dvh] flex flex-col items-center justify-center gap-5">
        <h1 className={`uppercase text-5xl text-white text-shadow-[2.8px_2.8px_0_var(--color-base-300)]`}>todos</h1>
        <AddTask />
      </div>
      <TodoList task={tasks} />
    </div>
  );
}
