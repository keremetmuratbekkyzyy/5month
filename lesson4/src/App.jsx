import { useQuery } from "@tanstack/react-query";

async function getPosts() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=12"
  );

  if (!response.ok) {
    throw new Error("Не удалось загрузить посты");
  }

  return response.json();
}

function App() {
  const { data: posts, isPending, isError, refetch } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    retry: 1,
  });

  if (isPending) {
    return <p className="message">Загрузка...</p>;
  }

  if (isError) {
    return (
      <div className="message">
        <p>Не удалось загрузить посты</p>
        <button onClick={() => refetch()}>Повторить запрос</button>
      </div>
    );
  }

  return (
    <main className="container">
      <h1>Список постов</h1>
      <p className="subtitle">Постов: {posts.length}</p>
      <div className="posts">
        {posts.map((post) => (
          <div className="card" key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default App;
