import React from "react";
import Quiz from "./Quiz";
import AddQuestion from "./AddQuestion";

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 space-y-8 p-4">
      <Quiz />
      <div className="w-full max-w-xl">
        <AddQuestion />
      </div>
    </div>
  );
}

export default App;
