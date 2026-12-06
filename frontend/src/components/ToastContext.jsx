import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import './Toast.css';

const initialState = [];

const toastReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now() + Math.random(), ...action.payload }];
    case 'REMOVE':
      return state.filter((t) => t.id !== action.payload);
    default:
      return state;
  }
};

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, dispatch] = useReducer(toastReducer, initialState);

  const addToast = useCallback((message, type = 'success') => {
    dispatch({ type: 'ADD', payload: { message, type } });
  }, []);

  const removeToast = useCallback((id) => {
    dispatch({ type: 'REMOVE', payload: id });
  }, []);

  const showSuccess = useCallback((msg) => addToast(msg, 'success'), [addToast]);
  const showError = useCallback((msg) => addToast(msg, 'error'), [addToast]);
  const showInfo = useCallback((msg) => addToast(msg, 'info'), [addToast]);

  const iconByType = {
    success: <FaCheckCircle className="toast-icon" />,
    error: <FaExclamationCircle className="toast-icon" />,
    info: <FaExclamationCircle className="toast-icon" />,
  };

  return (
    <ToastContext.Provider value={{ showSuccess, showError, showInfo, addToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast toast-${toast.type}`}
            role="status"
            aria-live="polite"
          >
            {iconByType[toast.type]}
            <p>{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <FaTimes />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};