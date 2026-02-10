export default function TestPage() {
  return (
    <div className="p-10 bg-blue-500 text-white font-bold text-4xl">
      <h1>Tailwind Test</h1>
      <p className="mt-4 text-xl">If this is blue with white text, Tailwind is working.</p>
      <div className="w-32 h-32 bg-red-500 mt-4 rounded-lg shadow-xl"></div>
      
      <div className="mt-12 bg-white p-8 rounded-lg shadow prose prose-lg text-gray-900">
        <h2>Typography Plugin Test</h2>
        <p>This is a paragraph looking like a blog post.</p>
      </div>

      <div className="mt-12 p-8 border-2 border-dashed border-gray-300">
        <h2 className="text-2xl font-bold mb-4">Custom Config Test</h2>
        
        <div className="mb-4">
            <p className="mb-2">1. Custom Color 'burnt-sienna' (Should be Orange):</p>
            <div className="w-full h-12 bg-burnt-sienna text-white flex items-center justify-center font-bold rounded">
                I should be ORANGE
            </div>
        </div>

        <div className="mb-4">
            <p className="mb-2">2. Custom Font 'font-display' (Should be Serif/Playfair):</p>
            <p className="font-display text-4xl">
                This should be a Serif Font vs <span className="font-sans text-base">Sans Serif</span>
            </p>
        </div>

        <div>
            <p className="mb-2">3. Custom Spacing 'max-w-reading' (Should be restricted width):</p>
            <div className="max-w-reading bg-gray-200 p-4 mx-auto">
                <p>My max-width should be 1100px (reading width).</p>
            </div>
        </div>
      </div>
    </div>
  );
}
