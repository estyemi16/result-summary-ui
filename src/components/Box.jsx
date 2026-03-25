const Box = ({ borderRadius, className, children, padding, ...rest }) => {
  return (
    <>
      <div
        className={`${borderRadius ? borderRadius : ""} ${className ? className : ""} ${padding ? padding : "py-2.5 px-3.5"}`}
        {...rest}
      >
        {children}
      </div>
    </>
  );
};

export default Box;
