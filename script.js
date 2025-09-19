const questions = [
    {
        question: "Who is the founder of Pakistan?",
        Option: ["Abrar Khan", "Allama Iqbal", "Quaid-e-Azam", "Hasnain"],
        answer: "Quaid-e-Azam",
    },
    {
        question: "What is your Name?",
        Option: ["Usama", "Bilal", "Anas"],
        answer: "Zain",
    },
    {
        question: "What is 2 + 2?",
        Option: ["3", "4", "5"],
        answer: "4",
    },
    {
        question: "Which country gifted the Statue of Liberty to the USA?",
        Option: ["England", "France", "Germany", "Spain"],
        answer: "France",
      },
      {
        question: "How many continents are there on Earth?",
        Option: ["5", "6", "7", "8"],
        answer: "7",
      },
      {
        question: "What is the tallest mountain in the world?",
        Option: ["K2", "Mount Everest", "Kangchenjunga", "Lhotse"],
        answer: "Mount Everest",
      },
      {
        question: "What is H2O commonly known as?",
        Option: ["Salt", "Water", "Oxygen", "Hydrogen"],
        answer: "Water",
      },
      {
        question: "Which organ is responsible for pumping blood in the human body?",
        Option: ["Lungs", "Kidneys", "Heart", "Liver"],
        answer: "Heart",
      },
      {
        question: "What is the center of an atom called?",
        Option: ["Electron", "Nucleus", "Proton", "Neutron"],
        answer: "Nucleus",
      },
      {
        question: "What does CPU stand for in computers?",
        Option: ["Central Processing Unit", "Computer Personal Unit", "Central Power Unit", "Control Processing Unit"],
        answer: "Central Processing Unit",
      },
      {
        question: "Who is the founder of Microsoft?",
        Option: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"],
        answer: "Bill Gates",
      },
      {
        question: "What year was the first iPhone released?",
        Option: ["2005", "2007", "2009", "2010"],
        answer: "2007",
      },
];

var currentQuestion = 0;
var selectedAnswer = null;
var score = 0;  // Score variable

function renderQuestion() {
    var quizQuestion = document.getElementById("question");
    quizQuestion.innerHTML = questions[currentQuestion].question;

    var quizOptions = document.getElementById("quizOption");
    quizOptions.innerHTML = '';

    for (var i = 0; i < questions[currentQuestion].Option.length; i++) {
        var li = document.createElement('li');
        li.innerText = questions[currentQuestion].Option[i];
        li.onclick = function () {
            clearSelection();
            this.classList.add('selected');
            selectedAnswer = this.innerText;
        };
        quizOptions.appendChild(li);
    }
    selectedAnswer = null; // reset selected answer on question load
}

function clearSelection() {
    var options = document.querySelectorAll('#quizOption li');
    options.forEach(function (option) {
        option.classList.remove('selected');
    });
}

function goToNext() {
    if (selectedAnswer === null) {
        alert("Please select an option before going to next!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;   // increment score if correct
    }

    currentQuestion++;
    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    renderQuestion();
}

function resetQuiz() {
    currentQuestion = 0;
    score = 0;  // Reset score
    selectedAnswer = null;
    renderQuestion();

    // Also reset the result display and buttons if any
    document.getElementById("result")?.remove();
    enableButtons();
}

function showResult() {
    // Clear question and options
    document.getElementById("question").innerHTML = "Quiz Completed!";
    document.getElementById("quizOption").innerHTML = "";

    // Show score
    var resultDiv = document.createElement("div");
    resultDiv.id = "result";
    resultDiv.style.fontWeight = "bold";
    resultDiv.style.marginTop = "20px";
    resultDiv.innerText = `Your Score: ${score} / ${questions.length}`;
    document.querySelector(".container").appendChild(resultDiv);

    disableButtons();
}

function disableButtons() {
    document.querySelector("button[onclick='goToNext()']").disabled = true;
}

function enableButtons() {
    document.querySelector("button[onclick='goToNext()']").disabled = false;
}

// Initial render
renderQuestion();