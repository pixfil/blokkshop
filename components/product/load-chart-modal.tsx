'use client';

import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { Fragment, useState } from 'react';
import type { LoadChart } from 'lib/constants/load-charts';

export function LoadChartModal({ chart }: { chart: LoadChart }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="cursor-pointer text-sm font-medium text-yellow-700 underline underline-offset-2 hover:text-yellow-800"
      >
        Tableau de charges ({chart.norm})
      </button>

      <Transition show={isOpen} as={Fragment}>
        <Dialog onClose={() => setIsOpen(false)} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
          </Transition.Child>

          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="relative mx-auto w-full max-w-2xl overflow-hidden bg-white shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
                  <div>
                    <Dialog.Title className="font-heading text-lg font-bold text-dark-900">
                      {chart.title}
                    </Dialog.Title>
                    <p className="text-xs text-dark-400">
                      Norme {chart.norm} &mdash; CMU en {chart.unit}
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="cursor-pointer p-1 text-dark-400 transition-colors hover:text-dark-900"
                    aria-label="Fermer"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Table */}
                <div className="max-h-[60vh] overflow-auto px-6 py-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2 border-dark-900">
                        {chart.columns.map((col) => (
                          <th
                            key={col}
                            className="px-2 py-2 text-left text-xs font-bold uppercase tracking-wide text-dark-600"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {chart.data.map((row, i) => (
                        <tr
                          key={row.diameter}
                          className={i % 2 === 0 ? 'bg-neutral-50' : 'bg-white'}
                        >
                          <td className="px-2 py-2 font-medium text-dark-900">
                            {row.diameter}
                          </td>
                          <td className="px-2 py-2 font-mono tabular-nums">
                            {row.vertical}
                          </td>
                          <td className="px-2 py-2 font-mono tabular-nums">
                            {row.angle45}
                          </td>
                          <td className="px-2 py-2 font-mono tabular-nums">
                            {row.angle60}
                          </td>
                          <td className="px-2 py-2 font-mono tabular-nums font-bold text-yellow-700">
                            {row.basket}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Sling angle diagram (SVG) */}
                  <div className="mt-6 flex justify-center">
                    <svg
                      viewBox="0 0 200 120"
                      className="h-24 w-48 text-dark-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      {/* Hook point */}
                      <circle cx="100" cy="10" r="4" fill="currentColor" />
                      {/* Vertical line */}
                      <line x1="100" y1="14" x2="100" y2="100" strokeDasharray="4 2" opacity="0.3" />
                      {/* Sling legs */}
                      <line x1="100" y1="14" x2="50" y2="100" strokeWidth="2" />
                      <line x1="100" y1="14" x2="150" y2="100" strokeWidth="2" />
                      {/* Load bar */}
                      <line x1="40" y1="100" x2="160" y2="100" strokeWidth="2.5" />
                      {/* Angle arc */}
                      <path d="M 100 40 A 26 26 0 0 1 120 56" strokeWidth="1" />
                      {/* Angle label */}
                      <text x="124" y="52" fontSize="10" fill="currentColor" stroke="none">
                        α
                      </text>
                      {/* Labels */}
                      <text x="100" y="116" fontSize="8" fill="currentColor" stroke="none" textAnchor="middle">
                        Charge
                      </text>
                    </svg>
                  </div>
                </div>

                {/* Warning */}
                <div className="border-t border-neutral-200 bg-amber-50 px-6 py-3">
                  <div className="flex items-start gap-2">
                    <ExclamationTriangleIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <p className="text-xs leading-relaxed text-amber-800">
                      {chart.warning}
                    </p>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
