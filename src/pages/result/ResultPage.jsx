import ResultCard from "./ResultCard";
import Summary from "./Summary";

const ResultPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="flex flex-col md:grid md:grid-cols-2 bg-white rounded-[30px] overflow-hidden max-w-2xl w-full shadow-lg transition-all duration-300">
        <ResultCard />
        <Summary />
      </div>
    </div>
  );
};

export default ResultPage;
