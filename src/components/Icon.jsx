const Icon = ({ type, className, iconName, color, size }) => {
  return (
    <>
      <span
        className={`
            ${type ? type : "po"} 
            ${className ? className : ""}
            ${type}-${iconName ? iconName : ""}
            ${color ? color : "text-[#f1b3b4]"}'}
            ${size ? size : ""}
            `}
      ></span>
    </>
  );
};

export default Icon;
