import "./styles/theme.css";
import "./styles/global.css";
import { TaskContextProvider } from "./contexts/TaskContext/provider";
import Router from "./Router";

export function App() {
  return (
    <TaskContextProvider>
      <Router />
    </TaskContextProvider>
  );
}

export default App;
