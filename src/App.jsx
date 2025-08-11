import { useState } from "react";
import DarkModeToggle from "./components/DarkModeToggle";
import Input from "./components/Input";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={
        darkMode ? "dark min-h-screen bg-gray-900" : "min-h-screen bg-gray-100"
      }
    >
      <div className="flex justify-end p-4">
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>

      {/* pass darkMode into Input, which in turn passes it to TaskList */}
      <div className="p-4">
        <Input darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;
