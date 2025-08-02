import React from 'react';
import { questions } from './utils/mokData';
import Survey from './components/features/survey';

function App() {
  return (
    <>
      <Survey questions={questions} />
    </>
  );
}

export default App;
