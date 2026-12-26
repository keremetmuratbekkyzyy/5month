import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { createTodo } from "../api";
import TodoForm from "../components/TodoForm";

function CreateTodo() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createTodo,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });
      navigate("/todos");
    },
  });

  return (
    <section>
      <Link to="/todos" className="back">← Назад</Link>
      <h2>Новая задача</h2>
      <TodoForm
        onSubmit={(todo) => mutation.mutate(todo)}
        isPending={mutation.isPending}
        buttonText="Создать"
      />
      {mutation.isError && <p className="error" role="alert">Не удалось создать задачу.</p>}
    </section>
  );
}

export default CreateTodo;
