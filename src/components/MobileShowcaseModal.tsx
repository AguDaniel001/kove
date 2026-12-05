import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { Product } from '../types';
import { Inline, Stack } from '@/layout';
import { DaButton, DaText } from './ui';
import { DaModal } from './ui/modal/DaModal';
import { DaModalHeader } from './composite';
import { MobileShowcasePhones } from './mobile-showcase/MobileShowcasePhones';

interface MobileShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
}

export const MobileShowcaseModal: React.FC<MobileShowcaseModalProps> = ({
  isOpen,
  onClose,
  products
}) => {
  const [activeScreen, setActiveScreen] = useState<'all' | 'landing' | 'marketplace' | 'earnings'>('all');

  return (
    <DaModal
      open={isOpen}
      onClose={onClose}
      labelledBy="mobile-showcase-title"
      showClose={false}
      size="lg"
      overlayClassName="bg-neutral-900/80 backdrop-blur-md"
      className="my-auto max-w-6xl rounded-3xl border border-neutral-800 bg-cta p-0 text-white"
    >
      <DaModalHeader
        title="Mobile Showcase"
        titleId="mobile-showcase-title"
        iconNode={<Smartphone className="h-5 w-5 text-emerald-400" />}
        tone="emerald"
        variant="dark"
        onClose={onClose}
        closeLabel="Close mobile showcase"
        className="px-6 py-4"
      />
      <Stack gap="lg" className="p-6 sm:p-8">
          <Inline justify="end" gap="md" className="hidden gap-3 sm:flex">
            <Inline gap="xs" className="hidden sm:flex bg-neutral-800 p-1 rounded-xl text-xs">
              <DaButton
                variant={activeScreen === 'all' ? 'tabActive' : 'tab'}
                size="xs"
                onClick={() => setActiveScreen('all')}
                className={`px-3 py-1 rounded-lg ${activeScreen === 'all' ? 'text-text-primary' : 'text-neutral-300 hover:bg-neutral-700 hover:text-white'}`}
              >
                All
              </DaButton>
              <DaButton
                variant={activeScreen === 'landing' ? 'tabActive' : 'tab'}
                size="xs"
                onClick={() => setActiveScreen('landing')}
                className={`px-3 py-1 rounded-lg ${activeScreen === 'landing' ? 'text-text-primary' : 'text-neutral-300 hover:bg-neutral-700 hover:text-white'}`}
              >
                Landing
              </DaButton>
              <DaButton
                variant={activeScreen === 'marketplace' ? 'tabActive' : 'tab'}
                size="xs"
                onClick={() => setActiveScreen('marketplace')}
                className={`px-3 py-1 rounded-lg ${activeScreen === 'marketplace' ? 'text-text-primary' : 'text-neutral-300 hover:bg-neutral-700 hover:text-white'}`}
              >
                Marketplace
              </DaButton>
              <DaButton
                variant={activeScreen === 'earnings' ? 'tabActive' : 'tab'}
                size="xs"
                onClick={() => setActiveScreen('earnings')}
                className={`px-3 py-1 rounded-lg ${activeScreen === 'earnings' ? 'text-text-primary' : 'text-neutral-300 hover:bg-neutral-700 hover:text-white'}`}
              >
                Earnings
              </DaButton>
            </Inline>

          </Inline>
        <MobileShowcasePhones products={products} activeScreen={activeScreen} />
      </Stack>
    </DaModal>
  );
};
