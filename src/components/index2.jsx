import index2 from "./components/index2";

function App() {
  return (
    <div className="flex justify-center flex-col items-center">
      <h1 className="text-9xl text-center font-extralight text-blue-700 bg-red-300">
        Hello Tailwind
      </h1>

      <button
        type="button"
        className="
          bg-blue-600 py-6 px-16
          text-white text-2xl font-extrabold
          m-5 rounded-2xl border-[10px] border-amber-400
          shadow-lg/50 shadow-indigo-600
          drop-shadow-xl drop-shadow-emerald-500
          hover:bg-blue-800 hover:border-red-600
          hover:scale-50 transition-all duration-1000"
      >Click</button>

      <div className="w-full">
        <index2 />
      </div>
    </div>
  );
}

export default App;