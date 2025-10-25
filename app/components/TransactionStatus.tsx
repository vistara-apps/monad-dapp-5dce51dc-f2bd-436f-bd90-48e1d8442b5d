'use client';

import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';

interface TransactionStatusProps {
  status: 'pending' | 'confirmed' | 'instant' | 'error';
  hash?: string;
  message?: string;
}

export function TransactionStatus({ status, hash, message }: TransactionStatusProps) {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: <ClockIcon className="w-6 h-6" />,
          color: 'text-yellow-400',
          bg: 'bg-yellow-900/20',
          border: 'border-yellow-500',
          text: 'Transaction Pending',
        };
      case 'confirmed':
        return {
          icon: <CheckCircleIcon className="w-6 h-6" />,
          color: 'text-green-400',
          bg: 'bg-green-900/20',
          border: 'border-green-500',
          text: 'Transaction Confirmed',
        };
      case 'instant':
        return {
          icon: <CheckCircleIcon className="w-6 h-6" />,
          color: 'text-purple-400',
          bg: 'bg-purple-900/20',
          border: 'border-purple-500',
          text: 'Instant Finality',
        };
      case 'error':
        return {
          icon: <ExclamationCircleIcon className="w-6 h-6" />,
          color: 'text-red-400',
          bg: 'bg-red-900/20',
          border: 'border-red-500',
          text: 'Transaction Failed',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className={`${config.bg} border-2 ${config.border} rounded-lg p-4`}>
      <div className="flex items-center gap-3">
        <div className={config.color}>{config.icon}</div>
        <div className="flex-1">
          <h4 className={`font-semibold ${config.color}`}>{config.text}</h4>
          {message && <p className="text-sm text-gray-400 mt-1">{message}</p>}
          {hash && (
            <a
              href={`https://explorer.monad.xyz/tx/${hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-purple-400 hover:text-purple-300 mt-1 inline-block"
            >
              View on Explorer →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
