const TestTailwind = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-8">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
            Tailwind CSS Test
          </h1>
          <p className="text-gray-600 text-center mb-6">
            If you see styled components, Tailwind is working!
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Primary Button
              </button>
              <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
                Secondary Button
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              {["Blue", "Green", "Red"].map((color) => (
                <div
                  key={color}
                  className={`h-24 rounded-lg flex items-center justify-center text-white font-semibold
                    ${color === "Blue" ? "bg-blue-500" : ""}
                    ${color === "Green" ? "bg-green-500" : ""}
                    ${color === "Red" ? "bg-red-500" : ""}
                  `}
                >
                  {color}
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800 text-sm">
                💡 <strong>Tip:</strong> If you don't see colors and rounded
                corners, Tailwind CSS is not loading properly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestTailwind;
