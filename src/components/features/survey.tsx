// Survey.tsx
import { useState } from 'react';
import { SurveyProps } from '../../types/survey';
import { Question } from './question';
import { ProgressBar } from '../common/progressBar';
import { Controls } from './control';

const Survey = ({ questions }: SurveyProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerChange = (selectedOptions: string[]) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: selectedOptions,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Опрос завершен, можно отправить ответы
      console.log('Опрос завершен. Ответы:', answers);
      alert('Опрос завершен! Спасибо за участие.');
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  return (
    <div className="survey-container">
      <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />

      <Question
        question={currentQuestion}
        selectedOptions={answers[currentQuestion.id] || []}
        onChange={handleAnswerChange}
      />

      <Controls
        onNext={handleNext}
        onPrevious={handlePrevious}
        showPrevious={currentQuestionIndex > 0}
        isLastQuestion={isLastQuestion}
      />
    </div>
  );
};

export default Survey;
