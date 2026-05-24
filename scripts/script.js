// クイズデータ - 一般常識問題5問
const quizQuestions = [
    {
        id: 1,
        question: "世界で最も人口が多い国はどこでしょうか？",
        options: ["中国", "インド", "アメリカ", "インドネシア"],
        correctAnswer: 1 // インド
    },
    {
        id: 2,
        question: "日本列島を構成する主な島の数は？",
        options: ["3つ", "4つ", "5つ", "6つ"],
        correctAnswer: 1 // 4つ
    },
    {
        id: 3,
        question: "地球が太陽の周りを一周するのにかかる日数は（平均）？",
        options: ["約360日", "約365日", "約370日", "約380日"],
        correctAnswer: 1 // 約365日
    },
    {
        id: 4,
        question: "ノーベル賞の創設者は誰でしょうか？",
        options: ["アルベルト・アインシュタイン", "アルフレッド・ノーベル", "マリー・キュリー", "ガリレオ・ガリレイ"],
        correctAnswer: 1 // アルフレッド・ノーベル
    },
    {
        id: 5,
        question: "地球の大陸の数は？",
        options: ["5つ", "6つ", "7つ", "8つ"],
        correctAnswer: 2 // 7つ
    }
];

// グローバル変数
let currentQuestionIndex = 0;
let userScore = 0;
let answered = false;

// DOMの取得
const quizContainer = document.getElementById('quizContainer');

/**
 * クイズを初期化する
 */
function initializeQuiz() {
    currentQuestionIndex = 0;
    userScore = 0;
    answered = false;
    displayQuestion();
}

/**
 * 現在の問題を表示する
 */
function displayQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    const questionHTML = `
        <div class="quiz-section">
            <div class="question-header">
                <span class="question-number">問題 ${question.id}/${quizQuestions.length}</span>
            </div>
            
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${(question.id / quizQuestions.length) * 100}%"></div>
            </div>
            
            <div class="question-text">${question.question}</div>
            
            <div class="options-container">
                ${question.options.map((option, index) => `
                    <button class="option-button" data-index="${index}">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </button>
                `).join('')}
            </div>
            
            <div class="feedback"></div>
            
            <div class="button-container">
                <button class="next-button" disabled>次へ進む</button>
            </div>
        </div>
    `;
    
    quizContainer.innerHTML = questionHTML;
    
    // 選択肢ボタンにイベントリスナーを追加
    const optionButtons = document.querySelectorAll('.option-button');
    optionButtons.forEach(button => {
        button.addEventListener('click', handleAnswerClick);
    });
}

/**
 * 選択肢がクリックされた時の処理
 */
function handleAnswerClick(event) {
    if (answered) return;
    
    answered = true;
    
    const selectedButton = event.target;
    const selectedIndex = parseInt(selectedButton.dataset.index);
    const question = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedIndex === question.correctAnswer;
    
    // ユーザーのスコアを更新
    if (isCorrect) {
        userScore++;
    }
    
    // すべてのボタンを無効化
    const optionButtons = document.querySelectorAll('.option-button');
    optionButtons.forEach(button => {
        button.disabled = true;
    });
    
    // 正解と不正解のボタンをハイライト
    optionButtons.forEach((button, index) => {
        if (index === question.correctAnswer) {
            button.classList.add('correct');
        }
        if (index === selectedIndex && !isCorrect) {
            button.classList.add('incorrect');
        }
    });
    
    // フィードバックを表示
    const feedbackElement = document.querySelector('.feedback');
    feedbackElement.classList.add('show');
    feedbackElement.classList.add(isCorrect ? 'correct' : 'incorrect');
    
    const feedbackHTML = `
        <div class="feedback-text">
            ${isCorrect ? '✓ 正解です！' : '✗ 不正解です'}
        </div>
        <div class="correct-answer">
            正解: ${String.fromCharCode(65 + question.correctAnswer)}. ${question.options[question.correctAnswer]}
        </div>
    `;
    
    feedbackElement.innerHTML = feedbackHTML;
    
    // 次へボタンを有効化
    const nextButton = document.querySelector('.next-button');
    nextButton.disabled = false;
    nextButton.addEventListener('click', handleNextClick);
}

/**
 * 次へボタンがクリックされた時の処理
 */
function handleNextClick() {
    currentQuestionIndex++;
    answered = false;
    
    if (currentQuestionIndex < quizQuestions.length) {
        displayQuestion();
    } else {
        displayResults();
    }
}

/**
 * 結果画面を表示する
 */
function displayResults() {
    const totalQuestions = quizQuestions.length;
    const percentage = Math.round((userScore / totalQuestions) * 100);
    
    let resultIcon = '🎉';
    let resultMessage = '素晴らしい成績です！';
    
    if (percentage === 100) {
        resultMessage = 'パーフェクト！全問正解おめでとうございます！';
    } else if (percentage >= 80) {
        resultMessage = 'よく頑張りました！高い成績です。';
    } else if (percentage >= 60) {
        resultMessage = 'まあまあの成績です。復習して知識を深めましょう。';
        resultIcon = '😊';
    } else if (percentage >= 40) {
        resultMessage = 'もう少しです。もう一度挑戦してみてください。';
        resultIcon = '💪';
    } else {
        resultMessage = '一般常識をもっと学んで、再度チャレンジしましょう！';
        resultIcon = '📚';
    }
    
    const resultsHTML = `
        <div class="result-section">
            <div class="result-icon">${resultIcon}</div>
            <div class="result-title">クイズ完了！</div>
            <div class="result-score">${userScore}/${totalQuestions}</div>
            <div class="result-description">
                正答率: <strong>${percentage}%</strong>
            </div>
            <div class="result-message">${resultMessage}</div>
            <div class="button-container">
                <button class="reset-button">もう一度挑戦する</button>
            </div>
        </div>
    `;
    
    quizContainer.innerHTML = resultsHTML;
    
    // リセットボタンにイベントリスナーを追加
    const resetButton = document.querySelector('.reset-button');
    resetButton.addEventListener('click', initializeQuiz);
}

// ページロード時にクイズを初期化
document.addEventListener('DOMContentLoaded', initializeQuiz);
