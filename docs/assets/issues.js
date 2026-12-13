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
}
