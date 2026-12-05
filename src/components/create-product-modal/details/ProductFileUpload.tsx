import { CheckCircle2, Trash2, Upload } from "lucide-react";
import { DaButton, DaText } from "../../ui";
import type { CreateProductModalModel } from "../CreateProductModalModel";

export function ProductFileUpload({ model }: { model: CreateProductModalModel }) {
  return (
    <div className="space-y-1.5">
      <label className="font-semibold text-neutral-800 flex items-center gap-1.5">
        <Upload className="w-3.5 h-3.5 text-primary" />
        <span>Product file</span>
      </label>

      <input
        type="file"
        ref={model.fileInputRef}
        onChange={model.handleProductFileChange}
        accept={model.getAcceptTypes()}
        className="hidden"
      />

      {!model.uploadedFile ? (
        <button
          type="button"
          onClick={() => model.fileInputRef.current?.click()}
          className="w-full border-2 border-dashed border-neutral-300 hover:border-primary rounded-xl p-4 text-center cursor-pointer transition-all bg-notice hover:bg-primary-muted"
        >
          <div className="w-9 h-9 rounded-full bg-white shadow-xs border border-border flex items-center justify-center mx-auto mb-2 text-primary">
            <model.IconComponent className="w-5 h-5" />
          </div>
          <DaText variant="bodyStrong" className="text-text-primary">
            Choose {model.format} file
          </DaText>
          <DaText variant="bodySmall" className="text-neutral-500 mt-1">
            Up to 2.5 GB
          </DaText>
        </button>
      ) : (
        <div className="p-3 bg-primary-muted border border-emerald-200 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center text-primary shadow-2xs shrink-0">
              <CheckCircle2 className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <DaText variant="bodyStrong" className="text-text-primary truncate">
                {model.uploadedFile.name}
              </DaText>
              <DaText variant="metaSm" className="text-primary">
                {model.uploadedFile.size} · Ready
              </DaText>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <DaButton
              variant="link"
              size="none"
              type="button"
              onClick={() => model.fileInputRef.current?.click()}
              className="text-[11px] px-2 py-1"
            >
              Change
            </DaButton>
            <DaButton
              variant="ghost"
              size="none"
              type="button"
              onClick={model.handleRemoveFile}
              className="p-1.5 text-neutral-400 hover:text-red-600 rounded-lg"
              ariaLabel="Remove file"
              title="Remove file"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </DaButton>
          </div>
        </div>
      )}
    </div>
  );
}
