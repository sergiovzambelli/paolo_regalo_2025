"use client";

import { useState } from "react";

// Pool di frasi simpatiche per le risposte sbagliate
const frasiErrore = [
  "Ma proprio no, dai!",
  "Ci hai provato, almeno...",
  "Nope! Riprova, sarai più fortunato!",
  "Ahahah, ma che risposta è?",
  "Sbagliato! Ma non ti arrendere!",
  "Eh no, troppo facile così!",
  "Mmm... no. Decisamente no.",
  "Stai scherzando, vero?",
  "La risposta giusta ti sta aspettando!",
  "Errore! Ma puoi riprovarci!",
  "Quasi... no, neanche quasi.",
  "Ma dai, lo sapevi!",
  "Risposta sbagliata, cervello in pausa?",
  "Nein! Nope! No!",
  "Houston, abbiamo un problema...",
];

// Frase specifica per "Tenetevi i soldi"
const fraseIntro = "Eh, magari";

interface Question {
  question: string;
  answers: { text: string; correct: boolean }[];
}

const questions: Question[] = [
  {
    question: "Quale di questi è un pesce esistente?",
    answers: [
      { text: "Pesce Pantofola", correct: false },
      { text: "Mola Mola", correct: true },
      { text: "Pesce Paolo", correct: false },
      { text: "Rotweiller", correct: false },
    ],
  },
  {
    question: "Qual è la ragazza più bella del mondo?",
    answers: [
      { text: "La Lu", correct: true },
      { text: "Sergio post transizione (scegli quale)", correct: false },
      { text: "Scarlett Johansson", correct: false },
      { text: "Sergio pre transizione (scegli quale)", correct: false },
    ],
  },
  {
    question: "A quanti kilometri orari si prende una curva con un van?",
    answers: [
      { text: "94km/h", correct: true },
      { text: "40km/h", correct: false },
      { text: "30km/h", correct: false },
      { text: "50km/h", correct: false },
    ],
  },
  {
    question: "Cosa dici ai tuoi avversari dopo una vittoria su CR?",
    answers: [
      { text: "Bella partita", correct: false },
      { text: "Bella giocata", correct: false },
      { text: "Emote con il cuore", correct: false },
      { text: "Mimimimi", correct: true },
    ],
  },
  {
    question: "Nella corte del Sire, qual è il tuo ruolo?",
    answers: [
      { text: "Consigliere reale", correct: false },
      { text: "Il cagacazzo reale", correct: true },
      { text: "Amanuense reale", correct: false },
      { text: "Prostituta reale", correct: false },
    ],
  },
];

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"intro" | number | "final">("intro");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [wrongAnswerIndex, setWrongAnswerIndex] = useState<number | null>(null);
  // Sequenza personalizzata dei numeri
  const clickSequence = [
    15, 14, 13, 12, 11, 10, 9, 8,  // Parti da 15, arrivi a 8
    9, 10,                          // Sali a 10
    9, 8, 7,                        // Scendi a 7
    7, 7, 7,                        // Rimani a 7 per 3 click
    8,                              // Vai a 8
    7, 6, 5, 4, 3, 2,              // Scendi a 2
    3, 4, 5, 6, 7, 8,              // Sali da 2 fino a 8
    7, 6, 5, 4, 3, 2, 1,           // Scendi fino a 1
    1, 1, 1,                        // 1 per tre volte
    0, -1, -2, -3, -4, -5,         // Scendi fino a -5
    -4, -3, -2, -1, 0, 1,          // Sali fino a 1
  ];

  const [clickIndex, setClickIndex] = useState(0);
  const [circleVisible, setCircleVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const getRandomErrorMessage = () => {
    return frasiErrore[Math.floor(Math.random() * frasiErrore.length)];
  };

  const handleIntroAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setErrorMessage(null);
      setWrongAnswerIndex(null);
      setCurrentPage(0);
    } else {
      setErrorMessage(fraseIntro);
      setWrongAnswerIndex(1);
    }
  };

  const handleAnswer = (answerIndex: number, isCorrect: boolean) => {
    if (isCorrect) {
      setErrorMessage(null);
      setWrongAnswerIndex(null);
      if (typeof currentPage === "number" && currentPage < questions.length - 1) {
        setCurrentPage(currentPage + 1);
      } else {
        setCurrentPage("final");
      }
    } else {
      setErrorMessage(getRandomErrorMessage());
      setWrongAnswerIndex(answerIndex);
    }
  };

  const handleCircleClick = () => {
    // Attiva animazione
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 150);

    if (clickIndex < clickSequence.length - 1) {
      setClickIndex(clickIndex + 1);
    } else {
      setCircleVisible(false);
    }
  };

  const currentDisplayNumber = clickSequence[clickIndex];

  // Pagina introduttiva
  if (currentPage === "intro") {
    return (
      <div className="quiz-container">
        <h1 className="quiz-title">Il quiz di compleanno</h1>
        <p className="quiz-description">
          Pescherai la risposta giusta o abboccherai ai nostri tranelli? Una singola risposta sbagliata comporterà l&apos;installazione di un malware sul tuo dispositivo.
        </p>
        <div className="answers-container">
          <button
            className="answer-button"
            onClick={() => handleIntroAnswer(true)}
          >
            Lancia l&apos;amo!
          </button>
          <button
            className={`answer-button ${wrongAnswerIndex === 1 ? "wrong" : ""}`}
            onClick={() => handleIntroAnswer(false)}
          >
            Tenetevi i soldi
          </button>
        </div>
        {errorMessage && (
          <div className="error-message">
            <p>{errorMessage}</p>
          </div>
        )}
      </div>
    );
  }

  // Pagina finale
  if (currentPage === "final") {
    return (
      <div className="final-container">
        <h1 className="final-title">Ci sei arrivato!</h1>
        <p className="final-description">
          Stai prendendo il volo nella tua carriera e noi abbiamo pensato di vivere insieme una piccola esercitazione
        </p>
        <div className="click-area">
          <a
            href="/regalo"
            className="red-dot"
            style={{ display: circleVisible ? "none" : "block" }}
          />
          {circleVisible && (
            <div
              className={`cover-circle ${isAnimating ? 'clicked' : ''}`}
              onClick={handleCircleClick}
            >
              <span className="click-count">{currentDisplayNumber}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Pagine delle domande
  const currentQuestion = questions[currentPage];

  return (
    <div className="quiz-container">
      <h2 className="question-text">{currentQuestion.question}</h2>
      <div className="answers-container">
        {currentQuestion.answers.map((answer, index) => (
          <button
            key={index}
            className={`answer-button ${wrongAnswerIndex === index ? "wrong" : ""}`}
            onClick={() => handleAnswer(index, answer.correct)}
          >
            {answer.text}
          </button>
        ))}
      </div>
      {errorMessage && (
        <div className="error-message">
          <p>{errorMessage}</p>
        </div>
      )}
    </div>
  );
}
