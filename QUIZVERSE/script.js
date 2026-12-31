
// =====================================
// QUIZVERSE - QUIZ APPLICATION
// =====================================

// QUIZ DATABASE
const quizData = {
  general: {
    title: "General Knowledge",
    questions: [
      {
        question: "Apa ibu kota negara Jepang?",
        options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
        answer: 1,
        explanation: "Tokyo adalah ibu kota Jepang."
      },
      {
        question: "Siapa presiden pertama Republik Indonesia?",
        options: ["Soeharto", "B.J. Habibie", "Soekarno", "Mohammad Hatta"],
        answer: 2,
        explanation: "Soekarno adalah presiden pertama Indonesia."
      },
      {
        question: "Benua terbesar di dunia adalah?",
        options: ["Afrika", "Eropa", "Asia", "Australia"],
        answer: 2,
        explanation: "Asia merupakan benua terbesar berdasarkan luas wilayah."
      },
      {
        question: "Apa mata uang negara Jepang?",
        options: ["Won", "Yen", "Dollar", "Ringgit"],
        answer: 1,
        explanation: "Mata uang resmi Jepang adalah Yen."
      },
      {
        question: "Indonesia merdeka pada tanggal?",
        options: ["1 Juni 1945", "17 Agustus 1945", "10 November 1945", "20 Mei 1908"],
        answer: 1,
        explanation: "Indonesia memproklamasikan kemerdekaan pada 17 Agustus 1945."
      }
    ]
  },

  math: {
    title: "Math Challenge",
    questions: [
      {
        question: "Berapakah hasil dari 25 × 4?",
        options: ["50", "75", "100", "125"],
        answer: 2,
        explanation: "25 dikalikan 4 sama dengan 100."
      },
      {
        question: "Berapakah hasil dari 144 ÷ 12?",
        options: ["10", "11", "12", "14"],
        answer: 2,
        explanation: "144 dibagi 12 sama dengan 12."
      },
      {
        question: "Jika x + 8 = 20, berapakah nilai x?",
        options: ["10", "12", "14", "16"],
        answer: 1,
        explanation: "x = 20 - 8 = 12."
      },
      {
        question: "Berapakah 15% dari 200?",
        options: ["15", "20", "25", "30"],
        answer: 3,
        explanation: "15/100 × 200 = 30."
      },
      {
        question: "Berapakah luas persegi dengan sisi 8 cm?",
        options: ["16 cm²", "32 cm²", "64 cm²", "80 cm²"],
        answer: 2,
        explanation: "Luas persegi = sisi × sisi = 8 × 8 = 64 cm²."
      }
    ]
  },

  logic: {
    title: "Logic & Brain Test",
    questions: [
      {
        question: "Lanjutkan pola angka berikut: 2, 4, 8, 16, ...",
        options: ["20", "24", "30", "32"],
        answer: 3,
        explanation: "Setiap angka dikalikan 2. Jadi jawabannya 32."
      },
      {
        question: "Jika semua bunga adalah tumbuhan, maka bunga mawar adalah ...",
        options: ["Hewan", "Tumbuhan", "Benda mati", "Mineral"],
        answer: 1,
        explanation: "Mawar termasuk bunga, sehingga termasuk tumbuhan."
      },
      {
        question: "Mana yang berbeda dari kelompok berikut?",
        options: ["Apel", "Mangga", "Wortel", "Jeruk"],
        answer: 2,
        explanation: "Wortel adalah sayuran, sedangkan lainnya merupakan buah."
      },
      {
        question: "Lanjutkan pola: A, C, E, G, ...",
        options: ["H", "I", "J", "K"],
        answer: 1,
        explanation: "Pola melompati satu huruf. Setelah G adalah I."
      },
      {
        question: "Jika hari ini Senin, 10 hari kemudian adalah hari ...",
        options: ["Rabu", "Kamis", "Jumat", "Sabtu"],
        answer: 1,
        explanation: "10 hari setelah Senin adalah Kamis."
      }
    ]
  },

  science: {
    title: "Science Quiz",
    questions: [
      {
        question: "Organ tubuh manusia yang berfungsi memompa darah adalah?",
        options: ["Paru-paru", "Hati", "Jantung", "Ginjal"],
        answer: 2,
        explanation: "Jantung memompa darah ke seluruh tubuh."
      },
      {
        question: "Planet yang dikenal sebagai Planet Merah adalah?",
        options: ["Venus", "Mars", "Jupiter", "Saturnus"],
        answer: 1,
        explanation: "Mars disebut Planet Merah karena tampak kemerahan."
      },
      {
        question: "Rumus kimia air adalah?",
        options: ["CO2", "O2", "H2O", "NaCl"],
        answer: 2,
        explanation: "Air tersusun atas dua atom hidrogen dan satu atom oksigen."
      },
      {
        question: "Proses tumbuhan membuat makanan disebut?",
        options: ["Respirasi", "Fotosintesis", "Evaporasi", "Transpirasi"],
        answer: 1,
        explanation: "Fotosintesis menggunakan cahaya untuk membantu tumbuhan membuat makanan."
      },
      {
        question: "Satuan internasional untuk gaya adalah?",
        options: ["Joule", "Watt", "Newton", "Pascal"],
        answer: 2,
        explanation: "Satuan gaya dalam SI adalah Newton."
      }
    ]
  },

  personality: {
    title: "Personality Quiz",
    personality: true,
    questions: [
      {
        question: "Saat memiliki waktu luang, kamu lebih suka ...",
        options: [
          "Membaca buku",
          "Bertemu teman",
          "Mencoba hal baru",
          "Menikmati waktu sendiri"
        ],
        explanation: "Setiap pilihan menunjukkan cara berbeda dalam menikmati waktu luang."
      },
      {
        question: "Ketika menghadapi masalah, kamu biasanya ...",
        options: [
          "Menganalisis dengan tenang",
          "Berdiskusi dengan orang lain",
          "Mencari solusi kreatif",
          "Mengambil waktu untuk berpikir"
        ],
        explanation: "Setiap orang memiliki cara tersendiri dalam menghadapi masalah."
      },
      {
        question: "Tempat yang paling ingin kamu kunjungi adalah ...",
        options: [
          "Perpustakaan yang tenang",
          "Kota yang ramai",
          "Alam yang indah",
          "Tempat penuh sejarah"
        ],
        explanation: "Pilihanmu menggambarkan suasana yang menarik bagimu."
      },
      {
        question: "Jika mendapat tugas kelompok, kamu cenderung ...",
        options: [
          "Menyusun rencana",
          "Mengajak semua anggota berdiskusi",
          "Memberikan ide kreatif",
          "Mengerjakan bagian dengan teliti"
        ],
        explanation: "Setiap peran memiliki kontribusi penting dalam kerja kelompok."
      },
      {
        question: "Apa yang paling memotivasimu?",
        options: [
          "Mendapatkan pengetahuan baru",
          "Mencapai tujuan bersama",
          "Menciptakan sesuatu",
          "Membuat perubahan positif"
        ],
        explanation: "Motivasi setiap orang bisa berbeda dan semuanya berharga."
      }
    ]
  }
};

