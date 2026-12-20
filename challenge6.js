
let votes = ["A", "B", "C", "A", "B", "A", "C", "A"];

let countA = 0;
let countB = 0;
let countC = 0;

// Count votes
for (let i = 0; i < votes.length; i++) {
    if (votes[i] === "A") {
        countA++;
    } else if (votes[i] === "B") {
        countB++;
    } else if (votes[i] === "C") {
        countC++;
    }
}

// Display vote counts
console.log("Candidate A:", countA);
console.log("Candidate B:", countB);
console.log("Candidate C:", countC);

// Declare winner
if (countA > countB && countA > countC) {
    console.log("Winner: Candidate A");
} else if (countB > countA && countB > countC) {
    console.log("Winner: Candidate B");
} else if (countC > countA && countC > countB) {
    console.log("Winner: Candidate C");
} else {
    console.log("Result: Tie!");
}
