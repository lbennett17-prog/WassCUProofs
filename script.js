async function loadTasks() {
  const listId = new URLSearchParams(window.location.search).get("list");
  if (!listId) {
    document.getElementById("task-container").innerText = "No list ID provided.";
    return;
  }
  const res = await fetch(`/api/get-signage-tasks?listId=${listId}`);
  const data = await res.json();
  const container = document.getElementById("task-container");

  if (!data.tasks || data.tasks.length === 0) {
    container.innerText = "No tasks found.";
    return;
  }

  container.innerHTML = "";
  data.tasks.forEach(t => {
    const div = document.createElement("div");
    div.className = "task";
    div.innerText = t.name;
    container.appendChild(div);
  });
}
loadTasks();