// =====================================
// APPLICATION STATE
// =====================================

let currentCategory = "";
let currentQuestion = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let timeLeft = 20;
let timerInterval = null;
let answered = false;
let selectedAnswers = [];

// =====================================
// ELEMENTS
// =====================================

const categoryCards = document.querySelectorAll(".category-card");

const quizArea = document.getElementById("quizArea");
const resultArea = document.getElementById("resultArea");
const categoriesSection = document.getElementById("categories");

const quizCategoryTitle = document.getElementById("quizCategoryTitle");
const questionNumber = document.getElementById("questionNumber");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");
const answerList = document.getElementById("answerList");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const timerDisplay = document.getElementById("timer");

// =====================================
// START QUIZ
// =====================================

categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    startQuiz(card.dataset.category);
  });
});

function startQuiz(category) {
  currentCategory = category;
  currentQuestion = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  selectedAnswers = [];

  categoriesSection.classList.add("hidden");
  quizArea.classList.remove("hidden");
  resultArea.classList.add("hidden");

  quizCategoryTitle.textContent = quizData[category].title;

  showQuestion();

  quizArea.scrollIntoView({ behavior: "smooth" });
}

// =====================================
// SHOW QUESTION
// =====================================

function showQuestion() {
  clearInterval(timerInterval);

  answered = false;

  const quiz = quizData[currentCategory];
  const question = quiz.questions[currentQuestion];

  const total = quiz.questions.length;
  const progress = ((currentQuestion + 1) / total) * 100;

  questionNumber.textContent =
    `Question ${currentQuestion + 1} of ${total}`;

  progressPercent.textContent = `${Math.round(progress)}%`;
  progressFill.style.width = `${progress}%`;

  questionCategory.textContent = quiz.title.toUpperCase();
  questionText.textContent = question.question;

  answerList.innerHTML = "";
  feedback.classList.add("hidden");
  nextButton.disabled = true;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "answer-option";

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = option;

    button.appendChild(letter);
    button.appendChild(text);

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    answerList.appendChild(button);
  });

  timeLeft = 20;
  timerDisplay.textContent = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 5) {
      timerDisplay.style.color = "#e46c80";
    } else {
      timerDisplay.style.color = "";
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answered) {
        handleTimeout();
      }
    }
  }, 1000);
}

