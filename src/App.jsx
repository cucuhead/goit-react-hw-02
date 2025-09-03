import { useEffect, useState } from "react";
import { Descriptions } from "./components/Descriptions";
import { Options } from "./components/Options";
import { Feedback } from "./components/Feedback";
import { Notification } from "./components/Notification";

import "./App.css";

function App() {
  const [feed, setFeed] = useState(() => {
    // Sayfa açılırken localStorage'dan oku, yoksa varsayılan
    const saved = localStorage.getItem("feedback");
    return saved ? JSON.parse(saved) : { good: 0, neutral: 0, bad: 0 };
  });

  const updateFeedback = (feedbackType) => {
    console.log(feedbackType);
    setFeed((prev) => ({ ...prev, [feedbackType]: prev[feedbackType] + 1 }));
  };
  const resetFeedback = () => {
    setFeed({ good: 0, bad: 0, neutral: 0 });
  };

  useEffect(() => {
    // State değiştiğinde localStorage'a kaydet
    localStorage.setItem("feedback", JSON.stringify(feed));
  }, [feed]);

  const totalFeedback = feed.good + feed.neutral + feed.bad;

  const positiveFeedback = Math.round((feed.good / totalFeedback) * 100);

  return (
    <>
      <Descriptions />
      <Options
        onLeaveFeedback={updateFeedback}
        onReset={resetFeedback}
        good={feed.good}
        neutral={feed.neutral}
        bad={feed.bad}
      />

      {totalFeedback > 0 ? (
        <Feedback
          good={feed.good}
          neutral={feed.neutral}
          bad={feed.bad}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      ) : (
        <Notification message="Henüz geri bildirim yok" />
      )}
    </>
  );
}

export default App;
