import { type FC } from "react";
import type { ContainerProps } from "../types/ComponentsType";

const Container: FC<ContainerProps> = ({
  children,
  className = "",
  ...rest
}) => {
  return (
    <div className={`${className} container mx-auto  `} {...rest}>
      {children}
    </div>
  );
};

export default Container;
