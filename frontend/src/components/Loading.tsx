import type { FC } from "react";
import "./Loading.css";

export const Loading: FC<{ message?: string }> = ({
  message = "Loading...",
}) => {
  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>{message}</p>
    </div>
  );
};

export const Skeleton: FC<{
  width?: string;
  height?: string;
  count?: number;
}> = ({ width = "100%", height = "20px", count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton" style={{ width, height }}></div>
      ))}
    </>
  );
};
