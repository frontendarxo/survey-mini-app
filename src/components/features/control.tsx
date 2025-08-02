interface ControlsProps {
  onNext: () => void;
  onPrevious: () => void;
  showPrevious: boolean;
  isLastQuestion: boolean;
}

export const Controls = ({ onNext, onPrevious, showPrevious, isLastQuestion }: ControlsProps) => {
  return (
    <div className="controls-container">
      {showPrevious && (
        <button className="control-button previous" onClick={onPrevious}>
          Назад
        </button>
      )}
      <button className="control-button next" onClick={onNext}>
        {isLastQuestion ? 'Завершить' : 'Далее'}
      </button>
    </div>
  );
};
