import { useState } from 'react';
import { askAi } from './lib/ai';

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setPrompt(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const response = await askAi(prompt);
    setResponse(response);
    setPrompt("");
    setIsLoading(false);
  };

  return (
    
    <div className="bg-white h-screen flex flex-col items-center justify-center">
      {/* Input Field */}
      <h1 className="text-3xl font-bold mb-6 text-blue-600 animate-move-x">Bible Generator</h1>
      <input
        type="text"
        value={prompt}
        onChange={handleInputChange}
        className="p-3 mb-4 w-80 border-2 border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300 placeholder-gray-500"
        placeholder="Enter your prompt..."
      />

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        className="p-3 mb-4 w-80 bg-blue-500 text-white rounded-lg hover:bg-blue-400 border-2 border-blue-700 hover:border-blue-500 transition-all duration-300"
      >
        {isLoading ? "Generating..." : "Submit"}
      </button>

      {/* Display Prompt (for debugging or user feedback) */}
      <p className="text-center text-gray-600">{prompt}</p>

      {/* Response Paragraph */}
      <p
        className="
          max-w-xl 
          w-full 
          p-4 
          border-2 
          border-blue-500 
          rounded-lg 
          bg-white 
          shadow-lg 
          text-center
          break-words
          mt-4
          text-gray-800
        "
      >
        {response}
      </p>
    </div>
  );
}
