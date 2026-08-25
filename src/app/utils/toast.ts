// src/utils/toastUtils.js
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Success Toast
export const toastifySuccess = (message: string) => {
  toast.success(message, {
    position: "top-center",
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    hideProgressBar: true,
    closeOnClick: true,
    closeButton: true,
    className:
      "success-toast bg-emerald-50  from-emerald-400 to-emerald-500 shadow-lg border-emerald-300 text-emerald-900 pointer-events-auto",
  });
};

// Warning Toast
export const toastifyWarning = (message: string) => {
  toast.warn(message, {
    position: "top-center",
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    hideProgressBar: true,
    closeOnClick: true,
    className:
      " warning-toast bg-amber-50 border-amber-300 text-amber-900 from-amber-400 to-amber-500 shadown-lg ",
  });
};

// Error Toast
export const toastifyError = (message: string) => {
  toast.error(message, {
    position: "top-center",
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    hideProgressBar: true,
    closeOnClick: true,
    className:
      " error-toast bg-red-50 border-red-300 text-red-900 shadown-lg border border-red-600 px-4 from-red-400 to-red-500",
  });
};

// Info Toast
export const toastInfo = (message: string) => {
  toast.info(message, {
    position: "top-center",
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    hideProgressBar: true,
    closeOnClick: true,
    className:
      " shadown-lg bg-blue-50 border-blue-300 text-blue-900 from-blue-400 to-blue-500 ",
  });
};
