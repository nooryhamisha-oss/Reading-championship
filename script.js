

// The Reading Championship Project

// Step 1: Create Competitors Data
const competitors = [
  {
    name: "Amina",
    bookTitles: ["Atomic Habits", "Deep Work", "Mindset"],
    totalPages: [320, 280, 250],
    pagesRead: [320, 200, 180],
  },
  {
    name: "Omar",
    bookTitles: ["Rich Dad Poor Dad", "The Alchemist", "Clean Code"],
    totalPages: [220, 180, 400],
    pagesRead: [220, 180, 350],
  },
  {
    name: "Sara",
    bookTitles: ["Ikigai", "The Power of Habit", "Start With Why"],
    totalPages: [210, 300, 270],
    pagesRead: [150, 250, 200],
  },
  {
    name: "Zahid",
    bookTitles: ["Think and Grow Rich", "Zero to One", "The Lean Startup"],
    totalPages: [290, 240, 330],
    pagesRead: [100, 180, 150],
  },
];

// Print introduction messages
console.log("===== Reading Championship Begins =====");

for (let i = 0; i < competitors.length; i++) {
  console.log(
    `Competitor ${i + 1}: ${competitors[i].name} joined the competition!`
  );
}

// Step 2: Required Functions

// Calculate completion percentage for one book
function calculateProgress(pagesRead, totalPages) {
  return (pagesRead / totalPages) * 100;
}

// Calculate total pages read
function calculateTotalPagesRead(pagesReadArray) {
  let total = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {
    total += pagesReadArray[i];
  }

  return total;
}

// Calculate average completion rate
function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let totalPercentage = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {
    totalPercentage += calculateProgress(
      pagesReadArray[i],
      totalPagesArray[i]
    );
  }

  return totalPercentage / pagesReadArray.length;
}

// Calculate final score
function awardPoints(totalPages, completionRate) {
  return totalPages + completionRate * 2;
}

// Step 3: Process Competitors

const scores = [];

console.log("\n===== Competition Summary =====");

for (let i = 0; i < competitors.length; i++) {
  const competitor = competitors[i];

  const totalPagesRead = calculateTotalPagesRead(competitor.pagesRead);
  const completionRate = calculateCompletionRate(
    competitor.pagesRead,
    competitor.totalPages
  );
  const finalScore = awardPoints(totalPagesRead, completionRate);

  scores.push(finalScore);

  // Assign title using conditionals
  let title;

  if (totalPagesRead >= 400) {
    title = "Reading Star";
  } else if (totalPagesRead >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }

  console.log(
    `${competitor.name} | Pages Read: ${totalPagesRead} | Average Completion: ${completionRate.toFixed(
      2
    )}% | Final Score: ${finalScore.toFixed(2)} | Title: ${title}`
  );
}


// Step 4: Find Champion Dynamically


let highestScore = scores[0];
let championIndex = 0;

for (let i = 1; i < scores.length; i++) {
  if (scores[i] > highestScore) {
    highestScore = scores[i];
    championIndex = i;
  }
}

console.log("\n===== Final Result =====");
console.log(
  `🏆 Champion of the Reading Championship: ${
    competitors[championIndex].name
  } with ${highestScore.toFixed(2)} points!`
);


// Step 5: Testing Functions

console.log("\n===== Function Testing =====");
console.log("Test Progress:", calculateProgress(50, 100));
console.log("Test Total Pages:", calculateTotalPagesRead([100, 200, 150]));
console.log(
  "Test Completion Rate:",
  calculateCompletionRate([50, 100], [100, 200])
);
console.log("Test Award Points:", awardPoints(500, 80));