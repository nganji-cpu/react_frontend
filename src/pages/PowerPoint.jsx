function PowerPoint() {
  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-10 transition-all duration-500">
      
      <h1 className="text-3xl font-bold mb-6 tracking-wide">
        Our PowerPoint Presentation
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-xl text-center
                      hover:shadow-2xl hover:scale-105
                      transition-all duration-500">
        
        <p className="mb-4 text-gray-600">
          Click below to download the presentation file:
        </p>

        <a
          href="/my-presentation.pptx"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 
                     text-white rounded-lg shadow-md
                     hover:scale-105 hover:shadow-lg
                     transition-all duration-300"
        >
          Download PowerPoint File
        </a>

      </div>

    </div>
  );
}

export default PowerPoint;