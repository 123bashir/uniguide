import { useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import './Toast.css';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    if (!onClose) return undefined;
    const timer = window.setTimeout(onClose, 4000);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast toast-${type}`} role="status" aria-live="polite">
      <span className="toast-icon">
        {type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
      </span>
      <p>{message}</p>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Dismiss notification">
          <FaTimes />
        </button>
      )}
    </div>
  );
};

export default Toast;
