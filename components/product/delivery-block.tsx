import { TruckIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { strings } from 'lib/constants/strings.fr';

export function DeliveryBlock() {
  return (
    <div className="mt-6 border-t border-neutral-200 pt-6">
      <p className="mb-3 text-sm font-bold uppercase tracking-wide text-dark-900">
        {strings.deliveryTitle}
      </p>
      <ul className="space-y-2.5">
        <li className="flex items-start gap-2.5 text-sm text-dark-600">
          <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-dark-400" />
          <span>{strings.deliveryStandard}</span>
        </li>
        <li className="flex items-start gap-2.5 text-sm text-dark-600">
          <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-dark-400" />
          <span>{strings.deliveryExpress}</span>
        </li>
        <li className="flex items-start gap-2.5 text-sm text-dark-600">
          <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-dark-400" />
          <span>{strings.deliveryCertified}</span>
        </li>
      </ul>
    </div>
  );
}
