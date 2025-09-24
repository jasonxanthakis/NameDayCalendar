async function getNamedaysForDate(date) {
  const key = date.toISOString().slice(5, 10); // "MM-DD"

  const response = await fetch(chrome.runtime.getURL("namedays.json"));
  const data = await response.json();

  return data[key] || null;
}

function loadNames(names) {
  const greekAlphabet = [
    "Α","Β","Γ","Δ","Ε","Ζ","Η","Θ",
    "Ι","Κ","Λ","Μ","Ν","Ξ","Ο","Π",
    "Ρ","Σ","Τ","Υ","Φ","Χ","Ψ","Ω"
  ];

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = ""; // clear previous content

  if (names && names.length > 0) {
    names.forEach((name, i) => {
      // Get first letter (uppercase)
      const firstLetter = name.trim()[0].toUpperCase();
      const index = greekAlphabet.indexOf(firstLetter) + 1; // +1 because arrays are 0-based
      
      // Build link
      const link = document.createElement("a");
      link.href = `https://www.eortologio.net/giortes/${index}`;
      link.innerText = name;
      link.target = "_blank"; // open in new tab
      
      // Add to result
      resultEl.appendChild(link);

      // Add comma separator if not last
      if (i < names.length - 1) {
        resultEl.appendChild(document.createTextNode(", "));
      }
    });
  } else {
    resultEl.innerText = "No name day found.";
  }
}

document.getElementById("checkBtn").addEventListener("click", async () => {
  const dateInput = document.getElementById("datePicker").value;
  if (!dateInput) {
    document.getElementById("result").innerText = "Please select a date.";
    return;
  }

  const date = new Date(dateInput);
  const names = await getNamedaysForDate(date);

  // document.getElementById("result").innerText =
  //   names ? `Name day(s): ${names.join(", ")}` : "No name day found.";

  loadNames(names);
});

document.getElementById("todayBtn").addEventListener("click", async () => {
  const today = new Date();
  const names = await getNamedaysForDate(today);

  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  document.getElementById("datePicker").value = `${yyyy}-${mm}-${dd}`;

  // document.getElementById("result").innerText =
  //   names ? `Name day(s): ${names.join(", ")}` : "No name day found.";

  loadNames(names);
});
