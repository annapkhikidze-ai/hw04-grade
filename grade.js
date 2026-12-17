// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

console.log("Score:", score);
console.log("Grade:", grade);
console.log("Status:", status);

switch (grade) {
  case "A":
    console.log("შესანიშნავი შედეგია!");
    break;
  case "B":
    console.log("ძალიან კარგი შედეგია!");
    break;
  case "C":
    console.log("კარგი შედეგია!");
    break;
  case "D":
    console.log("დამაკმაყოფილებელი შედეგია.");
    break;
  case "E":
    console.log("ზღვარი გადალახულია.");
    break;
  case "F":
    console.log("სამწუხაროდ ვერ ჩააბარე.");
    break;
  default:
    console.log("არასწორი შეფასება.");
    break;
}
