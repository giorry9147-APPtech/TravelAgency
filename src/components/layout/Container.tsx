import React from "react";
import type { ContainerSize } from "../../types/layout";

type ContainerProps = {
  children: React.ReactNode;
  size?: ContainerSize;
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
};

const maxWidths: Record<ContainerSize, string> = {
  sm: "720px",
  md: "960px",
  lg: "var(--container-max)",
  full: "100%",
};

export function Container({
  children,
  size = "lg",
  className,
  as: Tag = "div",
  style,
}: ContainerProps) {
  return (
    <Tag
      className={className}
      style={{
        width: "100%",
        maxWidth: maxWidths[size],
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: "var(--container-pad-x)",
        paddingRight: "var(--container-pad-x)",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
