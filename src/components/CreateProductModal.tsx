import React from 'react';
import { DaModal } from './ui/modal/DaModal';
import { DaModalHeader } from './composite';
import { CreateProductDetailsStep } from './create-product-modal/CreateProductDetailsStep';
import { useCreateProductModal } from './create-product-modal/useCreateProductModal';
import type { CreateProductModalProps } from './create-product-modal/types';

export const CreateProductModal: React.FC<CreateProductModalProps> = (props) => {
  const { isOpen, onClose } = props;
  const model = useCreateProductModal(props);

  return (
    <DaModal
      open={isOpen}
      onClose={onClose}
      labelledBy="create-product-title"
      showClose={false}
      size="lg"
      className="max-w-xl rounded-2xl p-0 max-h-[92vh] overflow-y-auto"
    >
      <DaModalHeader
        title="Create New Digital Product"
        titleId="create-product-title"
        onClose={onClose}
        closeLabel="Close create product dialog"
        className="px-6 py-4"
      />
      <div className="p-6">
        <CreateProductDetailsStep model={model} />
      </div>
    </DaModal>
  );
};
