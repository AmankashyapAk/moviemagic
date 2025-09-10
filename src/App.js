import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Tailwind CSS Test
        </h1>
        
        {/* Test Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-blue-600 mb-3">Card 1</h2>
            <p className="text-gray-600">This is a test card with Tailwind styling.</p>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-md p-6 text-white">
            <h2 className="text-xl font-semibold mb-3">Card 2</h2>
            <p>Gradient background with white text.</p>
          </div>
          
          <div className="bg-green-100 border-l-4 border-green-500 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800 mb-3">Card 3</h2>
            <p className="text-green-700">Success-style card with border.</p>
          </div>
        </div>
        
        {/* Test Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Primary Button
          </button>
          <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
            Secondary Button
          </button>
          <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
            Success Button
          </button>
        </div>
        
        {/* Test Typography */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Typography Test</h2>
          <p className="text-lg text-gray-600 mb-2">Large paragraph text</p>
          <p className="text-base text-gray-500 mb-2">Regular paragraph text</p>
          <p className="text-sm text-gray-400">Small paragraph text</p>
          <code className="bg-gray-100 text-red-600 px-2 py-1 rounded text-sm">
            Inline code example
          </code>
        </div>
      </div>
    </div>
  );
}

export default App;
