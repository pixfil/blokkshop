import { toast } from "sonner";

export function showCartToast(productTitle: string) {
  toast.custom(
    (id) => (
      <div className="flex w-[360px] items-center gap-3 rounded border border-yellow-electric bg-yellow-electric px-4 py-3 shadow-lg">
        <svg
          className="h-5 w-5 shrink-0 text-dark-900"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-dark-900">{productTitle}</p>
          <p className="text-xs text-dark-900/70">Ajouté à votre panier</p>
        </div>
        <button
          onClick={() => toast.dismiss(id)}
          className="shrink-0 cursor-pointer text-dark-900/50 transition-colors hover:text-dark-900"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    ),
    { duration: 3000 },
  );
}
