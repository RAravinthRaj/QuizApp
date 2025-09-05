import { useState, useEffect } from "react";
import { Star, Trophy, RotateCcw, Clock, Target, Zap, CheckCircle, XCircle, Award, Medal } from "lucide-react";

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Lisbon"],
    answer: "Paris",
    difficulty: "easy",
    category: "Geography"
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    answer: "William Shakespeare",
    difficulty: "medium",
    category: "Literature"
  },
  {
    question: "What is 2 + 2 * 2?",
    options: ["6", "8", "4", "10"],
    answer: "6",
    difficulty: "easy",
    category: "Mathematics"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: "Mars",
    difficulty: "easy",
    category: "Science"
  },
  {
    question: "What language is primarily used for Android app development?",
    options: ["Swift", "Java", "Kotlin", "C#"],
    answer: "Kotlin",
    difficulty: "medium",
    category: "Technology"
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: "Blue Whale",
    difficulty: "medium",
    category: "Biology"
  },
  {
    question: "Which element has the chemical symbol 'Au'?",
    options: ["Silver", "Aluminum", "Gold", "Argon"],
    answer: "Gold",
    difficulty: "hard",
    category: "Chemistry"
  },
  {
    question: "In which year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    answer: "1945",
    difficulty: "medium",
    category: "History"
  }
];

