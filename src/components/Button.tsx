import type { FC } from "react";
import type { ButtonProps, ButtonTypes } from "../types/ComponentsType";

const variantClasses: Record<ButtonTypes, string> = {
  plain: "bg-gray-200 text-black hover:bg-gray-300 px-4 py-2 rounded",
  outline:
    "border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-4 py-2 rounded",
  primary: "bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded",
};
const Button: FC<ButtonProps> = ({
  children,
  variant = "plain",
  className = "",
  ...rest
}) => {
  return (
    <button className={`${variantClasses[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;
