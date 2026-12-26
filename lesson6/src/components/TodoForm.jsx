import { useState } from "react";

function TodoForm({ initialTodo, onSubmit, isPending, buttonText }) {
  const [title, setTitle] = useState(initialTodo?.title || "");
  const [description, setDescription] = useState(initialTodo?.description || "");
  const [completed, setCompleted] = useState(initialTodo?.completed || false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Заполните все поля");
      return;
    }

    setError("");
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      completed,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label htmlFor="title">Название</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Введите название"
        disabled={isPending}
      />

      <label htmlFor="description">Описание</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Введите описание"
        disabled={isPending}
      />

      <label className="checkbox">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          disabled={isPending}
        />
        Выполнено
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <button disabled={isPending}>
        {isPending ? "Сохранение..." : buttonText}
      </button>
    </form>
  );
}

export default TodoForm;
