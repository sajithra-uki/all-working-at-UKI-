import React from "react";
import { ArrowDown } from "lucide-react";

const SkipButton = () => {
  const skipToContent = () => {
    const mainContent = document.getElementById("main-content");
    if (mainContent) {
      mainContent.scrollIntoView({ behavior: "smooth" });
      mainContent.focus();
    }
  };

  return (
    <button
      onClick={skipToContent}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-green-500 focus:text-white focus:rounded-md focus:shadow-lg"
    >
      Skip to main content
      <ArrowDown className="inline-block ml-2 w-4 h-4" />
    </button>
  );
};

export default SkipButton;
