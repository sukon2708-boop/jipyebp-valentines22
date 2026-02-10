const questions = [
  {
    q: "ถ้าพาไปเที่ยวได้1ที่อยากพาแฟนไปไหน",
    c: ["ทะเล", "ภูเขา", "เดินป่า"],
    correct: 2,

  },
  {
    q: "เวลาไหนที่แฟนคิดถึงกันมากที่สุด",
    c: ["เหนื่อย", "ก่อนนอน", "ทุกเวลา"],
    correct: 2,

  },
  {
    q: "ถ้าวันนี้แฟนเหนื่อย อยากได้อะไรมากที่สุด",
    c: ["กำลังใจ", "กอด", "อยู่ข้างๆ"],
    correct: 1,

  },
  {
    q: "อะไรที่ทำให้ยิ้มง่ายที่สุด",
    c: ["ได้เจอหน้า", "ข้อความ", "เสียงหัวเราะ"],
    correct: 0,

  },
  {
    q: "วาเลนไทน์นี้อยากบอกอะไรกับแฟน",
    c: ["ขอบคุณนะที่อยู่ด้วยกัน", "คิดถึงแฟนนะ", "รักอ้วนที่สุดเลยย"],
    correct: 2,

  }
];

let index = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const choicesBox = document.getElementById("choices");
const answerHint = document.getElementById("answerHint");
const gameCard = document.getElementById("gameCard");

function renderQuestion() {
  const q = questions[index];
  questionText.textContent = `${index + 1}. ${q.q}`;
  answerHint.textContent = "";
  choicesBox.innerHTML = "";

  q.c.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = choice;
    btn.onclick = () => selectAnswer(i);
    choicesBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[index];

  if (selected === q.correct) {
    score++;
    answerHint.textContent = " ตอบได้ตรงใจ";
  } else {
    answerHint.textContent = " ไม่เป็นไรนะ";
  }

  answerHint.textContent += " — " + q.explain;

  index++;

  setTimeout(() => {
    if (index < questions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1200);
}

function showResult() {
  gameCard.innerHTML = `
    <h2>เล่นจบแล้ว </h2>
    <p class="subtle">คุณได้</p>
    <h6>${score} / ${questions.length} คะแนน</h6>
    <p class="subtle">${resultMessage()}</p>
  `;
}

function resultMessage() {
  if (score === 5) return "เข้ากันได้ดีมาก เหมือนเกิดมาเพื่อกันเลย ";
  if (score >= 3) return "หวานกำลังดี น่ารักมาก ";
  return "ความรักไม่ได้วัดที่คะแนน แต่หัวใจ ";
}

renderQuestion();
