function toggleMenu() {
  const nav = document.getElementById("mainNav");
  if (nav) nav.classList.toggle("show");
}

const quizForm = document.getElementById("quizForm");
if (quizForm) {
  quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const answers = {
      q1: "c",
      q2: "b",
      q3: "c",
      q4: "a",
      q5: "c"
    };

    let score = 0;
    let unanswered = [];

    Object.keys(answers).forEach((question) => {
      const selected = quizForm.querySelector(`input[name="${question}"]:checked`);
      if (!selected) unanswered.push(question);
      else if (selected.value === answers[question]) score++;
    });

    const result = document.getElementById("quizResult");

    if (unanswered.length > 0) {
      result.innerHTML = `<div class="notice">Masih ada ${unanswered.length} soal yang belum dijawab. Lengkapi semua jawaban terlebih dahulu.</div>`;
      result.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const value = score * 20;
    let message = "Ayo pelajari kembali materi dan coba lagi.";
    if (value >= 80) message = "Hebat! Pemahamanmu sudah sangat baik.";
    else if (value >= 60) message = "Bagus! Terus tingkatkan pemahamanmu.";

    result.innerHTML = `
      <div class="result-box">
        <h3>Nilaimu: ${value}/100</h3>
        <p>Jawaban benar: ${score} dari 5 soal.</p>
        <p>${message}</p>
        <p><small>Kunci jawaban dan pembahasan tersedia di bagian bawah latihan.</small></p>
      </div>`;
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}