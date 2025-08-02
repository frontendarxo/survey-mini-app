// Question.tsx
import { QuestionData } from '../../types/survey';

interface QuestionProps {
  question: QuestionData;
  selectedOptions: string[];
  onChange: (selectedOptions: string[]) => void;
}

export const Question = ({ question, selectedOptions, onChange }: QuestionProps) => {
  const handleOptionChange = (option: string, isChecked: boolean) => {
    if (question.type === 'single') {
      onChange([option]);
    } else {
      const newSelected = isChecked
        ? [...selectedOptions, option]
        : selectedOptions.filter((item) => item !== option);
      onChange(newSelected);
    }
  };

  return (
    <div className="question-block">
      <h2 className="question-title">{question.title}</h2>
      <div className="options-container">
        {question.options.map((option, index) => (
          <div key={index} className="option-item">
            <label>
              <input
                type={question.type === 'single' ? 'radio' : 'checkbox'}
                name={`question-${question.id}`}
                value={option}
                checked={selectedOptions.includes(option)}
                onChange={(e) => handleOptionChange(option, e.target.checked)}
              />
              {option}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
