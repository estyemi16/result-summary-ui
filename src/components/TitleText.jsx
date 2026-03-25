const TitleText = (props) => {
  const { text, color, bg, size, weight, align, className } = props;
  return (
    <>
      <h3
        className={`
                ${color ? color : "text-gray-700"} 
                ${bg ? bg : ""} 
                ${size ? size : "text-base"} 
                ${weight ? weight : "font-normal"}
                ${align ? align : "text-left"}
                ${className ? className : ""}
                `}
      >
        {text}
      </h3>
    </>
  );
};

export default TitleText;
