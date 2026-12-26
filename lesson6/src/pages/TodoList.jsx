import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { changeCompleted, deleteTodo, getTodos } from "../api";

function TodoList() {
  const queryClient = useQueryClient();

  const { data: todos = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
    retry: false,
  });

  const patchMutation = useMutation({
    mutationFn: ({ id, completed }) => changeCompleted(id, completed),

    // Сразу меняем чекбокс, не дожидаясь ответа сервера.
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });

      const previousTodos = queryClient.getQueryData(["todos"]);

      queryClient.setQueryData(["todos"], (oldTodos) =>
        oldTodos?.map((todo) =>
          todo.id === id ? { ...todo, completed } : todo
        )
      );

      return { previousTodos };
    },

    // Если запрос не удался, возвращаем старый список.
    onError: (error, variables, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(["todos"], context.previousTodos);
      }
    },

    onSettled: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["todos"] }),
  });

  const isPending = patchMutation.isPending || deleteMutation.isPending;

  if (isLoading) return <p>Загрузка задач...</p>;
  if (isError && todos.length === 0) return (
    <div>
      <p className="error">Не удалось загрузить задачи. Проверьте JSON Server.</p>
      <button onClick={() => refetch()}>Повторить</button>
    </div>
  );

  return (
    <section>
      <div className="list-heading">
        <h2>Список задач</h2>
        <span>{todos.filter((todo) => todo.completed).length} из {todos.length} выполнено</span>
      </div>
      {isError && <p className="error">Не удалось обновить список задач.</p>}
      {patchMutation.isError && <p className="error" role="alert">Не удалось изменить статус. Изменение отменено.</p>}
      {deleteMutation.isError && <p className="error" role="alert">Не удалось удалить задачу.</p>}
      {patchMutation.isPending && <p role="status">Обновление статуса...</p>}
      {deleteMutation.isPending && <p role="status">Удаление задачи...</p>}

      {todos.length === 0 && <p className="empty">Пока нет задач. Создайте первую задачу!</p>}

      <div className="todo-list">
        {todos.map((todo) => (
          <article className={todo.completed ? "todo done" : "todo"} key={todo.id}>
            <div className="todo-text">
              <h3>{todo.title}</h3>
              <p>{todo.description}</p>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  disabled={isPending}
                  onChange={(e) => {
                    deleteMutation.reset();
                    patchMutation.mutate({
                      id: todo.id,
                      completed: e.target.checked,
                    });
                  }}
                />
                Выполнено
              </label>
            </div>

            <div className="actions">
              {isPending ? (
                <button className="edit" disabled>Редактировать</button>
              ) : (
                <Link to={`/todos/${todo.id}/edit`} className="edit">
                  Редактировать
                </Link>
              )}
              <button
                className="delete"
                disabled={isPending}
                onClick={() => {
                  if (window.confirm("Удалить задачу?")) {
                    patchMutation.reset();
                    deleteMutation.mutate(todo.id);
                  }
                }}
              >
                Удалить
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TodoList;
