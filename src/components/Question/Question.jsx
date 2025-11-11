import React from "react";
import { useDispatch } from "react-redux";
import { answerQuestion } from "../../features/questionnaire/questionnaireSlice";
import styles from "./Question.module.css";

const Question = ({ id, text, options, selected }) => {
  const dispatch = useDispatch();

  const handleAnswer = (answer) => {
    dispatch(answerQuestion({ id, answer }));
  };

  return (
    <div className={styles.question}>
      <h3>{text}</h3>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option} className={styles.option}>
            <input
              type="radio"
              name={`question-${id}`}
              checked={selected === option}
              onChange={() => handleAnswer(option)}
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
};

export default Question;
