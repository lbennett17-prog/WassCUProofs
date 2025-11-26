export default async function handler(req, res) {
  const { listId } = req.query;
  if (!listId) {
    return res.status(400).json({ error: "Missing listId" });
  }

  try {
    const clickRes = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task?include_subtasks=true`, {
      headers: { Authorization: process.env.CLICKUP_API_TOKEN }
    });
    const json = await clickRes.json();

    return res.status(200).json({ tasks: json.tasks || [] });
  } catch (err) {
    return res.status(500).json({ error: "Server error", details: err.toString() });
  }
}
