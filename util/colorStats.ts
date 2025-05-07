// Helper function to determine badge color based on status
const getStatusColor = (status: string) => {
  status = status.toLowerCase();
  if (status === "open" || status === "active") return "green";
  if (status === "in progress") return "blue";
  if (status === "pending") return "amber";
  if (status === "closed" || status === "resolved") return "gray";
  if (status === "urgent") return "crimson";
  return "gray";
};

export default getStatusColor;
