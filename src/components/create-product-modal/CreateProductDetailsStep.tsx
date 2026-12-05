import React from 'react';
import { AlertCircle } from 'lucide-react';
import { DaButton } from '../ui';
import type { CreateProductModalModel } from './CreateProductModalModel';
import { ProductFormatFields } from './details/ProductFormatFields';
import { ProductCoverFields } from './details/ProductCoverFields';
import { ProductPricingFields } from './details/ProductPricingFields';
import { ProductFileUpload } from './details/ProductFileUpload';

interface Props { model: CreateProductModalModel }

export const CreateProductDetailsStep: React.FC<Props> = ({ model }) => (
  <form onSubmit={model.handleCreateProduct} className="space-y-4 text-xs">
    <ProductFormatFields model={model} />
    <ProductFileUpload model={model} />
    <ProductCoverFields model={model} />
    <ProductPricingFields model={model} />

    {model.formError && (
      <div className="p-2.5 bg-red-50 text-red-700 rounded-lg text-xs flex items-center gap-2 border border-red-200">
        <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
        <span>{model.formError}</span>
      </div>
    )}

    <div>
      <label className="font-semibold text-neutral-700 block mb-1">
        Description
      </label>
      <textarea
        rows={2}
        value={model.description}
        onChange={(event) => model.setDescription(event.target.value)}
        placeholder="What's included?"
        className="w-full p-2.5 bg-field border border-border rounded-lg text-xs focus:bg-surface focus:outline-none"
      />
    </div>

    <div className="flex items-center gap-3 pt-2">
      <DaButton
        variant="secondary"
        size="sm"
        type="button"
        onClick={model.onClose}
        className="flex-1 rounded-lg"
      >
        Cancel
      </DaButton>
      <DaButton
        type="submit"
        size="sm"
        className="flex-1 rounded-lg"
      >
        Submit for Review
      </DaButton>
    </div>
  </form>
);
