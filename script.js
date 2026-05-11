function randomGrade() {

  const grades = ["W", "C", "B", "S", "A"];

  return grades[Math.floor(Math.random() * grades.length)];
}

function showResults() {

  document.getElementById("resultBox").style.display = "block";

  const allGrades = document.querySelectorAll(".grade");

  allGrades.forEach(function(cell){

    cell.innerText = randomGrade();

  });

}