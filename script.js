const readline = require("readline");

const quiz = [
  { q: "Who is the main character of Naruto?", a: "naruto uzumaki" },
  { q: "What is the name of Tanjiro’s sister in Demon Slayer?", a: "nezuko" },
  { q: "Who is the captain of the Straw Hat Pirates?", a: "luffy" },
  { q: "What are the giant enemies in Attack on Titan called?", a: "titans" },
  { q: "What is Goku’s iconic transformation called?", a: "super saiyan" }
];

let score = 0;
let index = 0;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask() {
  if (index >= quiz.length) {
    // --- SHOW FINAL RESULT ---
    const percent = ((score / quiz.length) * 100).toFixed(2);

    const remark =
      percent == 100 ? "🔥 Perfect anime master!" :
      percent >= 80 ? "😊 Great job!" :
      percent >= 50 ? "🙂 Not bad!" :
      "😅 Watch more anime!";

    console.log("\n📊 FINAL RESULT");
    console.log(`Score: ${score}/${quiz.length}`);
    console.log(`Percentage: ${percent}%`);
    console.log(remark);

    rl.close();
    return;
  }

  const item = quiz[index];

  rl.question(`Q${index + 1}/${quiz.length}: ${item.q}\n> `, (userAnswer) => {
    const ans = (userAnswer || "").toLowerCase().trim();

    if (ans === item.a) {
      console.log("✅ Correct!\n");
      score++;
    } else {
      console.log(`❌ Wrong — correct answer: ${item.a}\n`);
    }

    index++;
    ask();
  });
}

console.log("===== Anime Quiz =====\n");
ask();
