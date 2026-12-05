import type { ProductCategory } from "../../../types";
import { DaInput, DaSelect } from "../../ui";
import type { CreateProductModalModel } from "../CreateProductModalModel";

export function ProductFormatFields({ model }: { model: CreateProductModalModel }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <DaSelect
          label="Product Format"
          size="sm"
          value={model.format}
          onChange={(event) => {
            model.setFormat(event.target.value as typeof model.format);
            model.handleRemoveFile();
          }}
          options={[
            { value: "Course", label: "Online Courses / Video & Film" },
            { value: "Music", label: "Music & Audio" },
            { value: "eBook", label: "eBook / Digital Publication" },
            { value: "Templates", label: "Templates" },
            { value: "Software", label: "Software / Tools" },
            { value: "Event Ticket", label: "Event Ticket / Pass" },
          ]}
        />
        <DaSelect
          label="Marketplace Category"
          size="sm"
          value={model.category}
          onChange={(event) => model.setCategory(event.target.value as ProductCategory)}
          options={[
            { value: "Online Courses / Video & Film", label: "Online courses & video" },
            { value: "Music & Audio", label: "Music & Audio" },
            { value: "eBooks", label: "eBooks" },
            { value: "Templates", label: "Templates" },
            { value: "Software", label: "Software" },
            { value: "Design", label: "Design" },
            { value: "Marketing", label: "Marketing" },
          ]}
        />
      </div>

      <DaInput
        label="Product Title"
        type="text"
        required
        size="sm"
        value={model.title}
        onChange={(event) => model.setTitle(event.target.value)}
        placeholder="e.g. The Content Creator Toolkit or Lagos Soundscapes"
      />
    </>
  );
}
