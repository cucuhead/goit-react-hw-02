import styles from "./Options.module.css";

export const Options = ({ onLeaveFeedback, onReset, good, bad, neutral }) => {
  return (
    <div className={styles.buttonDiv}>
      <button
        onClick={() => {
          onLeaveFeedback("good");
        }}
      >
        Good
      </button>
      <button
        onClick={() => {
          onLeaveFeedback("neutral");
        }}
      >
        Neutral
      </button>
      <button
        onClick={() => {
          onLeaveFeedback("bad");
        }}
      >
        Bad
      </button>
      {good + neutral + bad > 0 && <button onClick={onReset}>Reset</button>}
    </div>
  );
};
