import TitleText from "../../components/TitleText";
import DescriptionText from "../../components/DescriptionText";

const ResultCard = () => {
  return (
    <div
      className="bg-gradient-to-b from-[#7857ff] to-[#2e2be9] 
  md:rounded-[30px] rounded-b-[30px] 
  flex flex-col items-center justify-center 
  text-center p-6 md:p-8"
    >
      {/* Title */}
      <TitleText
        text="Your Result"
        color="text-gray-200"
        weight="font-semibold"
        size="text-lg"
        className="mb-6"
      />

      {/* Circular Score */}

      <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-gradient-to-b from-[#4e21ca] to-[#2421ca]/10 flex flex-col items-center justify-center mb-6">
        <h1 className="text-white text-4xl font-bold">76</h1>
        <p className="text-gray-300 text-sm">of 100</p>
      </div>

      {/* Result Text */}
      <TitleText
        text="Great"
        color="text-white"
        weight="font-bold"
        size="text-xl"
        className="mb-2"
      />

      <DescriptionText
        text="You scored higher than 65% of the people who have taken these tests."
        color="text-gray-300"
        size="text-sm"
        align="text-center"
        className={`w-[200px]`}
      />
    </div>
  );
};

export default ResultCard;