function App() {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'result'
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [animations, setAnimations] = useState(true);

  const filteredQuestions = difficulty === 'all' 
    ? questions 
    : questions.filter(q => q.difficulty === difficulty);

  useEffect(() => {
    let timer;
    if (isTimerActive && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      handleTimeUp();
    }
    return () => clearTimeout(timer);
  }, [isTimerActive, timeLeft]);

  const startGame = () => {
    setGameState('playing');
    setCurrentQ(0);
    setSelected("");
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setUserAnswers([]);
    setTimeLeft(30);
    setIsTimerActive(true);
  };

  const handleTimeUp = () => {
    setIsTimerActive(false);
    setSelected("");
    handleNext(true);
  };

  const handleOptionClick = (option) => {
    if (!showFeedback) {
      setSelected(option);
    }
  };

  const handleNext = (timeUp = false) => {
    const isCorrect = selected === filteredQuestions[currentQ].answer;
    
    setUserAnswers([...userAnswers, {
      question: filteredQuestions[currentQ].question,
      selected: selected || "No answer",
      correct: filteredQuestions[currentQ].answer,
      isCorrect: isCorrect && !timeUp,
      timeUp
    }]);

    if (isCorrect && !timeUp) {
      const newScore = score + (timeLeft > 20 ? 100 : timeLeft > 10 ? 75 : 50);
      setScore(newScore);
      setStreak(streak + 1);
      setMaxStreak(Math.max(maxStreak, streak + 1));
      setFeedbackType('correct');
    } else {
      setStreak(0);
      setFeedbackType(timeUp ? 'timeout' : 'incorrect');
    }

    setShowFeedback(true);
    setIsTimerActive(false);

    setTimeout(() => {
      setShowFeedback(false);
      setSelected("");
      
      if (currentQ + 1 < filteredQuestions.length) {
        setCurrentQ(currentQ + 1);
        setTimeLeft(30);
        setIsTimerActive(true);
      } else {
        setGameState('result');
      }
    }, 2000);
  };

  const handleRestart = () => {
    setGameState('start');
    setIsTimerActive(false);
  };

  const progressPercent = ((currentQ + 1) / filteredQuestions.length) * 100;

  const getScoreRating = () => {
    const percentage = (score / (filteredQuestions.length * 100)) * 100;
    if (percentage >= 90) return { text: "🏆 LEGENDARY!", color: "#FFD700", icon: <Trophy /> };
    if (percentage >= 80) return { text: "⭐ EXCELLENT!", color: "#FF6B35", icon: <Award /> };
    if (percentage >= 70) return { text: "🎯 GREAT JOB!", color: "#4ECDC4", icon: <Target /> };
    if (percentage >= 60) return { text: "👍 GOOD WORK!", color: "#45B7D1", icon: <CheckCircle /> };
    return { text: "💪 KEEP TRYING!", color: "#96CEB4", icon: <Zap /> };
  };

  if (gameState === 'start') {
    return (
      <div style={styles.startContainer}>
        <div style={styles.startCard}>
          <div style={styles.logoContainer}>
            <Trophy size={64} color="#FFD700" />
            <h1 style={styles.startTitle}>Quiz Master Pro</h1>
          </div>
          
          <p style={styles.startDescription}>
            Test your knowledge across multiple categories with our enhanced quiz experience!
          </p>

          <div style={styles.featuresGrid}>
            <div style={styles.feature}>
              <Clock size={24} color="#4ECDC4" />
              <span>30s Timer</span>
            </div>
            <div style={styles.feature}>
              <Target size={24} color="#FF6B35" />
              <span>Score System</span>
            </div>
            <div style={styles.feature}>
              <Zap size={24} color="#FFD700" />
              <span>Streak Bonus</span>
            </div>
            <div style={styles.feature}>
              <Medal size={24} color="#45B7D1" />
              <span>Performance Tracking</span>
            </div>
          </div>

          <div style={styles.difficultySelector}>
            <label style={styles.selectorLabel}>Choose Difficulty:</label>
            <select 
              value={difficulty} 
              onChange={(e) => setDifficulty(e.target.value)}
              style={styles.difficultySelect}
            >
              <option value="all">All Questions</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <button onClick={startGame} style={styles.startButton}>
            <Star size={20} />
            Start Quiz Adventure
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    const rating = getScoreRating();
    return (
      <div style={styles.resultContainer}>
        <div style={styles.resultCard}>
          <div style={styles.resultHeader}>
            <div style={styles.resultIcon}>
              {rating.icon}
            </div>
            <h2 style={{ ...styles.resultTitle, color: rating.color }}>
              {rating.text}
            </h2>
          </div>

          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{score}</div>
              <div style={styles.statLabel}>Total Score</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{userAnswers.filter(a => a.isCorrect).length}/{filteredQuestions.length}</div>
              <div style={styles.statLabel}>Correct Answers</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{maxStreak}</div>
              <div style={styles.statLabel}>Best Streak</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{Math.round((score / (filteredQuestions.length * 100)) * 100)}%</div>
              <div style={styles.statLabel}>Accuracy</div>
            </div>
          </div>

          <div style={styles.reviewSection}>
            <h3 style={styles.reviewTitle}>Review Your Answers</h3>
            <div style={styles.answersReview}>
              {userAnswers.map((answer, index) => (
                <div key={index} style={styles.answerReviewItem}>
                  <div style={styles.answerQuestion}>Q{index + 1}: {answer.question}</div>
                  <div style={styles.answerDetails}>
                    <div style={styles.answerRow}>
                      <span style={styles.answerLabel}>Your Answer:</span>
                      <span style={{
                        ...styles.answerValue,
                        color: answer.isCorrect ? '#4CAF50' : '#F44336'
                      }}>
                        {answer.timeUp ? 'Time Up!' : answer.selected}
                        {answer.isCorrect ? <CheckCircle size={16} /> : <XCircle size={16} />}
                      </span>
                    </div>
                    {!answer.isCorrect && (
                      <div style={styles.answerRow}>
                        <span style={styles.answerLabel}>Correct Answer:</span>
                        <span style={{ ...styles.answerValue, color: '#4CAF50' }}>
                          {answer.correct}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button onClick={handleRestart} style={styles.restartButton}>
            <RotateCcw size={20} />
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.gameContainer}>
      <div style={styles.gameHeader}>
        <div style={styles.gameStats}>
          <div style={styles.statItem}>
            <Trophy size={20} color="#FFD700" />
            <span>Score: {score}</span>
          </div>
          <div style={styles.statItem}>
            <Zap size={20} color="#FF6B35" />
            <span>Streak: {streak}</span>
          </div>
        </div>
        
        <div style={styles.timerContainer}>
          <Clock size={20} color={timeLeft <= 10 ? "#F44336" : "#4ECDC4"} />
          <span style={{
            ...styles.timerText,
            color: timeLeft <= 10 ? "#F44336" : "#4ECDC4"
          }}>
            {timeLeft}s
          </span>
        </div>
      </div>

      <div style={styles.progressContainer}>
        <div style={styles.progressBar}>
          <div 
            style={{
              ...styles.progressFill,
              width: `${progressPercent}%`,
            }}
          />
        </div>
        <div style={styles.progressText}>
          {currentQ + 1} / {filteredQuestions.length}
        </div>
      </div>

      <div style={styles.quizCard}>
        <div style={styles.categoryBadge}>
          {filteredQuestions[currentQ].category}
        </div>
        
        <div style={styles.questionSection}>
          <h2 style={styles.questionText}>
            {filteredQuestions[currentQ].question}
          </h2>
        </div>

        <div style={styles.optionsContainer}>
          {filteredQuestions[currentQ].options.map((option, index) => {
            const isSelected = selected === option;
            const isCorrect = option === filteredQuestions[currentQ].answer;
            const showCorrectAnswer = showFeedback && isCorrect;
            const showIncorrectAnswer = showFeedback && isSelected && !isCorrect;

            return (
              <button
                key={option}
                onClick={() => handleOptionClick(option)}
                disabled={showFeedback}
                style={{
                  ...styles.optionButton,
                  backgroundColor: showCorrectAnswer 
                    ? '#4CAF50' 
                    : showIncorrectAnswer 
                      ? '#F44336' 
                      : isSelected 
                        ? '#2196F3' 
                        : '#FFFFFF',
                  color: showFeedback && (showCorrectAnswer || showIncorrectAnswer) 
                    ? 'white' 
                    : isSelected 
                      ? 'white' 
                      : '#333',
                  transform: isSelected && !showFeedback ? 'translateY(-2px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: showCorrectAnswer 
                    ? '0 8px 25px rgba(76, 175, 80, 0.4)' 
                    : showIncorrectAnswer 
                      ? '0 8px 25px rgba(244, 67, 54, 0.4)' 
                      : isSelected 
                        ? '0 8px 25px rgba(33, 150, 243, 0.4)' 
                        : '0 4px 15px rgba(0, 0, 0, 0.1)',
                  borderColor: showCorrectAnswer ? '#4CAF50' : showIncorrectAnswer ? '#F44336' : isSelected ? '#2196F3' : '#E0E0E0',
                  cursor: showFeedback ? 'default' : 'pointer',
                  animation: showFeedback && showCorrectAnswer ? 'pulse 0.6s ease-in-out' : 'none'
                }}
              >
                <span style={styles.optionLetter}>{String.fromCharCode(65 + index)}</span>
                {option}
                {showCorrectAnswer && <CheckCircle size={20} />}
                {showIncorrectAnswer && <XCircle size={20} />}
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div style={styles.feedbackContainer}>
            {feedbackType === 'correct' && (
              <div style={styles.feedbackCorrect}>
                <CheckCircle size={24} />
                <span>Excellent! +{timeLeft > 20 ? 100 : timeLeft > 10 ? 75 : 50} points</span>
              </div>
            )}
            {feedbackType === 'incorrect' && (
              <div style={styles.feedbackIncorrect}>
                <XCircle size={24} />
                <span>Not quite right. The correct answer is {filteredQuestions[currentQ].answer}</span>
              </div>
            )}
            {feedbackType === 'timeout' && (
              <div style={styles.feedbackTimeout}>
                <Clock size={24} />
                <span>Time's up! The correct answer is {filteredQuestions[currentQ].answer}</span>
              </div>
            )}
          </div>
        )}

        {!showFeedback && (
          <button
            onClick={() => handleNext()}
            disabled={!selected}
            style={{
              ...styles.nextButton,
              opacity: selected ? 1 : 0.6,
              cursor: selected ? 'pointer' : 'not-allowed',
              transform: selected ? 'scale(1)' : 'scale(0.95)'
            }}
          >
            {currentQ + 1 === filteredQuestions.length ? 'Finish Quiz' : 'Next Question'}
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  // Start Screen Styles
  startContainer: {
    minHeight: '90vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  startCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '500px',
    textAlign: 'center',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  logoContainer: {
    marginBottom: '30px',
  },
  startTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginTop: '10px',
    marginBottom: 0,
  },
  startDescription: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '30px',
    lineHeight: 1.6,
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginBottom: '30px',
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.7)',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '500',
  },
  difficultySelector: {
    marginBottom: '30px',
  },
  selectorLabel: {
    display: 'block',
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px',
  },
  difficultySelect: {
    padding: '12px 16px',
    borderRadius: '10px',
    border: '2px solid #E0E0E0',
    fontSize: '16px',
    backgroundColor: 'white',
    minWidth: '200px',
    cursor: 'pointer',
  },
  startButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '16px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
    margin: '0 auto',
  },

  // Game Screen Styles
  gameContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  gameHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    maxWidth: '800px',
    margin: '0 auto 20px auto',
  },
  gameStats: {
    display: 'flex',
    gap: '20px',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '12px 16px',
    borderRadius: '50px',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
  },
  timerContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '12px 16px',
    borderRadius: '50px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
  },
  timerText: {
    fontSize: '18px',
    fontWeight: 'bold',
  },
  progressContainer: {
    maxWidth: '800px',
    margin: '0 auto 30px auto',
    textAlign: 'center',
  },
  progressBar: {
    height: '12px',
    background: 'rgba(255, 255, 255, 0.3)',
    borderRadius: '6px',
    overflow: 'hidden',
    marginBottom: '10px',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(45deg, #4CAF50, #8BC34A)',
    borderRadius: '6px',
    transition: 'width 0.5s ease',
  },
  progressText: {
    color: 'white',
    fontSize: '16px',
    fontWeight: 'bold',
  },
  quizCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '800px',
    margin: '0 auto',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  categoryBadge: {
    display: 'inline-block',
    padding: '8px 16px',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  questionSection: {
    marginBottom: '30px',
    textAlign: 'center',
  },
  questionText: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 1.4,
    margin: 0,
  },
  optionsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '30px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '20px 24px',
    fontSize: '18px',
    fontWeight: '500',
    border: '2px solid #E0E0E0',
    borderRadius: '15px',
    background: '#FFFFFF',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'left',
    outline: 'none',
  },
  optionLetter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    background: '#F5F5F5',
    borderRadius: '50%',
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#666',
  },
  feedbackContainer: {
    marginBottom: '20px',
  },
  feedbackCorrect: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '16px',
    background: '#E8F5E8',
    border: '2px solid #4CAF50',
    borderRadius: '12px',
    color: '#2E7D32',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  feedbackIncorrect: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '16px',
    background: '#FFEBEE',
    border: '2px solid #F44336',
    borderRadius: '12px',
    color: '#C62828',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  feedbackTimeout: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '16px',
    background: '#FFF3E0',
    border: '2px solid #FF9800',
    borderRadius: '12px',
    color: '#E65100',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  nextButton: {
    width: '100%',
    padding: '16px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
  },

  // Result Screen Styles
  resultContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  resultCard: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '900px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  resultHeader: {
    marginBottom: '40px',
  },
  resultIcon: {
    marginBottom: '20px',
  },
  resultTitle: {
    fontSize: '36px',
    fontWeight: 'bold',
    margin: 0,
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    padding: '24px',
    background: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '15px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
  },
  statValue: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '8px',
  },
  statLabel: {
    fontSize: '16px',
    color: '#666',
    fontWeight: '500',
  },
  reviewSection: {
    textAlign: 'left',
    marginBottom: '40px',
  },
  reviewTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '20px',
    textAlign: 'center',
  },
  answersReview: {
    maxHeight: '400px',
    overflowY: 'auto',
    padding: '10px',
  },
  answerReviewItem: {
    padding: '20px',
    margin: '10px 0',
    background: 'rgba(255, 255, 255, 0.8)',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
  },
  answerQuestion: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '12px',
  },
  answerDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  answerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  answerLabel: {
    fontSize: '14px',
    color: '#666',
    minWidth: '120px',
  },
  answerValue: {
    fontSize: '14px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  restartButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '16px 32px',
    fontSize: '18px',
    fontWeight: 'bold',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
    margin: '0 auto',
  },
};

export default App;