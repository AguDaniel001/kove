import { Image as ImageIcon, Upload } from "lucide-react";
import { DaButton, DaText } from "../../ui";
import type { CreateProductModalModel } from "../CreateProductModalModel";

export function ProductCoverFields({ model }: { model: CreateProductModalModel }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="font-semibold text-neutral-800 flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-neutral-500" />
          <span>Cover image <span className="font-normal text-neutral-400">(optional)</span></span>
        </label>
        {model.coverFileName && <DaText variant="metaSm" className="text-emerald-700">{model.coverFileName}</DaText>}
      </div>
      <input type="file" ref={model.coverInputRef} onChange={model.handleCoverFileChange} accept="image/*" className="hidden" />
      <div className="flex items-center gap-3">
        <img src={model.coverImage} alt="Cover preview" className="w-12 h-12 rounded-lg object-cover border border-border bg-neutral-100 shrink-0" />
        <DaButton variant="secondary" size="sm" type="button" onClick={() => model.coverInputRef.current?.click()} className="px-3 py-1.5 rounded-lg text-xs">
          <Upload className="w-3 h-3" />Choose image
        </DaButton>
      </div>
    </div>
  );
}
