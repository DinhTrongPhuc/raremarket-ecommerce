import type { NavigateFunction } from "react-router-dom";

let appNavigate: NavigateFunction | null = null;

export const setAppNavigate = (navigate: NavigateFunction | null) => {
  appNavigate = navigate;
};

export const navigateTo = (to: string) => {
  if (appNavigate) {
    appNavigate(to);
  }
};
