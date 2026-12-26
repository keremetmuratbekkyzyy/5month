import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTodo, updateTodo } from "../api";
import TodoForm from "../components/TodoForm";

function EditTodo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: todo, isLoading, isError } = useQuery({
    queryKey: ["todos", id],
    queryFn: () => getTodo(id),
    retry: false,
  });

  const mutation = useMutation({
    mutationFn: (updatedTodo) => updateTodo(id, updatedTodo),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["todos"] });
      navigate("/todos");
    },
  });

  if (isLoading) return <p>Загрузка задачи...</p>;
  if (isError) return (
    <div>
      <p className="error">Не удалось загрузить задачу.</p>
      <Link to="/todos">Назад к списку</Link>
    </div>
  );

  return (
    <section>
      <Link to="/todos" className="back">← Назад</Link>
      <h2>Редактирование задачи</h2>
      <TodoForm
        key={id}
        initialTodo={todo}
        onSubmit={(updatedTodo) => mutation.mutate(updatedTodo)}
        isPending={mutation.isPending}
        buttonText="Сохранить"
      />
      {mutation.isError && <p className="error" role="alert">Не удалось сохранить задачу.</p>}
    </section>
  );
}

export default EditTodo;
