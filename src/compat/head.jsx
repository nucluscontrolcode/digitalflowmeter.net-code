import React from "react";
import Head from "next/head";

function normalizeChildren(children) {
  return React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    if (
      child.type === "script" &&
      typeof child.props.children === "string" &&
      !child.props.dangerouslySetInnerHTML
    ) {
      const { children: scriptText, ...restProps } = child.props;
      return (
        <script
          {...restProps}
          dangerouslySetInnerHTML={{ __html: scriptText }}
        />
      );
    }
    return child;
  });
}

export function Helmet({ children }) {
  return <Head>{normalizeChildren(children)}</Head>;
}
