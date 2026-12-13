const pad = number => String(number).padStart(2, "0");

// Today's date in the user's own time zone, as YYYY-MM-DD.
export function today() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function formatDate(value, format = "DD/MM/YYYY") {
  if (!value) return "";
  const [year, month, day] = value.slice(0, 10).split("-");
  return format.replace("YYYY", year).replace("MM", month).replace("DD", day);
}
