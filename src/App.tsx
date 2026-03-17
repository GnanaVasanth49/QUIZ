import ApplicationShell from "@/components/ApplicationShell/ApplicationShell";
import { ApplicationShellProvider } from "@/contexts/ApplicationShellContext";
import Quiz from './Quiz';

function App() {
  const quizId = 'my'; // Example quiz ID, replace with dynamic ID if needed

  return (
    <div className="App">
      <ApplicationShellProvider>
        <ApplicationShell />
      </ApplicationShellProvider>
      {/* <Quiz quizId={quizId} /> */}
    </div>
  );
}

export default App;
