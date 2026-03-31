import toast from 'react-hot-toast';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export const showToast = {
  success: (message) => 
    toast.custom((t) => (
      <div className="bg-green-500 dark:bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slideUp">
        <CheckCircle size={20} />
        <span>{message}</span>
        <button onClick={() => toast.dismiss(t.id)}>
          <X size={16} />
        </button>
      </div>
    )),
  error: (message) => 
    toast.custom((t) => (
      <div className="bg-red-500 dark:bg-red-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slideUp">
        <AlertCircle size={20} />
        <span>{message}</span>
        <button onClick={() => toast.dismiss(t.id)}>
          <X size={16} />
        </button>
      </div>
    )),
  info: (message) => 
    toast.custom((t) => (
      <div className="bg-blue-500 dark:bg-blue-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slideUp">
        <Info size={20} />
        <span>{message}</span>
        <button onClick={() => toast.dismiss(t.id)}>
          <X size={16} />
        </button>
      </div>
    )),
};

export default showToast;
