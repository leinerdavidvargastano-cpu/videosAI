import React from "react";
import { sans } from "../fonts";

type Props = {
  title: string;
  status: string;
  avatar: React.ReactNode;
  online: boolean;
  screen: string;
  children: React.ReactNode;
};

// Phone mockup: a frame with a chat header and a column of bubbles.
export const Phone: React.FC<Props> = ({
  title,
  status,
  avatar,
  online,
  screen,
  children,
}) => {
  return (
    <div
      style={{
        width: 720,
        height: 1240,
        borderRadius: 84,
        background: "#111314",
        padding: 18,
        boxShadow: "0 60px 120px rgba(0,0,0,0.45)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 66,
          background: screen,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          fontFamily: sans,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "70px 36px 28px",
            background: "rgba(255,255,255,0.92)",
            borderBottom: "2px solid rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 42,
              background: online ? "#0E5A5F" : "#9AA3A6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              overflow: "hidden",
            }}
          >
            {avatar}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 36, fontWeight: 700, color: "#151A1B" }}>
              {title}
            </div>
            <div
              style={{
                fontSize: 26,
                color: online ? "#1E8A5A" : "#7A8386",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  background: online ? "#22B573" : "#B5BCBE",
                }}
              />
              {status}
            </div>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            gap: 22,
            padding: "30px 30px 44px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
