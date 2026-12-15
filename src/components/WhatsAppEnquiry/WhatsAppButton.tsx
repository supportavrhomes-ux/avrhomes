import {
  AvrAnimatedExternalCta,
  WhatsAppIcon,
} from '../common/AvrAnimatedExternalCta';
import { AVR_WHATSAPP_CONFIG, buildWhatsAppEnquiryUrl } from './whatsappMessage';

export { WhatsAppIcon };

interface WhatsAppButtonProps {
  /** Optional project name; when omitted, uses the corporate AVR HOMES prefilled message. */
  projectName?: string;
  variant?: 'primary' | 'outline' | 'dark-outline' | 'floating';
  label?: string;
  fullWidth?: boolean;
  className?: string;
}

export function WhatsAppButton({
  projectName,
  variant = 'primary',
  label = 'Enquire on WhatsApp',
  fullWidth = false,
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppEnquiryUrl(
    projectName,
    variant === 'floating' ? 'floating' : 'standard',
  );
  const ariaLabel = projectName
    ? `Chat on WhatsApp with AVR HOMES about ${projectName} (${AVR_WHATSAPP_CONFIG.displayNumber})`
    : `Chat on WhatsApp with AVR HOMES (${AVR_WHATSAPP_CONFIG.displayNumber})`;

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex h-[54px] w-[54px] sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-[#FFFFFF] shadow-[0_6px_20px_rgba(0,0,0,0.18)] hover:bg-[#20BD5A] hover:shadow-[0_10px_24px_rgba(0,0,0,0.24)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer ${className}`}
      >
        <WhatsAppIcon className="h-7 w-7 sm:h-[30px] sm:w-[30px] shrink-0" />
      </a>
    );
  }

  const isFullWidth = fullWidth || /\bw-full\b/.test(className);

  return (
    <AvrAnimatedExternalCta
      variant="whatsapp"
      href={href}
      label={label}
      ariaLabel={ariaLabel}
      fullWidth={isFullWidth}
      className={className}
    />
  );
}

interface WhatsAppEnquiryStripProps {
  projectName?: string;
}

export function WhatsAppEnquiryStrip({ projectName }: WhatsAppEnquiryStripProps) {
  return (
    <div className="border border-[#D8C8B3] bg-[#FFFFFF] px-6 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
      <div className="space-y-1.5">
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A65F45]">
          Direct WhatsApp Assistance · {AVR_WHATSAPP_CONFIG.displayNumber}
        </p>
        <p className="font-serif text-2xl sm:text-[26px] font-light text-[#292B27] leading-snug">
          {AVR_WHATSAPP_CONFIG.corporateSupportingText}
        </p>
        <p className="text-xs font-light text-[#5A5C56]">
          Opens WhatsApp with a prefilled enquiry message for you to review and send directly to our team.
        </p>
      </div>

      <WhatsAppButton
        projectName={projectName}
        variant="primary"
        className="shrink-0 w-full md:w-auto"
      />
    </div>
  );
}
