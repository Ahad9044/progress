import { useEffect, useState } from "react";


export default function App() {
  return (
    <div className="App">
      <h1>Progress Bar</h1>
      <Progress progress={0} />
    </div>
  );
}

const Progress = ({ progress }) => {
  const [safeProgress, setsafeProgress] = useState(0);
  useEffect(() => {
    setsafeProgress(Math.min(100, Math.max(0, progress)));
  }, []);

  useEffect(() => {
    if (safeProgress < 100) {
      const int = setInterval(() => {
        setsafeProgress((prev) => prev + 20);
      }, 3000);
      return () => clearInterval(int);
    }
  }, [safeProgress]);

  return (
    <div
      className="outer"
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow={safeProgress}
    >
      <div className="inner" style={{ width: `${safeProgress}%` }}>
        {safeProgress}%
      </div>
    </div>
  );
};
