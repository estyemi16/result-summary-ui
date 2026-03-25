import ListItem from "./ListItem";
import TitleText from "../../components/TitleText";
import Button from "../../components/Button";

const Summary = () => {
  return (
    <div className="flex flex-col justify-between p-6 md:p-8 w-full">
      {/* Top Section */}
      <div className="space-y-6">
        <TitleText text="Summary" weight="font-bold" size="text-lg" />
        {/* List Items */}
        <div className="space-y-4">
          <ListItem title="Reaction" iconName={"flash"} score={"80"} />
          <ListItem title="Memory" iconName={"brain"} score={"92"} />
          <ListItem title="Verbal" iconName={"chat-remove"} score={"61"} />
          <ListItem title="Visual" iconName={"eye-empty"} score={"73"} />
        </div>
      </div>
      {/* Button */}
      <Button
        borderRadius="rounded-full"
        bg="bg-[#303b5a]"
        className="w-full text-white flex justify-center mt-6 cursor-pointer transition-all duration-300 hover:bg-gradient-to-b from-[#7857ff] to-[#2e2be9] hover:scale-[1.03] active:scale-[0.97]"
        text="Continue"
      />
    </div>
  );
};

export default Summary;
