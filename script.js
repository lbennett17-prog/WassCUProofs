document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const listId = params.get("list");

  const container = document.getElementById("taskContainer");

  if (!listId) {
    container.innerHTML = "<p style='color:red'>Missing list ID in URL (?list=...)</p>";
    return;
  }

  try {
    const endpoint = `/api/get-signage-tasks?list=${encodeURIComponent(listId)}`;
    console.log("Fetching:", endpoint);

    const response = await fetch(endpoint);
    const data = await response.json();

    if (data.error) {
      container.innerHTML = `<p style="color:red">${data.error}</p>`;
      console.error(data);
      return;
    }

    if (!data.tasks || data.tasks.length === 0) {
      container.innerHTML = "<p>No signage tasks found.</p>";
      return;
    }

    container.innerHTML = "";
    data.tasks.forEach(task => {
      const div = document.createElement("div");
      div.className = "task";

      div.innerHTML = `
        <h3>${task.name}</h3>
        <p>ID: ${task.id}</p>
      `;

      container.appendChild(div);
    });

  } catch (err) {
    console.error("Error:", err);
    container.innerHTML = `<p style="color:red">Failed to load tasks.</p>`;
  }
});
