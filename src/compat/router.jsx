import React from "react";
import NextLink from "next/link";

export function Link({ to, children, ...rest }) {
  return (
    <NextLink href={to || "/"} {...rest}>
      {children}
    </NextLink>
  );
}
