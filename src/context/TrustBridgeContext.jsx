import React, { createContext, useContext, useState } from 'react';
import {
  DEPARTMENT_CATALOG,
  createCapsuleFromCatalog,
  generateSimulatedCredential,
  simulateContextSeparation,
} from '../data/contextEngine';

const TrustBridgeContext = createContext(null);

function formatClockTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function TrustBridgeProvider({ children }) {
  // Navigation state: 'landing' | 'intake' | 'review' | 'ticket' | 'passport'
  const [currentPage, setCurrentPage] = useState('landing');
  const [pendingScrollTarget, setPendingScrollTarget] = useState(null);

  // Page 2: Intake state
  const [selectedConcerns, setSelectedConcerns] = useState([]);
  const [disclosureText, setDisclosureText] = useState('');
  const [supportPreference, setSupportPreference] = useState('');

  // Page 3: Context Separation & Consent state
  const [highlightSegments, setHighlightSegments] = useState([]);
  const [capsules, setCapsules] = useState([]);

  // Page 4 & 5: Ticket & Support Passport state
  const [ticket, setTicket] = useState(null);
  const [passportRequests, setPassportRequests] = useState([]);
  const [withheldReferralsCount, setWithheldReferralsCount] = useState(0);
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [identityRequestStatus, setIdentityRequestStatus] = useState('pending'); // 'pending' | 'approved' | 'declined'
  const [sharedIdentityDetails, setSharedIdentityDetails] = useState({
    studentName: '',
    rollNumber: '',
  });
  const [futureSharingPermissions, setFutureSharingPermissions] = useState({});
  const [activePerspective, setActivePerspective] = useState('student'); // 'student' or departmentKey
  const [urgentHelpOpen, setUrgentHelpOpen] = useState(false);

  const navigateTo = (page, scrollTarget = null) => {
    setCurrentPage(page);
    setPendingScrollTarget(scrollTarget);
    if (!scrollTarget) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleConcern = (concern) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern) ? prev.filter((item) => item !== concern) : [...prev, concern]
    );
  };

  const runContextSeparation = () => {
    const result = simulateContextSeparation({
      text: disclosureText,
      selectedConcerns,
      supportPreference,
    });
    setHighlightSegments(result.highlightSegments);
    setCapsules(result.capsules);
    navigateTo('review');
  };

  const updateCapsuleText = (capsuleId, newText) => {
    setCapsules((prev) =>
      prev.map((cap) => (cap.id === capsuleId ? { ...cap, proposedText: newText } : cap))
    );
  };

  const toggleCapsuleApproval = (capsuleId) => {
    setCapsules((prev) =>
      prev.map((cap) =>
        cap.id === capsuleId ? { ...cap, approved: !cap.approved, removed: false } : cap
      )
    );
  };

  const removeCapsule = (capsuleId) => {
    setCapsules((prev) =>
      prev.map((cap) =>
        cap.id === capsuleId ? { ...cap, removed: true, approved: false } : cap
      )
    );
  };

  const restoreCapsule = (capsuleId) => {
    setCapsules((prev) =>
      prev.map((cap) => (cap.id === capsuleId ? { ...cap, removed: false } : cap))
    );
  };

  const changeCapsuleDepartment = (capsuleId, newDeptKey) => {
    const dept = DEPARTMENT_CATALOG[newDeptKey];
    if (!dept) return;
    setCapsules((prev) =>
      prev.map((cap) => {
        if (cap.id !== capsuleId) return cap;
        return {
          ...cap,
          departmentKey: dept.key,
          departmentName: dept.name,
          shortName: dept.shortName,
          iconName: dept.iconName,
          referralCode: dept.referralCode,
          identifiedConcern: dept.defaultConcern,
          whyRecommended: `Updated by you to route toward ${dept.shortName}.`,
          proposedText: dept.defaultProposal,
          defaultProposedText: dept.defaultProposal,
          withheldItems: dept.defaultWithheld,
          identityRequirement: dept.identityRequirement,
          policyReference: dept.policyReference,
        };
      })
    );
  };

  const addDepartmentCapsule = (deptKey) => {
    const existing = capsules.find((c) => c.departmentKey === deptKey && !c.removed);
    if (existing) return;
    const removedMatch = capsules.find((c) => c.departmentKey === deptKey && c.removed);
    if (removedMatch) {
      restoreCapsule(removedMatch.id);
      return;
    }
    const newCapsule = createCapsuleFromCatalog(deptKey, {
      whyRecommended: 'Added manually by you for additional support.',
      relevantQuote: 'Selected directly on the review screen.',
    });
    setCapsules((prev) => [...prev, newCapsule]);
  };

  const createPrivateTicket = () => {
    const approvedCapsules = capsules.filter(
      (c) => c.approved && !c.removed && c.proposedText.trim().length > 0
    );
    if (approvedCapsules.length === 0) return;

    const skippedCount = capsules.length - approvedCapsules.length;
    const now = new Date();
    const ticketId = 'TB-1042';
    const accessCredential = generateSimulatedCredential();

    const initialRequests = approvedCapsules.map((cap) => {
      const catalogEntry = DEPARTMENT_CATALOG[cap.departmentKey] || DEPARTMENT_CATALOG.ombuds;
      return {
        id: cap.id,
        referralCode: cap.referralCode,
        departmentKey: cap.departmentKey,
        departmentName: cap.departmentName,
        shortName: cap.shortName,
        iconName: cap.iconName,
        approvedCapsuleText: cap.proposedText.trim(),
        withheldItems: cap.withheldItems,
        identityRequirement: cap.identityRequirement,
        policyReference: cap.policyReference,
        status: catalogEntry.simulatedStatus,
        latestResponse: catalogEntry.simulatedResponse,
        nextStep: catalogEntry.simulatedNextStep,
        identityDisclosed: false,
        resolved: false,
      };
    });

    const initialPermissions = {};
    initialRequests.forEach((req) => {
      initialPermissions[req.departmentKey] = true;
    });

    const t0 = formatClockTime(new Date(now.getTime() - 4 * 60000));
    const t1 = formatClockTime(new Date(now.getTime() - 3 * 60000));
    const t2 = formatClockTime(new Date(now.getTime() - 2 * 60000));
    const t3 = formatClockTime(new Date(now.getTime() - 1 * 60000));
    const t4 = formatClockTime(now);

    const events = [
      {
        id: 'evt-1',
        time: t0,
        department: 'TrustBridge',
        title: 'Private ticket created',
        description: `Ticket ${ticketId} generated locally without compulsory identity disclosure.`,
        tone: 'blue',
      },
      {
        id: 'evt-2',
        time: t1,
        department: 'You',
        title: 'Context Capsules approved',
        description: `Approved ${approvedCapsules.length} department-specific Context Capsule${approvedCapsules.length > 1 ? 's' : ''}; original message retained privately.`,
        tone: 'blue',
      },
      {
        id: 'evt-3',
        time: t2,
        department: 'TrustBridge Routing',
        title: 'Referrals submitted',
        description: `Minimized capsules delivered only to: ${approvedCapsules.map((c) => c.shortName).join(', ')}.`,
        tone: 'blue',
      },
    ];

    initialRequests.forEach((req, idx) => {
      events.push({
        id: `evt-ack-${req.departmentKey}`,
        time: idx === 0 ? t3 : t4,
        department: req.shortName,
        title: 'Department acknowledged the request',
        description: `${req.departmentName} received referral ${req.referralCode}.`,
        tone: 'neutral',
      });
      events.push({
        id: `evt-view-${req.departmentKey}`,
        time: t4,
        department: req.shortName,
        title: 'Authorized capsule viewed',
        description: `Coordinator viewed only your approved ${req.shortName} Context Capsule.`,
        tone: 'neutral',
      });
    });

    const hasFinance = initialRequests.some((r) => r.departmentKey === 'finance');
    if (hasFinance) {
      events.push({
        id: 'evt-fin-id',
        time: t4,
        department: 'Financial Services',
        title: 'Additional information requested',
        description:
          'Student Financial Services requested registration verification to process a formal fee extension.',
        tone: 'amber',
      });
    }

    const firstStatusTarget = initialRequests.find((r) => r.departmentKey !== 'finance') || initialRequests[0];
    if (firstStatusTarget) {
      events.push({
        id: 'evt-status-update',
        time: t4,
        department: firstStatusTarget.shortName,
        title: 'Status updated',
        description: `${firstStatusTarget.shortName} status updated to "${firstStatusTarget.status}".`,
        tone: 'green',
      });
    }

    setTicket({
      ticketId,
      accessCredential,
      createdAt: now.toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      approvedDepartments: approvedCapsules.map((c) => ({
        key: c.departmentKey,
        name: c.departmentName,
        shortName: c.shortName,
        referralCode: c.referralCode,
      })),
    });
    setPassportRequests(initialRequests);
    setWithheldReferralsCount(skippedCount);
    setTimelineEvents(events);
    setIdentityRequestStatus(hasFinance ? 'pending' : 'not_requested');
    setSharedIdentityDetails({ studentName: '', rollNumber: '' });
    setFutureSharingPermissions(initialPermissions);
    setActivePerspective('student');
    navigateTo('ticket');
  };

  const approveIdentityDisclosure = ({ studentName, rollNumber }) => {
    const cleanName = studentName.trim() || 'Aarav Mehta (Demo)';
    const cleanRoll = rollNumber.trim() || '2024CS108';
    const timeLabel = formatClockTime(new Date());

    setSharedIdentityDetails({ studentName: cleanName, rollNumber: cleanRoll });
    setIdentityRequestStatus('approved');

    setPassportRequests((prev) =>
      prev.map((req) =>
        req.departmentKey === 'finance'
          ? {
              ...req,
              identityDisclosed: true,
              status: 'Formal extension in review',
              latestResponse:
                'Thank you. Your student registration has been verified for Student Financial Services only.',
              nextStep:
                'A semester fee extension schedule is being prepared and will appear here shortly.',
            }
          : req
      )
    );

    setTimelineEvents((prev) => [
      ...prev,
      {
        id: `evt-id-approved-${Date.now()}`,
        time: timeLabel,
        department: 'Financial Services',
        title: 'Progressive identity disclosure approved',
        description:
          'You shared your student name and roll number with Student Financial Services only. All other departments remain undisclosed.',
        tone: 'green',
      },
    ]);
  };

  const declineIdentityDisclosure = () => {
    const timeLabel = formatClockTime(new Date());
    setIdentityRequestStatus('declined');

    setPassportRequests((prev) =>
      prev.map((req) =>
        req.departmentKey === 'finance'
          ? {
              ...req,
              identityDisclosed: false,
              status: 'General guidance active',
              latestResponse:
                'Identity remains undisclosed. You can still receive general guidance on fee policies and payment options.',
              nextStep:
                'Formal fee deadline extensions will require registration verification if you decide to proceed later.',
            }
          : req
      )
    );

    setTimelineEvents((prev) => [
      ...prev,
      {
        id: `evt-id-declined-${Date.now()}`,
        time: timeLabel,
        department: 'Financial Services',
        title: 'Identity request declined for now',
        description:
          'You chose to keep your identity private. General financial guidance continues without registration verification.',
        tone: 'neutral',
      },
    ]);
  };

  const toggleFutureSharing = (departmentKey) => {
    const nextValue = !futureSharingPermissions[departmentKey];
    const deptName =
      DEPARTMENT_CATALOG[departmentKey]?.shortName || departmentKey;
    setFutureSharingPermissions((prev) => ({
      ...prev,
      [departmentKey]: nextValue,
    }));

    setTimelineEvents((prev) => [
      ...prev,
      {
        id: `evt-perm-${departmentKey}-${Date.now()}`,
        time: formatClockTime(new Date()),
        department: deptName,
        title: nextValue
          ? 'Future updates permission enabled'
          : 'Future sharing permission paused',
        description: nextValue
          ? `Allowed ${deptName} to request follow-up updates via your Support Passport.`
          : `Paused future sharing with ${deptName}. Previously submitted Context Capsule remains on their record.`,
        tone: 'neutral',
      },
    ]);
  };

  const resetDemo = () => {
    setSelectedConcerns([]);
    setDisclosureText('');
    setSupportPreference('');
    setHighlightSegments([]);
    setCapsules([]);
    setTicket(null);
    setPassportRequests([]);
    setWithheldReferralsCount(0);
    setTimelineEvents([]);
    setIdentityRequestStatus('pending');
    setSharedIdentityDetails({ studentName: '', rollNumber: '' });
    setFutureSharingPermissions({});
    setActivePerspective('student');
    navigateTo('landing');
  };

  return (
    <TrustBridgeContext.Provider
      value={{
        currentPage,
        pendingScrollTarget,
        setPendingScrollTarget,
        navigateTo,
        selectedConcerns,
        toggleConcern,
        setSelectedConcerns,
        disclosureText,
        setDisclosureText,
        supportPreference,
        setSupportPreference,
        highlightSegments,
        capsules,
        runContextSeparation,
        updateCapsuleText,
        toggleCapsuleApproval,
        removeCapsule,
        restoreCapsule,
        changeCapsuleDepartment,
        addDepartmentCapsule,
        ticket,
        passportRequests,
        withheldReferralsCount,
        timelineEvents,
        identityRequestStatus,
        sharedIdentityDetails,
        futureSharingPermissions,
        activePerspective,
        setActivePerspective,
        urgentHelpOpen,
        setUrgentHelpOpen,
        createPrivateTicket,
        approveIdentityDisclosure,
        declineIdentityDisclosure,
        toggleFutureSharing,
        resetDemo,
      }}
    >
      {children}
    </TrustBridgeContext.Provider>
  );
}

export function useTrustBridge() {
  const ctx = useContext(TrustBridgeContext);
  if (!ctx) {
    throw new Error('useTrustBridge must be used within a TrustBridgeProvider');
  }
  return ctx;
}
