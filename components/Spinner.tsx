
import React from 'react';
import { MagicWandIcon } from './Icons';

const messages = [
  "Styling your new look...",
  "Mixing and matching...",
  "Tailoring the perfect fit...",
  "Almost ready for the runway...",
  "Adding the finishing touches...",
];

export const Spinner: React.FC = () => {
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = messages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % messages.length;
                return messages[nextIndex];
            });
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center text-gray-600">
      <MagicWandIcon />
      <p className="mt-4 text-lg font-semibold transition-opacity duration-500">{message}</p>
      <p className="text-sm text-gray-500 mt-1">This may take a moment.</p>
    </div>
  );
};
