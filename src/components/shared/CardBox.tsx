
import React, { useContext } from "react";
import { CustomizerContext } from "src/context/CustomizerContext";
import { Card } from "../ui/card";

interface MyAppProps {
  children: React.ReactNode;
  className?: string;
}
const CardBox: React.FC<MyAppProps> = ({ children, className }) => {
  const { isCardShadow, isBorderRadius } =
    useContext(CustomizerContext);
  return (
    <Card
      className={`card no-inset no-ring bg-white dark:bg-darkgray ${className} ${
        isCardShadow
          ? "dark:shadow-dark-md shadow-md border-none! dark:border-none!"
          : "shadow-none border border-ld"
      } `}
      style={{
        borderRadius: `${isBorderRadius}px`,
      }}
    >
      {children}
    </Card>
  );
};

export default CardBox;
