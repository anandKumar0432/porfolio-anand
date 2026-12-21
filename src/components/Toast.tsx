import { usePortfolio } from '../context/PortfolioContext';

export function ToastStack() {
  const { toasts } = usePortfolio();

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print fixed bottom-4 left-4 right-4 z-50 flex flex-col gap-2 pointer-events-none sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-sm"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto border border-white/15 bg-[#121212]/95 px-4 py-2.5 text-sm text-[#F5F5F5] backdrop-blur-md transition-all duration-200"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
