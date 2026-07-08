import React from "react";

import AppText from "./common/AppText";

interface Props {
  title: string;
  subtitle: string;
}

const HeaderGreeting = ({
  title,
  subtitle,
}: Props) => {
  return (
    <>
      <AppText
        style={{
          opacity: 0.7,
        }}
      >
        {title}
      </AppText>

      <AppText
        style={{
          fontSize: 22,
          fontWeight: "700",
        }}
      >
        {subtitle}
      </AppText>
    </>
  );
};

export default React.memo(HeaderGreeting);