import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { ProjectSlug } from '../../types/project';

export type LeadActionSource = 'enquiry' | 'brochure_download' | 'floor_plan_view';
export type EnquiryTargetSlug = ProjectSlug | 'corporate' | 'plots';

export interface FloorPlanAccessPlan {
  id: string;
  label: string;
  endpoint: string;
}

export interface UnlockedFloorPlanAccess {
  projectSlug: string;
  leadId: string;
  token: string;
  expiresAt: string;
  plans: FloorPlanAccessPlan[];
}

export interface EnquiryModalState {
  isOpen: boolean;
  projectSlug: EnquiryTargetSlug;
  projectName: string;
  actionSource: LeadActionSource;
  originatingPage: string;
}

interface EnquiryContextValue {
  modalState: EnquiryModalState;
  openEnquiry: (options: {
    projectSlug: EnquiryTargetSlug;
    projectName: string;
    actionSource: LeadActionSource;
    originatingPage?: string;
  }) => void;
  closeEnquiry: () => void;
  unlockedFloorPlans: Record<string, UnlockedFloorPlanAccess>;
  grantFloorPlanAccess: (access: UnlockedFloorPlanAccess) => void;
}

const DEFAULT_STATE: EnquiryModalState = {
  isOpen: false,
  projectSlug: 'corporate',
  projectName: 'AVR HOMES',
  actionSource: 'enquiry',
  originatingPage: '/',
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [modalState, setModalState] = useState<EnquiryModalState>(DEFAULT_STATE);
  // Held strictly in React memory (never persisted in localStorage/sessionStorage)
  const [unlockedFloorPlans, setUnlockedFloorPlans] = useState<
    Record<string, UnlockedFloorPlanAccess>
  >({});

  const openEnquiry = useCallback(
    ({
      projectSlug,
      projectName,
      actionSource,
      originatingPage,
    }: {
      projectSlug: EnquiryTargetSlug;
      projectName: string;
      actionSource: LeadActionSource;
      originatingPage?: string;
    }) => {
      setModalState({
        isOpen: true,
        projectSlug,
        projectName,
        actionSource,
        originatingPage: originatingPage ?? window.location.pathname,
      });
    },
    [],
  );

  const closeEnquiry = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const grantFloorPlanAccess = useCallback((access: UnlockedFloorPlanAccess) => {
    setUnlockedFloorPlans((prev) => ({
      ...prev,
      [access.projectSlug]: access,
    }));
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        modalState,
        openEnquiry,
        closeEnquiry,
        unlockedFloorPlans,
        grantFloorPlanAccess,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within EnquiryProvider');
  }
  return ctx;
}
