/**
 * ui/index.ts
 * ─────────────────────────────────────────────────────────────
 * Barrel for every design-system UI primitive.
 *
 *   import { DaButton, DaInput, DaText } from "@/components/ui"
 *
 * Deep imports ("@/components/ui/button/DaButton") are still
 * valid when a page only needs one primitive and wants to keep
 * the module graph narrow.
 * ─────────────────────────────────────────────────────────────
 */

// ─── Typography ───────────────────────────────────────────────
export { default as DaTypography } from "./typography/DaTypography";
export type {
  Tag,
  TextColor,
  TextFont,
  TextLeading,
  TextSize,
  TextTracking,
  TextWeight,
} from "./typography/DaTypography";
export { default as DaText } from "./typography/DaText";
export {
  DaTypoVariants,
  type TypoVariant,
  type TypoVariantDef,
} from "./typography/DaTypoVariants";

// ─── Icons ────────────────────────────────────────────────────
export { DaIcon } from "./icon/DaIcon";
export type { DaIconProps, IconSize, IconSizeValue } from "./icon/DaIcon.types";
export type { DaIconName } from "./icon/DaIcon.registry";

// ─── Profile ──────────────────────────────────────────────────
export { DaAvatar, getInitials } from "./avatar/DaAvatar";
export type { DaAvatarProps, AvatarSize } from "./avatar/DaAvatar";

// ─── Buttons ──────────────────────────────────────────────────
export { DaButton } from "./button/DaButton";
export type { DaButtonProps, ButtonSize, ButtonVariant } from "./button/DaButton";

// ─── Inputs ───────────────────────────────────────────────────
export { DaInput } from "./input/DaInput";
export type { DaInputProps } from "./input/DaInput";
export { DaSelect } from "./input/DaSelect";
export type { DaSelectProps, DaSelectOption } from "./input/DaSelect";
export { DaInputBase } from "./input/DaInputBase";
export { DaInputLabel } from "./input/DaInputLabel";
export { DaInputFeedback } from "./input/DaInputFeedback";
export type {
  BaseDaInputProps,
  InputSize,
  InputStatus,
  InputVariant,
  LabelAlign,
} from "./input/DaInput.types";

export { DaPhoneField } from "./phone-field/DaPhoneField";
export type {
  DaPhoneFieldProps,
  PhoneCountry,
} from "./phone-field/DaPhoneField";

export { DaCheckbox } from "./checkbox/DaCheckbox";
export type { DaCheckboxProps, DaCheckboxTone } from "./checkbox/DaCheckbox";

export { DaOtpInput } from "./otp-input/DaOtpInput";
export type { DaOtpInputProps } from "./otp-input/DaOtpInput";

export { DaPasswordStrength } from "./password-strength/DaPasswordStrength";
export type { DaPasswordStrengthProps } from "./password-strength/DaPasswordStrength";

export { DaSelectableCard } from "./selectable-card/DaSelectableCard";
export type { DaSelectableCardProps } from "./selectable-card/DaSelectableCard";

export { DaRadioCard } from "./radio-card/DaRadioCard";
export type { DaRadioCardProps } from "./radio-card/DaRadioCard";

export { DaSegmentedControl } from "./segmented-control/DaSegmentedControl";
export type {
  DaSegmentedControlProps,
  DaSegmentedOption,
} from "./segmented-control/DaSegmentedControl";

// ─── Surfaces & feedback ──────────────────────────────────────
export { DaCard } from "./card/DaCard";
export type { DaCardProps, CardVariant } from "./card/DaCard";

export { DaBadge } from "./badge/DaBadge";
export type { DaBadgeProps, BadgeVariant } from "./badge/DaBadge";

export { DaAlert } from "./alert/DaAlert";
export type {
  DaAlertProps,
  AlertVariant,
  AlertSize,
} from "./alert/DaAlert";

export { DaNotice } from "./notice/DaNotice";
export type { DaNoticeProps } from "./notice/DaNotice";

export { DaIconTile } from "./icon-tile/DaIconTile";
export type {
  DaIconTileProps,
  IconTileSize,
  IconTileTone,
} from "./icon-tile/DaIconTile";

export { DaStatusPill } from "./status-pill/DaStatusPill";
export type { DaStatusPillProps } from "./status-pill/DaStatusPill";

export { DaQrCode } from "./qr-code/DaQrCode";
export type { DaQrCodeProps } from "./qr-code/DaQrCode";

export { DaDisclosure } from "./disclosure/DaDisclosure";
export type { DaDisclosureProps } from "./disclosure/DaDisclosure";

export { DaStepper } from "./stepper/DaStepper";
export type { DaStepperProps } from "./stepper/DaStepper";

export { DaModal } from "./modal/DaModal";
export type { DaModalProps, ModalSize } from "./modal/DaModal";

// ─── Navigation ───────────────────────────────────────────────
export { DaSidebarItem } from "./sidebar-item/DaSidebarItem";
export type {
  DaSidebarItemProps,
  SidebarItemSize,
  SidebarActiveTone,
  SidebarIconTone,
} from "./sidebar-item/DaSidebarItem";

export { DaSidebarSection } from "./sidebar-section/DaSidebarSection";
export type { DaSidebarSectionProps } from "./sidebar-section/DaSidebarSection";

export { DaStatusDot } from "./status-dot/DaStatusDot";
export type { DaStatusDotProps } from "./status-dot/DaStatusDot";

// ─── Membership ───────────────────────────────────────────────
export { DaPlanTile } from "./plan-tile/DaPlanTile";
export type { DaPlanTileProps, PlanTileSize } from "./plan-tile/DaPlanTile";

export { DaPlanBadge } from "./plan-badge/DaPlanBadge";
export type { DaPlanBadgeProps, PlanBadgeSize } from "./plan-badge/DaPlanBadge";

export { DaLogo } from "./logo/DaLogo";
export type { DaLogoProps } from "./logo/DaLogo";
