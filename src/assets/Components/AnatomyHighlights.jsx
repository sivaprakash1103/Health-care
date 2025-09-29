import anatomyImage from '../imgs/images.jpg'; // Make sure this image exists in your assets folder

export default function AnatomyHighlight() {
  return (
    <div className="relative w-full max-w-md bg-white p-4 rounded-2xl shadow-md">
    
      <div className="absolute top-4 right-4 text-gray-400 cursor-pointer">
        🔍
      </div>

     
      <img
        src={anatomyImage}
        alt="Human Anatomy"
        className="w-full object-contain"
      />

   
      <div className="absolute top-20 right-2 bg-blue-600 text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-2">
        ❤️ Healthily Heart
      </div>

      
      <div className="absolute bottom-20 left-0 bg-cyan-400 text-white text-sm px-3 py-1 rounded-full shadow-lg flex items-center gap-2">
        ⚡ Healthily Leg
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-400">
        ⬍
      </div>
    </div>
  );
}
