import React from "react";
import { useSelector } from "react-redux";
import styles from "./Result.module.css";

const Result = () => {
  const result = useSelector((state) => state.questionnaire.result);

  return <h2 className={styles.result}>{result}</h2>;
};

export default Result;
