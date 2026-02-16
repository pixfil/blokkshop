"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto my-4 flex max-w-xl flex-col rounded border border-neutral-200 bg-white p-8 md:p-12">
      <h2 className="font-heading text-xl font-bold">Oups !</h2>
      <p className="my-2 text-dark-500">
        Un problème est survenu. Veuillez réessayer.
      </p>
      <button
        className="mx-auto mt-4 flex w-full items-center justify-center rounded bg-yellow-electric p-4 tracking-wide text-dark-900 hover:opacity-90"
        onClick={() => reset()}
      >
        Réessayer
      </button>
    </div>
  );
}
