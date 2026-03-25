import Icon from "../../components/Icon";
import TitleText from "../../components/TitleText";
import Box from "../../components/Box";
import DescriptionText from "../../components/DescriptionText";

const colorMap = {
  Reaction: {
    text: "text-[#ff5757]",
    bg: "bg-[#ff575712]",
  },
  Memory: {
    text: "text-[#ffb01f]",
    bg: "bg-[#ffb01f12]",
  },
  Verbal: {
    text: "text-[#00bd91]",
    bg: "bg-[#00bd9112]",
  },
  Visual: {
    text: "text-[#1125d4]",
    bg: "bg-[#1125d412]",
  },
};

const ListItem = ({ iconName, score, title }) => {
  const colors = colorMap[title] || {
    text: "text-gray-600",
    bg: "bg-gray-100",
  };

  return (
    <Box
      borderRadius="rounded-[12px]"
      className={`w-full ${colors.bg} transition-all duration-300 hover:scale-[1.02] hover:shadow-md cursor-pointer`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon type="po" iconName={iconName} className={`${colors.text}`} />

          <TitleText
            text={title}
            color={colors.text}
            weight="font-bold"
            size="text-[17px]"
          />
        </div>

        <div className="flex items-center gap-3">
          <DescriptionText
            text={score}
            color="text-gray-600"
            weight="font-bold"
            size="text-[17px]"
          />

          <span>/</span>

          <DescriptionText
            text="100"
            color="text-gray-600"
            weight="font-normal"
            size="text-[17px]"
          />
        </div>
      </div>
    </Box>
  );
};

export default ListItem;
