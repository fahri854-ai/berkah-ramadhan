const quotes = [
  "Barang siapa berbuat baik, maka untuk dirinya sendiri.",
  "Sedekah tidak akan mengurangi harta.",
  "Puasa adalah perisai.",
  "Allah mencintai orang yang sabar.",
  "Sebaik-baik manusia adalah yang paling bermanfaat."
];

function newQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

newQuote();

function updateProgress() {
  const puasa = document.getElementById("puasa").value;
  const percent = (puasa / 30) * 100;

  document.getElementById("progress").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    "Progress: " + puasa + " / 30 Hari";

  localStorage.setItem("puasa", puasa);
}

function saveNote() {
  const note = document.getElementById("catatan").value;
  localStorage.setItem("catatan", note);
  document.getElementById("savedNote").innerText = "Catatan tersimpan!";
}

window.onload = function() {
  const savedPuasa = localStorage.getItem("puasa");
  if (savedPuasa) {
    document.getElementById("puasa").value = savedPuasa;
    updateProgress();
  }

  const savedNote = localStorage.getItem("catatan");
  if (savedNote) {
    document.getElementById("catatan").value = savedNote;
  }
};