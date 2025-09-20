async function getNamedaysForDate(date) {
  const key = date.toISOString().slice(5, 10); // "MM-DD"

  const response = await fetch(chrome.runtime.getURL("namedays.json"));
  const data = await response.json();

  return data[key] || null;
}

document.getElementById("checkBtn").addEventListener("click", async () => {
  const dateInput = document.getElementById("datePicker").value;
  if (!dateInput) {
    document.getElementById("result").innerText = "Please select a date.";
    return;
  }

  const date = new Date(dateInput);
  const names = await getNamedaysForDate(date);

  document.getElementById("result").innerText =
    names ? `Name day(s): ${names.join(", ")}` : "No name day found.";
});

document.getElementById("todayBtn").addEventListener("click", async () => {
  const today = new Date();
  const names = await getNamedaysForDate(today);

  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  document.getElementById("datePicker").value = `${yyyy}-${mm}-${dd}`;

  document.getElementById("result").innerText =
    names ? `Name day(s): ${names.join(", ")}` : "No name day found.";
});
