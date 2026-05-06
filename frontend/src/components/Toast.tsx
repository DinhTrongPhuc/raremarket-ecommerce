import toast, { Toaster } from "react-hot-toast";

export const Toast = Toaster;

export const showSuccess = (message: string) => {
  toast.success(message);
};

export const showError = (message: string) => {
  toast.error(message);
};

export const showInfo = (message: string) => {
  toast(<span>Info: {message}</span>);
};
