function Test() {
  return (
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-8">
      <div class="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 class="text-3xl font-bold text-center text-blue-600 mb-4">
          ✅ CDN Tailwind is Working!
        </h1>
        <div class="space-y-4">
          <button class="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Test Button
          </button>
          <div class="grid grid-cols-3 gap-4">
            <div class="h-20 bg-red-500 rounded-lg"></div>
            <div class="h-20 bg-green-500 rounded-lg"></div>
            <div class="h-20 bg-blue-500 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Test;
