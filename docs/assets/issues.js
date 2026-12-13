const filter = document.querySelector(".issue-filter");
if (filter) {
  const input = filter.querySelector("input");
  const issues = Array.from(document.querySelectorAll(".archive-ledger-row"), row => ({
    row,
    text: `${row.querySelector(".archive-date").textContent} ${row.querySelector(".archive-theme-labels").textContent}`.toLowerCase()
  }));
  const update = () => {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const { row, text } of issues) {
      row.hidden = !terms.every(term => text.includes(term));
      if (!row.hidden) count++;
    }
    filter.querySelector("output").textContent = count ? `${count} of ${issues.length}` : "No matches. Try another theme or date.";
  };
  input.addEventListener("input", update);
  window.addEventListener("pageshow", update);
  filter.hidden = false;
  update();

  const reader = document.querySelector(".issue-reader");
  if (reader && issues.length) {
    const [older, newer] = reader.querySelectorAll("button");
    let position = 0;
    function turn(next) {
      position = next;
      const { row } = issues[position];
      const date = row.querySelector(".archive-date").textContent;
      reader.querySelector("strong").textContent = new Date(`${date}T00:00Z`).toLocaleDateString("en-AU", {
        day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
      });
      reader.querySelector("p").textContent = row.querySelector(".archive-theme-labels").textContent;
      const link = reader.querySelector("a");
      link.href = row.querySelector(".archive-open").href;
      link.textContent = `Read ${row.querySelector(".archive-count").textContent} ↗`;
      older.disabled = position === issues.length - 1;
      newer.disabled = position === 0;
    }
    older.onclick = () => turn(position + 1);
    newer.onclick = () => turn(position - 1);
    turn(0);
    reader.hidden = false;
  }
}
