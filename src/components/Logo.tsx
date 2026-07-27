import React from "react";

// Edrolo mark, bottom-left, per the reference video (the older templates
// placed this bottom-right -- moved to match what production actually uses).
export const Logo: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: 84,
        height: 84,
        backgroundColor: "#45BB48",
        borderRadius: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        viewBox="0 0 189.1 189.1"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "52%", height: "52%", fill: "white" }}
      >
        <path d="M189.1,0v53.58C159.51,53.58,135.52,29.56,135.52,0h53.58Z" />
        <path d="M124.49,69.34h64.61v50.43h-69.34c-13.93,0-26.54-5.64-35.65-14.78-9.14-9.14-14.78-21.75-14.78-35.65V0h50.43v64.61c0,2.59,2.11,4.73,4.73,4.73Z" />
        <path d="M55.15,138.68h133.95v50.43H50.43c-13.93,0-26.54-5.64-35.65-14.78-9.14-9.14-14.78-21.75-14.78-35.65V0h50.43v133.95c0,2.59,2.11,4.73,4.73,4.73Z" />
      </svg>
    </div>
  );
};