// =====================================
// SELECT ANSWER
// =====================================

function selectAnswer(index) {
  if (answered) return;

  answered = true;
  clearInterval(timerInterval);

  const quiz = quizData[currentCategory];
  const question = quiz.questions[currentQuestion];

  const buttons = answerList.querySelectorAll(".answer-option");
  const isPersonality = quiz.personality === true;

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (isPersonality) {
    score += 20;
    correctCount++;

    buttons[index].classList.add("correct");

    feedback.textContent =
      "💜 Pilihanmu sudah tercatat! " + question.explanation;

    selectedAnswers.push(index);
  } else if (index === question.answer) {
    score += 20;
    correctCount++;

    buttons[index].classList.add("correct");

    feedback.textContent =
      "🎉 Correct! " + question.explanation;

    selectedAnswers.push(index);
  } else {
    wrongCount++;

    buttons[index].classList.add("wrong");
    buttons[question.answer].classList.add("correct");

    feedback.textContent =
      "💡 Not quite! " + question.explanation;

    selectedAnswers.push(index);
  }

  feedback.classList.remove("hidden");
  nextButton.disabled = false;
}

// =====================================
// TIMEOUT
// =====================================

function handleTimeout() {
  if (answered) return;

  answered = true;
  wrongCount++;

  const question = quizData[currentCategory].questions[currentQuestion];

  const buttons = answerList.querySelectorAll(".answer-option");

  buttons.forEach(button => {
    button.disabled = true;
  });

  if (!quizData[currentCategory].personality) {
    buttons[question.answer].classList.add("correct");
  }

  feedback.textContent =
    "⏰ Time's up! " + (question.explanation || "Your answer has been recorded.");

  feedback.classList.remove("hidden");

  selectedAnswers.push(null);
  nextButton.disabled = false;
}

// =====================================
// NEXT QUESTION
// =====================================

nextButton.addEventListener("click", () => {
  const total = quizData[currentCategory].questions.length;

  currentQuestion++;

  if (currentQuestion < total) {
    showQuestion();
  } else {
    showResult();
  }
});

// =====================================
// SHOW RESULT
// =====================================

function showResult() {
  clearInterval(timerInterval);

  quizArea.classList.add("hidden");
  resultArea.classList.remove("hidden");

  const total = quizData[currentCategory].questions.length;
  const percentage = Math.round((score / (total * 20)) * 100);

  document.getElementById("finalScore").textContent = percentage;
  document.getElementById("correctAnswers").textContent = correctCount;
  document.getElementById("wrongAnswers").textContent = wrongCount;
  document.getElementById("totalQuestions").textContent = total;

  const resultTitle = document.getElementById("resultTitle");
  const resultDescription = document.getElementById("resultDescription");
  const resultIcon = document.getElementById("resultIcon");

  if (quizData[currentCategory].personality) {
    resultIcon.textContent = "💜";
    resultTitle.textContent = "Thanks for Sharing!";
    resultDescription.textContent =
      "Your choices have been recorded. Everyone has a unique personality!";
  } else if (percentage === 100) {
    resultIcon.textContent = "🏆";
    resultTitle.textContent = "Perfect Score!";
    resultDescription.textContent =
      "Incredible! You answered every question correctly!";
  } else if (percentage >= 80) {
    resultIcon.textContent = "🌟";
    resultTitle.textContent = "Amazing Work!";
    resultDescription.textContent =
      "Excellent! You have a great understanding of this topic.";
  } else if (percentage >= 60) {
    resultIcon.textContent = "👏";
    resultTitle.textContent = "Good Job!";
    resultDescription.textContent =
      "Nice work! Keep learning and improving your knowledge.";
  } else {
    resultIcon.textContent = "💪";
    resultTitle.textContent = "Keep Practicing!";
    resultDescription.textContent =
      "Every question is a learning opportunity. Try again!";
  }

  resultArea.scrollIntoView({ behavior: "smooth" });
}

// =====================================
// PLAY AGAIN
// =====================================

document.getElementById("playAgain").addEventListener("click", () => {
  startQuiz(currentCategory);
});

// =====================================
// OTHER CATEGORIES
// =====================================

function backToCategories() {
  clearInterval(timerInterval);

  quizArea.classList.add("hidden");
  resultArea.classList.add("hidden");
  categoriesSection.classList.remove("hidden");

  categoriesSection.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("chooseAnother").addEventListener(
  "click",
  backToCategories
);

document.getElementById("backButton").addEventListener(
  "click",
  backToCategories
);

// =====================================
// FOOTER YEAR
// =====================================

document.getElementById("year").textContent =
  new Date().getFullYear();
