import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  submitAnswers,
  resetQuestionnaire,
} from "./features/questionnaire/questionnaireSlice";
import Question from "./components/Question/Question";
import Result from "./components/Result/Result";
import styles from "./App.module.css";

const App = () => {
  const dispatch = useDispatch();
  const { questions, result } = useSelector((state) => state.questionnaire);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Questionnaire</h1>

      {questions.map((q) => (
        <Question
          key={q.id}
          id={q.id}
          text={q.text}
          options={q.options}
          selected={q.answer}
        />
      ))}

      <button
        onClick={() => dispatch(submitAnswers())}
        className={styles.submitBtn}
      >
        Submit
      </button>

      {result && (
        <>
          <Result />
          <button
            onClick={() => dispatch(resetQuestionnaire())}
            className={styles.resetBtn}
          >
            Reset Quiz
          </button>
        </>
      )}
    </div>
  );
};

export default App;
