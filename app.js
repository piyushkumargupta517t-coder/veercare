// VeerCare Application Logic (Defense-Grade Frontend Prototype)
(function () {
  const STORAGE_KEYS = {
    GRIEVANCES: "veercare_grievances_v2",
    AUDIT: "veercare_audit_v2",
    SECURITY_ALERTS: "veercare_sec_alerts_v2",
    AI_HISTORY: "veercare_ai_history_v1",
    BLOCKED_ACCOUNTS: "veercare_blocked_accounts_v1",
    LANG: "veercare_lang_v1"
  };

  const URGENT_KEYWORDS = [
    "urgent", "hospital", "emergency", "icu", "critical", "surgery",
    "ambulance", "dialysis", "cancer", "medicine", "stopped", "echs",
    "अस्पताल", "आपात", "आपातकालीन", "तुरंत", "दवा",
    "ਤੁਰੰਤ", "ਹਸਪਤਾਲ",
    "तातडीची", "रुग्णालय",
    "அவசர", "மருத்துவமனை",
    "জরুরি", "হাসপাতাল"
  ];

  const DISTRESS_KEYWORDS = [
    ...URGENT_KEYWORDS,
    "distressed", "helpless", "widow", "bedridden", "starving", "denied",
    "stopped", "months", "pending", "harassed", "delayed", "life-saving",
    "परेशान", "लंबित", "सहायता"
  ];

  const SAMPLE_VOICE_TEXT = {
    en: "Urgent help needed: My ECHS polyclinic referral for hospital surgery is pending for 10 days and my monthly SPARSH pension was also delayed.",
    hi: "तुरंत सहायता चाहिए: मेरा ECHS अस्पताल रेफरल 10 दिनों से लंबित है और मेरी मासिक SPARSH पेंशन भी नहीं आई है।",
    pa: "ਤੁਰੰਤ ਮਦਦ ਦੀ ਲੋੜ ਹੈ: ਮੇਰਾ ECHS ਹਸਪਤਾਲ ਰੈਫਰਲ 10 ਦਿਨਾਂ ਤੋਂ ਰੁਕਿਆ ਹੋਇਆ ਹੈ।",
    mr: "तातडीची मदत हवी आहे: माझे ECHS रुग्णालय रेफरल 10 दिवसांपासून प्रलंबित आहे.",
    ta: "அவசர உதவி தேவை: எனது ECHS மருத்துவமனை பரிந்துரை 10 நாட்களாக நிலுவையில் உள்ளது.",
    bn: "জরুরি সাহায্য প্রয়োজন: আমার ECHS হাসপাতালের রেফারেল 10 দিন ধরে আটকে আছে।"
  };

  const NOW_MS = Date.now();
  const HOUR_MS = 3600 * 1000;

  const SEED_GRIEVANCES = [
    {
      id: "VC-2025-1014",
      ownerId: "9876543210",
      applicantCategory: "Army Veteran",
      applicantName: "Havildar Ramesh Singh (Retd)",
      problemType: "Medical",
      description: "Urgent ECHS card renewal stuck; cardiac hospital follow-up scheduled this week.",
      documentName: "ECHS_Card_Scan.pdf",
      documentSize: "412 KB",
      scannedSafe: true,
      priority: "HIGH",
      sentiment: "CRITICAL",
      status: "Under Review",
      escalated: false,
      createdAtMs: NOW_MS - 41 * HOUR_MS,
      createdAt: "2025-03-10 10:15 AM"
    },
    {
      id: "VC-2025-1019",
      ownerId: "9876543210",
      applicantCategory: "Army Veteran",
      applicantName: "Havildar Ramesh Singh (Retd)",
      problemType: "Pension",
      description: "SPARSH pension arrears from Jan 2025 revision not yet credited to SBI account.",
      documentName: "PPO_Copy_2025.pdf",
      documentSize: "620 KB",
      scannedSafe: true,
      priority: "NORMAL",
      sentiment: "ROUTINE",
      status: "Resolved",
      escalated: false,
      createdAtMs: NOW_MS - 120 * HOUR_MS,
      createdAt: "2025-03-04 02:40 PM"
    },
    {
      id: "VC-2025-1023",
      ownerId: "9811122233",
      applicantCategory: "Veer Nari",
      applicantName: "Smt. Kavita Devi (W/O Late Nk Suresh)",
      problemType: "Pension",
      description: "Family pension PPO correction needed urgently due to bank IFSC branch merger.",
      documentName: "Discharge_Book_Page1.jpg",
      documentSize: "840 KB",
      scannedSafe: true,
      priority: "HIGH",
      sentiment: "CRITICAL",
      status: "Under Review",
      escalated: false,
      createdAtMs: NOW_MS - 18 * HOUR_MS,
      createdAt: "2025-03-12 09:30 AM"
    },
    {
      id: "VC-2025-1028",
      ownerId: "IC-45892K",
      applicantCategory: "Army Veteran",
      applicantName: "Subedar Major Harpreet Gill (Retd)",
      problemType: "Housing",
      description: "AWPO Jai Jawan Awas possession allotment letter clarification required.",
      documentName: "AWPO_Allotment.pdf",
      documentSize: "510 KB",
      scannedSafe: true,
      priority: "NORMAL",
      sentiment: "ROUTINE",
      status: "Submitted",
      escalated: false,
      createdAtMs: NOW_MS - 48 * HOUR_MS,
      createdAt: "2025-03-14 04:05 PM"
    }
  ];

  const SEED_AUDIT = [
    {
      timestamp: "2025-03-05 11:20:08",
      officer: "MAJ-VERMA-01",
      caseId: "VC-2025-1019",
      from: "Under Review",
      to: "Resolved",
      note: "SPARSH CPPC verification completed; arrears released."
    },
    {
      timestamp: "2025-03-10 11:05:42",
      officer: "MAJ-VERMA-01",
      caseId: "VC-2025-1014",
      from: "Submitted",
      to: "Under Review",
      note: "Forwarded to ECHS Regional Polyclinic Desk."
    }
  ];

  const SEED_SECURITY_ALERTS = [
    {
      id: "SEC-901",
      timestamp: "2025-03-14 08:14:22",
      eventType: "Failed Admin 2FA Attempt",
      sourceIp: "103.42.89.14",
      details: "3 consecutive invalid 2FA codes on Officer portal.",
      status: "Monitoring"
    },
    {
      id: "SEC-902",
      timestamp: "2025-03-14 11:52:09",
      eventType: "Unusual Bulk Query Pattern",
      sourceIp: "185.199.108.45",
      details: "Automated scraping probe on public endpoint blocked by rate-limiter.",
      status: "Monitoring"
    }
  ];

  const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB safe limit
  const ALLOWED_EXT_MIME_MAP = {
    PDF: ["application/pdf"],
    JPG: ["image/jpeg"],
    JPEG: ["image/jpeg"],
    PNG: ["image/png"]
  };
  const memoryStorageFallback = {};

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return Object.prototype.hasOwnProperty.call(memoryStorageFallback, key)
        ? memoryStorageFallback[key]
        : null;
    }
  }

  function safeStorageSet(key, value) {
    memoryStorageFallback[key] = value;
    try {
      localStorage.setItem(key, value);
    } catch {
      // Fallback kept in memoryStorageFallback if storage is disabled/full
    }
  }

  // App State
  const DICT_SOURCE = typeof TRANSLATIONS !== "undefined" ? TRANSLATIONS : { en: {} };
  let currentLang = safeStorageGet(STORAGE_KEYS.LANG) || "en";
  if (!DICT_SOURCE[currentLang]) currentLang = "en";

  let citizenSession = null;
  let adminSession = null;
  let selectedDoc = null;       // { name, size, scannedSafe }
  let isDocQuarantined = false; // blocks submit when infected file selected
  let isScanningDoc = false;
  let allowDuplicateSubmit = false;
  let lastSubmittedCase = null;
  let scanTimers = [];

  let adminFilters = {
    type: "ALL",
    status: "ALL",
    highOnly: false,
    search: ""
  };

  // Zero-Trust Idle Timer State (15 minutes = 900 seconds)
  const IDLE_LIMIT_SECS = 15 * 60;
  let idleRemainingSecs = IDLE_LIMIT_SECS;
  let idleIntervalId = null;

  let recognition = null;
  let isListening = false;

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    const dict = DICT_SOURCE[currentLang] || DICT_SOURCE.en || {};
    return dict[key] || (DICT_SOURCE.en && DICT_SOURCE.en[key]) || key;
  }

  function loadStore(key, fallback) {
    const raw = safeStorageGet(key);
    if (!raw) {
      const serialized = JSON.stringify(fallback);
      safeStorageSet(key, serialized);
      return JSON.parse(serialized);
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(fallback));
    } catch {
      const serialized = JSON.stringify(fallback);
      safeStorageSet(key, serialized);
      return JSON.parse(serialized);
    }
  }

  function saveStore(key, value) {
    try {
      safeStorageSet(key, JSON.stringify(value));
    } catch {
      // Ignore serialization failures cleanly
    }
  }

  function loadObjStore(key) {
    const raw = safeStorageGet(key);
    if (!raw) {
      safeStorageSet(key, "{}");
      return {};
    }
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
      safeStorageSet(key, "{}");
      return {};
    }
  }

  function loadBlockedAccounts() {
    return loadObjStore(STORAGE_KEYS.BLOCKED_ACCOUNTS);
  }

  function isAccountBlocked(ownerId) {
    if (!ownerId) return false;
    const map = loadBlockedAccounts();
    return Boolean(map[ownerId] && map[ownerId].blocked);
  }

  function getBlockedRecord(ownerId) {
    const map = loadBlockedAccounts();
    return map[ownerId] || null;
  }

  function loadAllAiHistory() {
    return loadObjStore(STORAGE_KEYS.AI_HISTORY);
  }

  function loadCitizenAiHistory(ownerId) {
    if (!ownerId) return [];
    const all = loadAllAiHistory();
    return Array.isArray(all[ownerId]) ? all[ownerId] : [];
  }

  function saveCitizenAiTurn(ownerId, turn) {
    if (!ownerId) return;
    const all = loadAllAiHistory();
    if (!Array.isArray(all[ownerId])) all[ownerId] = [];
    all[ownerId].push({
      role: turn.role,
      text: String(turn.text || ""),
      kind: turn.kind || "text",
      category: turn.category || "",
      badgeText: turn.badgeText || "",
      badgeHigh: Boolean(turn.badgeHigh),
      fillText: turn.fillText || "",
      timestamp: formatTimestamp()
    });
    saveStore(STORAGE_KEYS.AI_HISTORY, all);
  }

  function loadGrievances() {
    return loadStore(STORAGE_KEYS.GRIEVANCES, SEED_GRIEVANCES);
  }

  function saveGrievances(list) {
    saveStore(STORAGE_KEYS.GRIEVANCES, list);
  }

  function loadAuditLog() {
    return loadStore(STORAGE_KEYS.AUDIT, SEED_AUDIT);
  }

  function appendAuditEntry(entry) {
    const log = loadAuditLog();
    log.unshift(entry);
    saveStore(STORAGE_KEYS.AUDIT, log);
  }

  function loadSecurityAlerts() {
    return loadStore(STORAGE_KEYS.SECURITY_ALERTS, SEED_SECURITY_ALERTS);
  }

  function appendSecurityAlert(alertObj) {
    const alerts = loadSecurityAlerts();
    alerts.unshift(alertObj);
    saveStore(STORAGE_KEYS.SECURITY_ALERTS, alerts);
    if (adminSession) renderSecurityAlerts();
  }

  function generateTrackingId(existingList) {
    const existingIds = new Set(existingList.map((g) => g.id));
    let id = "";
    do {
      const rand = Math.floor(1000 + Math.random() * 9000);
      id = `VC-2025-${rand}`;
    } while (existingIds.has(id));
    return id;
  }

  function formatNow() {
    return new Date().toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function formatTimestamp() {
    return new Date().toISOString().replace("T", " ").slice(0, 19);
  }

  function detectPriority(problemType, description) {
    if (problemType === "Medical") return "HIGH";
    const lower = (description || "").toLowerCase();
    const hasUrgent = URGENT_KEYWORDS.some((kw) => lower.includes(kw.toLowerCase()));
    return hasUrgent ? "HIGH" : "NORMAL";
  }

  function detectSentiment(problemType, description) {
    if (detectPriority(problemType, description) === "HIGH") return "CRITICAL";
    const lower = (description || "").toLowerCase();
    const hasDistress = DISTRESS_KEYWORDS.some((kw) => lower.includes(kw.toLowerCase()));
    return hasDistress ? "CRITICAL" : "ROUTINE";
  }

  function getStatusLabel(status) {
    if (status === "Resolved") return t("statusResolved");
    if (status === "Under Review") return t("statusUnderReview");
    if (status === "Action Required") return t("statusActionRequired");
    return t("statusSubmitted");
  }

  function getStatusBadgeClass(status) {
    if (status === "Resolved") return "badge-resolved";
    if (status === "Under Review") return "badge-review";
    if (status === "Action Required") return "badge-action-required";
    return "badge-submitted";
  }

  // Offline-First Status Indicator
  const offlineStatusPill = document.getElementById("offlineStatusPill");
  const offlineStatusText = document.getElementById("offlineStatusText");

  function updateOfflineIndicator() {
    const isOnline = navigator.onLine !== false;
    offlineStatusPill.classList.toggle("online", isOnline);
    offlineStatusPill.classList.toggle("offline", !isOnline);
    offlineStatusText.textContent = isOnline ? t("offlineOnline") : t("offlineDisconnected");
  }

  window.addEventListener("online", updateOfflineIndicator);
  window.addEventListener("offline", updateOfflineIndicator);

  // Translation Engine
  function applyLanguage(lang) {
    currentLang = DICT_SOURCE[lang] ? lang : "en";
    safeStorageSet(STORAGE_KEYS.LANG, currentLang);
    const langSel = document.getElementById("langSelect");
    if (langSel) langSel.value = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    updateOfflineIndicator();
    refreshAutoPriorityBanner();
    if (isListening) {
      const vLabel = document.getElementById("voiceBtnLabel");
      if (vLabel) vLabel.textContent = t("btnVoiceListening");
    }
    const welcomeEl = document.getElementById("aiWelcomeText");
    if (welcomeEl) welcomeEl.textContent = t("aiWelcomeMsg");
    if (citizenSession) renderCitizenGrievances();
    if (adminSession) renderAdminDashboard();
    if (lastSubmittedCase) populateReceipt(lastSubmittedCase);
  }

  // Navigation
  const citizenSection = document.getElementById("citizenSection");
  const adminSection = document.getElementById("adminSection");
  const btnNavCitizen = document.getElementById("btnNavCitizen");
  const btnNavAdmin = document.getElementById("btnNavAdmin");

  function switchPortal(portal) {
    if (portal === "admin") {
      citizenSection.classList.add("hidden");
      adminSection.classList.remove("hidden");
      btnNavCitizen.classList.remove("active");
      btnNavAdmin.classList.add("active");
      if (adminSession) renderAdminDashboard();
    } else {
      adminSection.classList.add("hidden");
      citizenSection.classList.remove("hidden");
      btnNavAdmin.classList.remove("active");
      btnNavCitizen.classList.add("active");
      if (citizenSession) renderCitizenGrievances();
    }
  }

  btnNavCitizen.addEventListener("click", () => switchPortal("citizen"));
  btnNavAdmin.addEventListener("click", () => switchPortal("admin"));

  // Security Architecture Modal
  const securityModal = document.getElementById("securityModal");
  document.getElementById("btnNavSecurity").addEventListener("click", () => {
    securityModal.classList.remove("hidden");
  });
  document.getElementById("btnCloseSecurity").addEventListener("click", () => {
    securityModal.classList.add("hidden");
  });
  securityModal.addEventListener("click", (e) => {
    if (e.target === securityModal) securityModal.classList.add("hidden");
  });

  // Language Select
  document.getElementById("langSelect").addEventListener("change", (e) => {
    applyLanguage(e.target.value);
  });

  // Citizen OTP Login
  const citizenAuthCard = document.getElementById("citizenAuthCard");
  const citizenWorkspace = document.getElementById("citizenWorkspace");
  const otpSentMsg = document.getElementById("otpSentMsg");
  const citizenAuthError = document.getElementById("citizenAuthError");

  document.getElementById("btnSendOtp").addEventListener("click", () => {
    const idVal = document.getElementById("citizenIdentifier").value.trim();
    if (!idVal) return;
    otpSentMsg.textContent = `OTP sent to ${idVal} (Demo: 123456)`;
    otpSentMsg.classList.remove("hidden");
    document.getElementById("citizenOtp").value = "123456";
  });

  document.getElementById("citizenLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const idVal = document.getElementById("citizenIdentifier").value.trim();
    const otpVal = document.getElementById("citizenOtp").value.trim();
    citizenAuthError.classList.add("hidden");

    if (isAccountBlocked(idVal)) {
      citizenAuthError.textContent =
        "This account is restricted/deactivated for security. Please contact the Army Welfare Cell or submit Next-of-Kin verification.";
      citizenAuthError.classList.remove("hidden");
      appendSecurityAlert({
        id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: formatTimestamp(),
        eventType: "Blocked / Deceased Account Login Attempt",
        sourceIp: "192.168.1.44 (Demo)",
        details: `Denied Citizen login for restricted account "${idVal}".`,
        status: "Blocked"
      });
      appendAuditEntry({
        timestamp: formatTimestamp(),
        officer: "AUTH-GATE",
        caseId: idVal,
        from: "Citizen Login Attempt",
        to: "Denied (Account Blocked)",
        note: "Blocked/Deceased account sign-in prevented."
      });
      return;
    }

    if (!idVal || otpVal !== "123456") {
      citizenAuthError.textContent = "Invalid OTP. Please enter Demo OTP: 123456";
      citizenAuthError.classList.remove("hidden");
      appendSecurityAlert({
        id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: formatTimestamp(),
        eventType: "Failed Citizen OTP Login",
        sourceIp: "192.168.1.44 (Demo)",
        details: `Invalid OTP entered for account "${idVal || "unknown"}".`,
        status: "Monitoring"
      });
      return;
    }

    citizenSession = idVal;
    document.getElementById("citizenSessionName").textContent = citizenSession;
    citizenAuthCard.classList.add("hidden");
    citizenWorkspace.classList.remove("hidden");
    renderCitizenGrievances();
    restoreCitizenAiChat(citizenSession);
  });

  document.getElementById("btnCitizenLogout").addEventListener("click", () => {
    citizenSession = null;
    lastSubmittedCase = null;
    allowDuplicateSubmit = false;
    grievanceForm.reset();
    resetDocumentState();
    clearAiSessionUI();
    duplicateAlert.classList.add("hidden");
    ocrStatusMsg.classList.add("hidden");
    autoPriorityAlert.classList.add("hidden");
    sentimentLiveRow.classList.add("hidden");
    voiceStatusText.classList.add("hidden");
    receiptCard.classList.add("hidden");
    grievanceFormCard.classList.remove("hidden");
    switchCitizenTab("file");
    citizenWorkspace.classList.add("hidden");
    citizenAuthCard.classList.remove("hidden");
    otpSentMsg.classList.add("hidden");
  });

  // Citizen Tabs
  const tabBtnFile = document.getElementById("tabBtnFile");
  const tabBtnTrack = document.getElementById("tabBtnTrack");
  const tabFilePanel = document.getElementById("tabFilePanel");
  const tabTrackPanel = document.getElementById("tabTrackPanel");

  function switchCitizenTab(tab) {
    if (tab === "track") {
      tabFilePanel.classList.add("hidden");
      tabTrackPanel.classList.remove("hidden");
      tabBtnFile.classList.remove("active");
      tabBtnTrack.classList.add("active");
      renderCitizenGrievances();
    } else {
      tabTrackPanel.classList.add("hidden");
      tabFilePanel.classList.remove("hidden");
      tabBtnTrack.classList.remove("active");
      tabBtnFile.classList.add("active");
    }
  }

  tabBtnFile.addEventListener("click", () => switchCitizenTab("file"));
  tabBtnTrack.addEventListener("click", () => switchCitizenTab("track"));

  // Auto-Priority & Sentiment Detection Live Feedback
  const problemTypeSelect = document.getElementById("problemType");
  const grievanceDesc = document.getElementById("grievanceDesc");
  const autoPriorityAlert = document.getElementById("autoPriorityAlert");
  const sentimentLiveRow = document.getElementById("sentimentLiveRow");
  const sentimentLiveBadge = document.getElementById("sentimentLiveBadge");

  function refreshAutoPriorityBanner() {
    const desc = grievanceDesc.value;
    const prio = detectPriority(problemTypeSelect.value, desc);
    const sentiment = detectSentiment(problemTypeSelect.value, desc);

    autoPriorityAlert.classList.toggle("hidden", prio !== "HIGH");

    if (desc.trim().length > 0 || problemTypeSelect.value === "Medical") {
      sentimentLiveRow.classList.remove("hidden");
      if (sentiment === "CRITICAL") {
        sentimentLiveBadge.className = "badge badge-critical";
        sentimentLiveBadge.textContent = t("sentimentCritical");
      } else {
        sentimentLiveBadge.className = "badge badge-normal";
        sentimentLiveBadge.textContent = t("sentimentRoutine");
      }
    } else {
      sentimentLiveRow.classList.add("hidden");
    }
  }

  problemTypeSelect.addEventListener("change", () => {
    allowDuplicateSubmit = false;
    document.getElementById("duplicateAlert").classList.add("hidden");
    refreshAutoPriorityBanner();
  });

  grievanceDesc.addEventListener("input", () => {
    allowDuplicateSubmit = false;
    document.getElementById("duplicateAlert").classList.add("hidden");
    refreshAutoPriorityBanner();
  });

  // Voice-to-Text Input (Web Speech API + Diagnostics + Simulation Fallback)
  const btnVoiceInput = document.getElementById("btnVoiceInput");
  const voiceBtnLabel = document.getElementById("voiceBtnLabel");
  const voiceStatusText = document.getElementById("voiceStatusText");

  const VOICE_LANG_CODES = {
    en: "en-IN",
    hi: "hi-IN",
    pa: "pa-IN",
    mr: "mr-IN",
    ta: "ta-IN",
    bn: "bn-IN"
  };

  function showVoiceStatus(message, level) {
    voiceStatusText.textContent = message;
    voiceStatusText.classList.remove("hidden", "voice-status-ok", "voice-status-warn", "voice-status-error");
    if (level === "error") voiceStatusText.classList.add("voice-status-error");
    else if (level === "warn") voiceStatusText.classList.add("voice-status-warn");
    else voiceStatusText.classList.add("voice-status-ok");
  }

  function setListeningUI(active) {
    isListening = active;
    if (active) {
      btnVoiceInput.classList.add("listening");
      voiceBtnLabel.textContent = t("btnVoiceListening");
    } else {
      btnVoiceInput.classList.remove("listening");
      voiceBtnLabel.textContent = t("btnVoiceSpeak");
    }
  }

  function simulateVoiceTyping() {
    const sample = SAMPLE_VOICE_TEXT[currentLang] || SAMPLE_VOICE_TEXT.en;
    grievanceDesc.value = grievanceDesc.value
      ? `${grievanceDesc.value.trim()} ${sample}`
      : sample;
    allowDuplicateSubmit = false;
    document.getElementById("duplicateAlert").classList.add("hidden");
    showVoiceStatus("Voice sample inserted (Simulation Mode) — Auto-Priority & Sentiment updated.", "ok");
    refreshAutoPriorityBanner();
  }

  document.getElementById("btnVoiceDemo").addEventListener("click", simulateVoiceTyping);

  btnVoiceInput.addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showVoiceStatus(
        "Live Voice Input is not supported in this browser (please use Chrome or Edge). Click 'Simulate Voice Sample' to test offline.",
        "error"
      );
      return;
    }

    const isFileProtocol = window.location.protocol === "file:";
    const isLocalhost =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    if (!window.isSecureContext && !isLocalhost) {
      const reason = isFileProtocol
        ? "Opened via file:// — Chrome/Edge often blocks live microphone access on file://."
        : "Insecure HTTP context — live microphone requires HTTPS or http://localhost.";
      showVoiceStatus(
        `${reason} Attempting mic check, or click 'Simulate Voice Sample'.`,
        "warn"
      );
    }

    if (isListening && recognition) {
      recognition.stop();
      setListeningUI(false);
      return;
    }

    try {
      recognition = new SpeechRec();
      const targetLang = VOICE_LANG_CODES[currentLang] || "en-IN";
      recognition.lang = targetLang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListeningUI(true);
        showVoiceStatus(`Microphone active (${targetLang}) — please speak clearly...`, "ok");
      };

      recognition.onresult = (event) => {
        const transcript =
          event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : "";
        if (transcript) {
          grievanceDesc.value = grievanceDesc.value
            ? `${grievanceDesc.value.trim()} ${transcript}`
            : transcript;
          allowDuplicateSubmit = false;
          document.getElementById("duplicateAlert").classList.add("hidden");
          showVoiceStatus(`Speech captured (${targetLang}) successfully.`, "ok");
          refreshAutoPriorityBanner();
        }
      };

      recognition.onerror = (event) => {
        setListeningUI(false);
        const errCode = event && event.error ? event.error : "unknown";
        let errMsg = `Voice recognition error (${errCode}). Click 'Simulate Voice Sample' to test offline.`;
        if (errCode === "not-allowed" || errCode === "service-not-allowed") {
          errMsg =
            "Microphone permission denied or blocked by browser (requires HTTPS or http://localhost, not file://). Allow mic access or click 'Simulate Voice Sample'.";
        } else if (errCode === "audio-capture") {
          errMsg = "No microphone found on this device. Connect a mic or click 'Simulate Voice Sample'.";
        } else if (errCode === "no-speech") {
          errMsg = "No speech was heard. Please speak closer to your microphone and try again.";
        } else if (errCode === "network") {
          errMsg = "Speech recognition service unreachable (offline or blocked). Click 'Simulate Voice Sample' for offline demo.";
        } else if (errCode === "aborted") {
          errMsg = "Voice recording stopped.";
        }
        showVoiceStatus(errMsg, "error");
      };

      recognition.onend = () => {
        setListeningUI(false);
      };

      recognition.start();
    } catch (err) {
      setListeningUI(false);
      showVoiceStatus(
        `Could not start live microphone (${err && err.message ? err.message : "blocked"}). Click 'Simulate Voice Sample' instead.`,
        "error"
      );
    }
  });

  // Document Upload + Simulated Malware Scanner + OCR Auto-Fill
  const docUpload = document.getElementById("docUpload");
  const uploadPreview = document.getElementById("uploadPreview");
  const uploadFileName = document.getElementById("uploadFileName");
  const uploadFileSize = document.getElementById("uploadFileSize");
  const uploadScanMeta = document.getElementById("uploadScanMeta");
  const scanProgressBox = document.getElementById("scanProgressBox");
  const scanProgressText = document.getElementById("scanProgressText");
  const uploadBlockedAlert = document.getElementById("uploadBlockedAlert");
  const blockedFileName = document.getElementById("blockedFileName");
  const ocrStatusMsg = document.getElementById("ocrStatusMsg");

  function clearPendingScanTimers() {
    scanTimers.forEach((tid) => clearTimeout(tid));
    scanTimers = [];
  }

  function resetDocumentState() {
    clearPendingScanTimers();
    isScanningDoc = false;
    isDocQuarantined = false;
    selectedDoc = null;
    docUpload.value = "";
    scanProgressBox.classList.add("hidden");
    uploadPreview.classList.add("hidden");
    uploadBlockedAlert.classList.add("hidden");
  }

  function runFileSecurityScan(fileName, sizeLabel, forceInfected, mimeType, rawSizeBytes) {
    clearPendingScanTimers();
    isScanningDoc = true;
    isDocQuarantined = false;
    selectedDoc = null;
    uploadPreview.classList.add("hidden");
    uploadBlockedAlert.classList.add("hidden");
    scanProgressBox.classList.remove("hidden");
    scanProgressText.textContent = `Scanning file "${fileName}"...`;

    const ext = (fileName.split(".").pop() || "BIN").toUpperCase();
    const allowedMimes = ALLOWED_EXT_MIME_MAP[ext] || null;
    const allowedExt = Boolean(allowedMimes);
    const normalizedMime = (mimeType || "").toLowerCase().trim();
    const mimeValid = !normalizedMime || (allowedMimes && allowedMimes.includes(normalizedMime));
    const oversized = typeof rawSizeBytes === "number" && rawSizeBytes > MAX_FILE_SIZE_BYTES;
    const infected =
      Boolean(forceInfected) ||
      !allowedExt ||
      !mimeValid ||
      oversized ||
      /virus|malware|infected|trojan/i.test(fileName);

    const blockReason = oversized
      ? "Exceeds 5 MB safe upload size limit"
      : !allowedExt || !mimeValid
      ? `Blocked extension/MIME mismatch (${ext}${normalizedMime ? ` / ${normalizedMime}` : ""})`
      : "Malware signature flagged by scanner";

    scanTimers.push(
      setTimeout(() => {
        scanProgressText.textContent = `MIME-type checked (${normalizedMime || ext}) & size verified — running signature heuristics...`;
      }, 350)
    );

    scanTimers.push(
      setTimeout(() => {
        isScanningDoc = false;
        scanProgressBox.classList.add("hidden");

        if (infected) {
          isDocQuarantined = true;
          selectedDoc = null;
          blockedFileName.textContent = `${fileName} (${sizeLabel}) — ${blockReason}`;
          uploadBlockedAlert.classList.remove("hidden");

          appendSecurityAlert({
            id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
            timestamp: formatTimestamp(),
            eventType: oversized ? "Oversized Upload Blocked" : "Malware / MIME Threat Blocked",
            sourceIp: `Citizen: ${citizenSession || "Guest"}`,
            details: `Quarantined "${fileName}" (${sizeLabel}): ${blockReason}.`,
            status: "Blocked"
          });

          appendAuditEntry({
            timestamp: formatTimestamp(),
            officer: "MALWARE-SCANNER",
            caseId: "PRE-SUBMIT",
            from: "Upload Attempt",
            to: "Quarantined & Blocked",
            note: `Blocked ${fileName} (${blockReason}) by ${citizenSession || "Citizen"}`
          });
          return;
        }

        selectedDoc = { name: fileName, size: sizeLabel, scannedSafe: true };
        uploadFileName.textContent = fileName;
        uploadFileSize.textContent = `(${sizeLabel})`;
        uploadScanMeta.textContent = `MIME-type checked (${normalizedMime || ext}) • Safe / No Malware Detected`;
        uploadPreview.classList.remove("hidden");
      }, 750)
    );
  }

  docUpload.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = sizeKb >= 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${sizeKb} KB`;
    runFileSecurityScan(file.name, sizeLabel, false, file.type, file.size);
  });

  document.getElementById("btnSampleDoc").addEventListener("click", () => {
    runFileSecurityScan("PPO_Copy_2025.pdf", "540 KB", false, "application/pdf", 540 * 1024);
  });

  document.getElementById("btnInfectedDoc").addEventListener("click", () => {
    runFileSecurityScan("ECHS_Claim_Trojan_Payload.exe", "184 KB", true, "application/x-msdownload", 184 * 1024);
  });

  document.getElementById("btnClearDoc").addEventListener("click", resetDocumentState);
  document.getElementById("btnClearBlockedDoc").addEventListener("click", resetDocumentState);

  // Demo OCR Auto-Fill
  document.getElementById("btnOcrAutofill").addEventListener("click", () => {
    ocrStatusMsg.textContent = "OCR Engine: Reading PPO / Discharge Book fields...";
    ocrStatusMsg.classList.remove("hidden");

    setTimeout(() => {
      document.getElementById("applicantCategory").value = "Army Veteran";
      document.getElementById("applicantName").value = "Subedar Rameshwar Tiwari (Retd)";
      problemTypeSelect.value = "Pension";
      grievanceDesc.value =
        "OCR Extracted (PPO No. S/48219/2018): SPARSH OROP-III revision arrears pending since August 2025. Request urgent verification with PCDA Allahabad.";
      ocrStatusMsg.textContent = "OCR Auto-Fill complete: Name, Category, and PPO summary populated.";
      refreshAutoPriorityBanner();
      if (!selectedDoc && !isDocQuarantined) {
        runFileSecurityScan("Scanned_PPO_Tiwari.pdf", "488 KB", false, "application/pdf", 488 * 1024);
      }
    }, 350);
  });

  // Duplicate Detection Helper
  function findPossibleDuplicate(ownerId, problemType, description) {
    const stopWords = new Set(["the", "and", "for", "with", "this", "that", "have", "from", "been", "not", "my"]);
    const tokenize = (text) =>
      new Set(
        (text || "")
          .toLowerCase()
          .replace(/[^a-z0-9\u0900-\u0d7f\s]/g, " ")
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !stopWords.has(w))
      );

    const newTokens = tokenize(description);
    if (newTokens.size === 0) return null;

    const existing = loadGrievances().filter((g) => g.ownerId === ownerId && g.status !== "Resolved");
    for (const item of existing) {
      if (item.problemType !== problemType) continue;
      const oldTokens = tokenize(item.description);
      if (oldTokens.size === 0) continue;
      let overlap = 0;
      newTokens.forEach((tok) => {
        if (oldTokens.has(tok)) overlap += 1;
      });
      const ratio = overlap / Math.min(newTokens.size, oldTokens.size);
      if (ratio >= 0.45) return item;
    }
    return null;
  }

  // Submit Grievance & Generate Receipt
  const grievanceForm = document.getElementById("grievanceForm");
  const grievanceFormCard = document.getElementById("grievanceFormCard");
  const receiptCard = document.getElementById("receiptCard");
  const duplicateAlert = document.getElementById("duplicateAlert");
  const duplicateMsg = document.getElementById("duplicateMsg");

  function populateReceipt(item) {
    lastSubmittedCase = item;
    document.getElementById("recTrackId").textContent = item.id;
    document.getElementById("recDate").textContent = item.createdAt;
    document.getElementById("recApplicant").textContent = `${item.applicantName} (${item.applicantCategory})`;
    document.getElementById("recCategory").textContent = item.problemType;
    document.getElementById("recPriority").textContent =
      item.priority === "HIGH" ? t("badgeHigh") : t("badgeNormal");
    document.getElementById("recTimeline").textContent =
      item.priority === "HIGH" ? t("timelineHigh") : t("timelineNormal");
    document.getElementById("recDocRow").textContent = item.documentName
      ? `✔ Attached Document (Scanned Safe): ${item.documentName} (${item.documentSize})`
      : "No supporting document attached.";
  }

  function submitGrievanceNow() {
    const list = loadGrievances();
    const problemType = problemTypeSelect.value;
    const description = grievanceDesc.value.trim();
    const priority = detectPriority(problemType, description);
    const sentiment = detectSentiment(problemType, description);

    const newCase = {
      id: generateTrackingId(list),
      ownerId: citizenSession,
      applicantCategory: document.getElementById("applicantCategory").value,
      applicantName: document.getElementById("applicantName").value.trim(),
      problemType,
      description,
      documentName: selectedDoc ? selectedDoc.name : "",
      documentSize: selectedDoc ? selectedDoc.size : "",
      scannedSafe: selectedDoc ? true : false,
      priority,
      sentiment,
      status: "Submitted",
      escalated: false,
      createdAtMs: Date.now(),
      createdAt: formatNow()
    };

    list.unshift(newCase);
    saveGrievances(list);
    populateReceipt(newCase);

    allowDuplicateSubmit = false;
    duplicateAlert.classList.add("hidden");
    grievanceFormCard.classList.add("hidden");
    receiptCard.classList.remove("hidden");
  }

  grievanceForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isScanningDoc) return;

    if (isDocQuarantined) {
      uploadBlockedAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!allowDuplicateSubmit) {
      const dup = findPossibleDuplicate(citizenSession, problemTypeSelect.value, grievanceDesc.value.trim());
      if (dup) {
        duplicateMsg.textContent = ` This looks very similar to your open case ${dup.id} (${dup.problemType}: "${dup.description.slice(0, 70)}...").`;
        duplicateAlert.classList.remove("hidden");
        duplicateAlert.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }

    submitGrievanceNow();
  });

  document.getElementById("btnViewExistingDup").addEventListener("click", () => {
    switchCitizenTab("track");
  });

  document.getElementById("btnSubmitAnywayDup").addEventListener("click", () => {
    allowDuplicateSubmit = true;
    submitGrievanceNow();
  });

  document.getElementById("btnPrintReceipt").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btnDownloadReceipt").addEventListener("click", () => {
    if (!lastSubmittedCase) return;
    const c = lastSubmittedCase;
    const text = [
      "==============================================",
      "VEERCARE - GRIEVANCE ACKNOWLEDGMENT RECEIPT",
      "Army Veteran & Veer Nari Welfare Portal (Prototype)",
      "==============================================",
      `Tracking ID      : ${c.id}`,
      `Submission Date  : ${c.createdAt}`,
      `Applicant        : ${c.applicantName} (${c.applicantCategory})`,
      `Category         : ${c.problemType}`,
      `Priority         : ${c.priority} (${c.sentiment || "ROUTINE"})`,
      `Expected Reply   : ${c.priority === "HIGH" ? "Within 48 Hours" : "Within 7 Working Days"}`,
      `Document Attached: ${c.documentName ? `${c.documentName} [Scanned Safe]` : "None"}`,
      "----------------------------------------------",
      "Summary:",
      c.description,
      "=============================================="
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${c.id}_Receipt.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnFileAnother").addEventListener("click", () => {
    grievanceForm.reset();
    resetDocumentState();
    allowDuplicateSubmit = false;
    duplicateAlert.classList.add("hidden");
    ocrStatusMsg.classList.add("hidden");
    autoPriorityAlert.classList.add("hidden");
    sentimentLiveRow.classList.add("hidden");
    voiceStatusText.classList.add("hidden");
    receiptCard.classList.add("hidden");
    grievanceFormCard.classList.remove("hidden");
  });

  // Citizen Track List + Visual Case Timeline (Swiggy/Zomato Style)
  const citizenSearchInput = document.getElementById("citizenSearchInput");
  citizenSearchInput.addEventListener("input", renderCitizenGrievances);

  function buildCaseTimelineHtml(g) {
    const steps = [
      { label: t("timelineStep1") },
      { label: t("timelineStep2") },
      { label: g.status === "Action Required" ? t("statusActionRequired") : t("timelineStep3") },
      { label: t("timelineStep4") }
    ];

    let doneCount = 1;
    let activeIdx = 1;
    if (g.status === "Under Review" || g.status === "Action Required") {
      doneCount = 2;
      activeIdx = 2;
    } else if (g.status === "Resolved") {
      doneCount = 4;
      activeIdx = -1;
    }

    const stepHtml = steps
      .map((st, idx) => {
        let cls = "";
        let icon = idx + 1;
        if (idx < doneCount) {
          cls = "done";
          icon = "&#10004;";
        } else if (idx === activeIdx) {
          cls = "active";
          icon = "&#9679;";
        }
        return `
          <div class="timeline-step ${cls}">
            <div class="timeline-node">${icon}</div>
            <div class="timeline-label">${escapeHtml(st.label)}</div>
          </div>
        `;
      })
      .join("");

    return `<div class="case-timeline" aria-label="Case Progress Timeline">${stepHtml}</div>`;
  }

  function handleCitizenNoticeUpload(caseId, fileName, sizeLabel, mimeType, rawSizeBytes, feedbackEl) {
    if (!feedbackEl) return;
    feedbackEl.className = "notice-scan-feedback";
    feedbackEl.textContent = `Scanning "${fileName}"...`;
    feedbackEl.classList.remove("hidden");

    const ext = (fileName.split(".").pop() || "BIN").toUpperCase();
    const allowedMimes = ALLOWED_EXT_MIME_MAP[ext] || null;
    const allowedExt = Boolean(allowedMimes);
    const normalizedMime = (mimeType || "").toLowerCase().trim();
    const mimeValid = !normalizedMime || (allowedMimes && allowedMimes.includes(normalizedMime));
    const oversized = typeof rawSizeBytes === "number" && rawSizeBytes > MAX_FILE_SIZE_BYTES;
    const infected =
      !allowedExt || !mimeValid || oversized || /virus|malware|infected|trojan/i.test(fileName);

    setTimeout(() => {
      feedbackEl.textContent = `MIME-type checked (${normalizedMime || ext}) — verifying safety...`;
    }, 300);

    setTimeout(() => {
      if (infected) {
        const reason = oversized
          ? "File exceeds 5 MB safe limit"
          : "Blocked extension/MIME mismatch or suspicious file";
        feedbackEl.className = "notice-scan-feedback voice-status-error";
        feedbackEl.textContent = `Quarantined / Blocked: ${fileName} (${reason}).`;
        appendSecurityAlert({
          id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
          timestamp: formatTimestamp(),
          eventType: "Blocked Notice Re-Upload",
          sourceIp: `Citizen: ${citizenSession || "Guest"}`,
          details: `Blocked "${fileName}" on case ${caseId}: ${reason}.`,
          status: "Blocked"
        });
        appendAuditEntry({
          timestamp: formatTimestamp(),
          officer: "MALWARE-SCANNER",
          caseId,
          from: "Notice Re-Upload",
          to: "Quarantined & Blocked",
          note: `Blocked ${fileName} (${reason})`
        });
        return;
      }

      const list = loadGrievances();
      const target = list.find((item) => item.id === caseId && item.ownerId === citizenSession);
      if (!target) return;

      target.documentName = fileName;
      target.documentSize = sizeLabel;
      target.scannedSafe = true;
      target.status = "Under Review";
      target.citizenReuploadedNotice = true;
      if (target.docNotice) {
        target.docNotice.active = false;
        target.docNotice.uploadedDoc = fileName;
        target.docNotice.resolvedAt = formatNow();
      }
      saveGrievances(list);

      appendAuditEntry({
        timestamp: formatTimestamp(),
        officer: `CITIZEN:${citizenSession}`,
        caseId: target.id,
        from: "Action Required",
        to: "Under Review",
        note: `Uploaded requested document: ${fileName} (${sizeLabel}) [Scanned Safe]`
      });

      renderCitizenGrievances();
      if (adminSession) renderAdminDashboard();
    }, 700);
  }

  function renderCitizenGrievances() {
    const container = document.getElementById("citizenGrievanceList");
    const q = citizenSearchInput.value.trim().toLowerCase();
    const myCases = loadGrievances().filter((g) => {
      if (g.ownerId !== citizenSession) return false;
      if (!q) return true;
      return (
        g.id.toLowerCase().includes(q) ||
        g.problemType.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
      );
    });

    if (myCases.length === 0) {
      container.innerHTML = `<p class="muted-text">${escapeHtml(t("noGrievances"))}</p>`;
      return;
    }

    container.innerHTML = myCases
      .map((g) => {
        const prioBadge =
          g.priority === "HIGH"
            ? `<span class="badge badge-high">${escapeHtml(t("badgeHigh"))}</span>`
            : `<span class="badge badge-normal">${escapeHtml(t("badgeNormal"))}</span>`;
        const sentimentBadge =
          (g.sentiment || detectSentiment(g.problemType, g.description)) === "CRITICAL"
            ? `<span class="badge badge-critical">${escapeHtml(t("sentimentCritical"))}</span>`
            : `<span class="badge badge-normal">${escapeHtml(t("sentimentRoutine"))}</span>`;
        const statusBadge = `<span class="badge ${getStatusBadgeClass(g.status)}">${escapeHtml(getStatusLabel(g.status))}</span>`;
        const docLine = g.documentName
          ? `<div class="helper-text">&#10004; ${escapeHtml(g.documentName)} (Scanned Safe)</div>`
          : "";

        let noticeHtml = "";
        if (g.docNotice && g.docNotice.active) {
          const docsList = (g.docNotice.requestedDocs || [])
            .map((d) => `<li>${escapeHtml(d)}</li>`)
            .join("");
          const docsSection = docsList ? `<ul class="notice-docs-list">${docsList}</ul>` : "";
          const msgSection = g.docNotice.customMessage
            ? `<div class="notice-custom-msg"><strong>Officer Note:</strong> ${escapeHtml(g.docNotice.customMessage)}</div>`
            : "";
          const inputId = `noticeFile_${escapeHtml(g.id)}`;
          noticeHtml = `
            <div class="notice-alert-box" role="alert">
              <div class="notice-alert-title">&#9888; ${escapeHtml(t("noticeAlertHeading"))}</div>
              ${docsSection}
              ${msgSection}
              <div class="notice-upload-row">
                <label for="${inputId}" class="btn btn-primary upload-btn-label">${escapeHtml(t("btnUploadMissingDoc"))}</label>
                <input id="${inputId}" type="file" accept=".pdf,.jpg,.jpeg,.png" class="sr-only" data-notice-upload="${escapeHtml(g.id)}" />
                <button type="button" class="btn btn-secondary btn-sm-inline" data-notice-sample="${escapeHtml(g.id)}">${escapeHtml(t("btnSampleNoticeDoc"))}</button>
              </div>
              <div class="notice-scan-feedback hidden" data-notice-feedback="${escapeHtml(g.id)}" aria-live="polite"></div>
            </div>
          `;
        }

        return `
          <div class="case-card ${g.priority === "HIGH" ? "case-high" : ""}" id="citizenCard_${escapeHtml(g.id)}">
            <div class="case-card-top">
              <span class="track-badge">${escapeHtml(g.id)}</span>
              <div>${prioBadge} ${sentimentBadge} ${statusBadge}</div>
            </div>
            <div><strong>${escapeHtml(g.problemType)}</strong> &bull; <span class="muted-text">${escapeHtml(g.createdAt)}</span></div>
            <p>${escapeHtml(g.description)}</p>
            ${docLine}
            ${noticeHtml}
            ${buildCaseTimelineHtml(g)}
          </div>
        `;
      })
      .join("");

    container.querySelectorAll("input[data-notice-upload]").forEach((inp) => {
      inp.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const cid = inp.getAttribute("data-notice-upload");
        const fb = container.querySelector(`[data-notice-feedback="${cid}"]`);
        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        const sizeLabel = sizeKb >= 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${sizeKb} KB`;
        handleCitizenNoticeUpload(cid, file.name, sizeLabel, file.type, file.size, fb);
      });
    });

    container.querySelectorAll("button[data-notice-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-notice-sample");
        const fb = container.querySelector(`[data-notice-feedback="${cid}"]`);
        handleCitizenNoticeUpload(cid, "Cleared_Doc.pdf", "460 KB", "application/pdf", 460 * 1024, fb);
      });
    });
  }

  // ==================== ADMIN PORTAL ====================
  const adminAuthCard = document.getElementById("adminAuthCard");
  const adminWorkspace = document.getElementById("adminWorkspace");
  const adminAuthError = document.getElementById("adminAuthError");
  const adminIdleLogoutNotice = document.getElementById("adminIdleLogoutNotice");
  const sessionCountdownBadge = document.getElementById("sessionCountdownBadge");
  const sessionCountdownVal = document.getElementById("sessionCountdownVal");
  const idleWarningBanner = document.getElementById("idleWarningBanner");
  const idleWarnSecs = document.getElementById("idleWarnSecs");

  function formatCountdown(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateIdleTimerUI() {
    sessionCountdownVal.textContent = formatCountdown(idleRemainingSecs);
    const isWarn = idleRemainingSecs <= 30;
    sessionCountdownBadge.classList.toggle("warning", isWarn);
    if (isWarn && adminSession) {
      idleWarnSecs.textContent = String(idleRemainingSecs);
      idleWarningBanner.classList.remove("hidden");
    } else {
      idleWarningBanner.classList.add("hidden");
    }
  }

  function resetIdleTimer() {
    if (!adminSession) return;
    idleRemainingSecs = IDLE_LIMIT_SECS;
    updateIdleTimerUI();
  }

  function stopIdleTimer() {
    if (idleIntervalId) {
      clearInterval(idleIntervalId);
      idleIntervalId = null;
    }
    idleWarningBanner.classList.add("hidden");
  }

  function performAdminLogout(reason) {
    const officer = adminSession || "MAJ-VERMA-01";
    if (reason === "idle") {
      appendAuditEntry({
        timestamp: formatTimestamp(),
        officer,
        caseId: "SESSION",
        from: "Active 2FA",
        to: "Auto-Logged Out (Idle)",
        note: "Zero-trust 15-minute inactivity timeout triggered."
      });
      adminIdleLogoutNotice.textContent = "Zero-Trust Session Expired: Signed out automatically due to inactivity.";
      adminIdleLogoutNotice.classList.remove("hidden");
    }
    adminSession = null;
    stopIdleTimer();
    switchAdminTab("cases");
    adminWorkspace.classList.add("hidden");
    adminAuthCard.classList.remove("hidden");
  }

  function startIdleTimer() {
    stopIdleTimer();
    idleRemainingSecs = IDLE_LIMIT_SECS;
    updateIdleTimerUI();
    idleIntervalId = setInterval(() => {
      if (!adminSession) {
        stopIdleTimer();
        return;
      }
      idleRemainingSecs = Math.max(0, idleRemainingSecs - 1);
      updateIdleTimerUI();
      if (idleRemainingSecs <= 0) {
        performAdminLogout("idle");
      }
    }, 1000);
  }

  document.addEventListener("click", (e) => {
    if (adminSession && e.target.id !== "btnTestIdleTimer") {
      resetIdleTimer();
    }
  });
  document.addEventListener("keydown", () => {
    if (adminSession) resetIdleTimer();
  });

  document.getElementById("btnTestIdleTimer").addEventListener("click", (e) => {
    e.stopPropagation();
    idleRemainingSecs = 12;
    updateIdleTimerUI();
  });

  document.getElementById("btnFillDemo2fa").addEventListener("click", () => {
    document.getElementById("officer2fa").value = "654321";
  });

  document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("officerId").value.trim();
    const pin = document.getElementById("officerPin").value.trim();
    const code = document.getElementById("officer2fa").value.trim();
    adminAuthError.classList.add("hidden");
    adminIdleLogoutNotice.classList.add("hidden");

    if (!id || pin !== "army2025" || code !== "654321") {
      adminAuthError.textContent = "Invalid credentials or 2FA code. Demo: MAJ-VERMA-01 | PIN: army2025 | 2FA: 654321";
      adminAuthError.classList.remove("hidden");
      appendSecurityAlert({
        id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
        timestamp: formatTimestamp(),
        eventType: "Failed Admin 2FA Login",
        sourceIp: "192.168.1.78 (Demo)",
        details: `Invalid PIN or 2FA token for Officer ID "${id || "unknown"}".`,
        status: "Monitoring"
      });
      return;
    }

    adminSession = id;
    document.getElementById("adminSessionName").textContent = `${adminSession} (2FA Verified)`;
    adminAuthCard.classList.add("hidden");
    adminWorkspace.classList.remove("hidden");
    startIdleTimer();
    renderAdminDashboard();
  });

  document.getElementById("btnAdminLogout").addEventListener("click", () => {
    performAdminLogout("manual");
  });

  // Admin Sub-Tabs (Cases vs Security & System Health)
  const adminTabBtnCases = document.getElementById("adminTabBtnCases");
  const adminTabBtnSecurity = document.getElementById("adminTabBtnSecurity");
  const adminTabCasesPanel = document.getElementById("adminTabCasesPanel");
  const adminTabSecurityPanel = document.getElementById("adminTabSecurityPanel");

  function switchAdminTab(tab) {
    if (tab === "security") {
      adminTabCasesPanel.classList.add("hidden");
      adminTabSecurityPanel.classList.remove("hidden");
      adminTabBtnCases.classList.remove("active");
      adminTabBtnSecurity.classList.add("active");
      renderSecurityAlerts();
    } else {
      adminTabSecurityPanel.classList.add("hidden");
      adminTabCasesPanel.classList.remove("hidden");
      adminTabBtnSecurity.classList.remove("active");
      adminTabBtnCases.classList.add("active");
    }
  }

  adminTabBtnCases.addEventListener("click", () => switchAdminTab("cases"));
  adminTabBtnSecurity.addEventListener("click", () => switchAdminTab("security"));

  // Admin Filters
  document.getElementById("adminSearchInput").addEventListener("input", (e) => {
    adminFilters.search = e.target.value.trim().toLowerCase();
    renderAdminTable();
  });

  document.getElementById("filterHighPriorityOnly").addEventListener("change", (e) => {
    adminFilters.highOnly = e.target.checked;
    renderAdminTable();
  });

  document.querySelectorAll("#typeFilterPills .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#typeFilterPills .filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      adminFilters.type = btn.getAttribute("data-type");
      renderAdminTable();
    });
  });

  document.querySelectorAll("#statusFilterPills .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#statusFilterPills .filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      adminFilters.status = btn.getAttribute("data-status");
      renderAdminTable();
    });
  });

  function updateCaseStatus(caseId, newStatus) {
    const list = loadGrievances();
    const target = list.find((g) => g.id === caseId);
    if (!target || target.status === newStatus) return;

    const oldStatus = target.status;
    target.status = newStatus;
    saveGrievances(list);

    appendAuditEntry({
      timestamp: formatTimestamp(),
      officer: adminSession || "MAJ-VERMA-01",
      caseId,
      from: oldStatus,
      to: newStatus,
      note: newStatus === "Resolved" ? "One-click resolution executed" : "Moved to active welfare review"
    });

    renderAdminDashboard();
  }

  function escalateCase(caseId) {
    const list = loadGrievances();
    const target = list.find((g) => g.id === caseId);
    if (!target || target.escalated) return;

    target.escalated = true;
    target.priority = "HIGH";
    saveGrievances(list);

    appendAuditEntry({
      timestamp: formatTimestamp(),
      officer: adminSession || "MAJ-VERMA-01",
      caseId,
      from: target.status,
      to: "Escalated -> Senior Officer",
      note: "SLA risk escalation routed to Brig. Welfare HQ."
    });

    renderAdminDashboard();
  }

  // SLA Badge Computation
  function buildSlaBadge(g) {
    if (g.status === "Resolved") {
      return `<div class="helper-text">&#10004; Closed within SLA</div>`;
    }
    const createdMs = g.createdAtMs || Date.now();
    const slaHours = g.priority === "HIGH" ? 48 : 168; // 48h vs 7 days
    const elapsedHours = Math.max(0, (Date.now() - createdMs) / HOUR_MS);
    const leftHours = Math.max(0, Math.round(slaHours - elapsedHours));

    if (g.priority === "HIGH") {
      const warnCls = leftHours <= 12 ? "badge-sla-warn" : "badge-sla";
      return `<div class="helper-text"><span class="badge ${warnCls}">48h SLA &bull; ${leftHours}h left</span></div>`;
    }
    const leftDays = Math.max(1, Math.ceil(leftHours / 24));
    return `<div class="helper-text"><span class="badge badge-sla">7-Day SLA &bull; ${leftDays}d left</span></div>`;
  }

  // AI Reply Assistant Modal
  const aiReplyModal = document.getElementById("aiReplyModal");
  const aiReplyMeta = document.getElementById("aiReplyMeta");
  const aiReplyTextarea = document.getElementById("aiReplyTextarea");
  const aiReplyCopiedMsg = document.getElementById("aiReplyCopiedMsg");
  let activeReplyCaseId = null;

  function buildAiReplyDraft(g) {
    const salutation = `Respected ${g.applicantName},`;
    let body =
      `We have reviewed your grievance (${g.id}) regarding ${g.problemType}. Our Army Welfare Cell desk is coordinating directly with the concerned record office.`;
    if (g.problemType === "Medical") {
      body =
        `Your urgent ECHS Medical grievance (${g.id}) has been prioritized under our 48-hour medical SLA. Your attached document has been verified safe and forwarded to the Regional ECHS Polyclinic Officer-in-Charge for immediate referral/card clearance.`;
    } else if (g.problemType === "Pension") {
      body =
        `Your SPARSH Pension grievance (${g.id}) has been verified and tagged for PCDA / CPPC reconciliation. Our pension desk has initiated PPO cross-check and will update your credit status shortly.`;
    } else if (g.problemType === "Housing") {
      body =
        `Your AWPO Housing inquiry (${g.id}) is under active review with the Welfare Housing Desk. Allotment records are being verified for prompt clarification.`;
    }

    return [
      salutation,
      "",
      body,
      "",
      `Tracking ID: ${g.id}`,
      "Warm regards,",
      `${adminSession || "MAJ-VERMA-01"} — Army Welfare Officer, VeerCare Desk`
    ].join("\n");
  }

  function openAiReplyModal(caseId) {
    const g = loadGrievances().find((item) => item.id === caseId);
    if (!g) return;
    activeReplyCaseId = g.id;
    aiReplyMeta.textContent = `Case ${g.id} • ${g.applicantName} (${g.problemType})`;
    aiReplyTextarea.value = buildAiReplyDraft(g);
    aiReplyCopiedMsg.classList.add("hidden");
    aiReplyModal.classList.remove("hidden");
  }

  document.getElementById("btnCloseAiReply").addEventListener("click", () => {
    aiReplyModal.classList.add("hidden");
  });
  aiReplyModal.addEventListener("click", (e) => {
    if (e.target === aiReplyModal) aiReplyModal.classList.add("hidden");
  });

  document.getElementById("btnCopyAiReply").addEventListener("click", async () => {
    const text = aiReplyTextarea.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        aiReplyTextarea.select();
        document.execCommand("copy");
      }
    } catch {
      aiReplyTextarea.select();
    }
    aiReplyCopiedMsg.textContent = "✔ Copied to clipboard & logged.";
    aiReplyCopiedMsg.classList.remove("hidden");

    if (activeReplyCaseId) {
      appendAuditEntry({
        timestamp: formatTimestamp(),
        officer: adminSession || "MAJ-VERMA-01",
        caseId: activeReplyCaseId,
        from: "Officer Desk",
        to: "AI Reply Copied",
        note: "Polite SPARSH/ECHS response template copied for veteran dispatch."
      });
      renderAuditLog();
    }
  });

  // Welfare Document Request Notice Modal Logic
  const docNoticeModal = document.getElementById("docNoticeModal");
  const docNoticeMeta = document.getElementById("docNoticeMeta");
  const docNoticeForm = document.getElementById("docNoticeForm");
  const docNoticeMessage = document.getElementById("docNoticeMessage");
  const docNoticeError = document.getElementById("docNoticeError");
  const adminCitizenUploadBanner = document.getElementById("adminCitizenUploadBanner");
  let activeNoticeCaseId = null;

  function openDocNoticeModal(caseId) {
    if (!adminSession) return;
    const g = loadGrievances().find((item) => item.id === caseId);
    if (!g) return;
    activeNoticeCaseId = g.id;
    docNoticeMeta.textContent = `Case ${g.id} • ${g.applicantName} (${g.problemType})`;
    docNoticeError.classList.add("hidden");
    docNoticeMessage.value = (g.docNotice && g.docNotice.customMessage) || "";
    const existingDocs = new Set((g.docNotice && g.docNotice.requestedDocs) || []);
    document.querySelectorAll("#docNoticeCheckboxes input[type='checkbox']").forEach((cb) => {
      cb.checked = existingDocs.has(cb.value);
    });
    docNoticeModal.classList.remove("hidden");
  }

  document.getElementById("btnCloseDocNotice").addEventListener("click", () => {
    docNoticeModal.classList.add("hidden");
  });
  docNoticeModal.addEventListener("click", (e) => {
    if (e.target === docNoticeModal) docNoticeModal.classList.add("hidden");
  });

  docNoticeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!activeNoticeCaseId || !adminSession) return;

    const selectedDocs = Array.from(
      document.querySelectorAll("#docNoticeCheckboxes input[type='checkbox']:checked")
    ).map((cb) => cb.value);
    const customMsg = docNoticeMessage.value.trim();

    if (selectedDocs.length === 0 && !customMsg) {
      docNoticeError.textContent = "Please select at least one required document or enter a custom message.";
      docNoticeError.classList.remove("hidden");
      return;
    }

    const list = loadGrievances();
    const target = list.find((item) => item.id === activeNoticeCaseId);
    if (!target) return;

    const oldStatus = target.status;
    target.status = "Action Required";
    target.citizenReuploadedNotice = false;
    target.docNotice = {
      active: true,
      requestedDocs: selectedDocs,
      customMessage: customMsg,
      sentBy: adminSession,
      sentAt: formatNow()
    };
    saveGrievances(list);

    const summaryNote = [
      selectedDocs.length ? `Docs: ${selectedDocs.join(", ")}` : "",
      customMsg ? `Note: ${customMsg}` : ""
    ]
      .filter(Boolean)
      .join(" | ");

    appendAuditEntry({
      timestamp: formatTimestamp(),
      officer: adminSession,
      caseId: target.id,
      from: oldStatus,
      to: "Action Required",
      note: `Welfare Notice sent (${summaryNote})`
    });

    docNoticeModal.classList.add("hidden");
    renderAdminDashboard();
    if (citizenSession === target.ownerId) {
      renderCitizenGrievances();
    }
  });

  function renderAdminDashboard() {
    const all = loadGrievances();
    document.getElementById("statTotalVal").textContent = all.length;
    document.getElementById("statHighVal").textContent = all.filter((g) => g.priority === "HIGH").length;
    document.getElementById("statReviewVal").textContent = all.filter((g) => g.status === "Under Review").length;
    document.getElementById("statResolvedVal").textContent = all.filter((g) => g.status === "Resolved").length;

    const reuploadedCases = all.filter((g) => g.citizenReuploadedNotice && g.status !== "Resolved");
    if (reuploadedCases.length > 0) {
      const ids = reuploadedCases.map((c) => c.id).join(", ");
      adminCitizenUploadBanner.textContent = `✔ Citizen Document Received: Missing document uploaded & scanned safe for ${ids}. Case moved back to Under Review.`;
      adminCitizenUploadBanner.classList.remove("hidden");
    } else {
      adminCitizenUploadBanner.classList.add("hidden");
    }

    renderAdminTable();
    renderAuditLog();
    renderSecurityAlerts();
  }

  function renderAdminTable() {
    const tbody = document.getElementById("adminTableBody");
    const all = loadGrievances();

    const sorted = [...all].sort((a, b) => {
      if (a.status === "Resolved" && b.status !== "Resolved") return 1;
      if (a.status !== "Resolved" && b.status === "Resolved") return -1;
      if (a.escalated && !b.escalated) return -1;
      if (!a.escalated && b.escalated) return 1;
      if (a.priority === "HIGH" && b.priority !== "HIGH") return -1;
      if (a.priority !== "HIGH" && b.priority === "HIGH") return 1;
      return 0;
    });

    const filtered = sorted.filter((g) => {
      if (adminFilters.type !== "ALL" && g.problemType !== adminFilters.type) return false;
      if (adminFilters.status !== "ALL" && g.status !== adminFilters.status) return false;
      if (adminFilters.highOnly && g.priority !== "HIGH") return false;
      if (adminFilters.search) {
        const hay = `${g.id} ${g.applicantName} ${g.problemType} ${g.description}`.toLowerCase();
        if (!hay.includes(adminFilters.search)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="muted-text">No matching cases found.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map((g) => {
        const isHigh = g.priority === "HIGH";
        const sentiment = g.sentiment || detectSentiment(g.problemType, g.description);
        const prioBadge = isHigh
          ? `<span class="badge badge-high">${escapeHtml(t("badgeHigh"))}</span>`
          : `<span class="badge badge-normal">${escapeHtml(t("badgeNormal"))}</span>`;
        const sentimentBadge =
          sentiment === "CRITICAL"
            ? `<div class="helper-text"><span class="badge badge-critical">${escapeHtml(t("sentimentCritical"))}</span></div>`
            : `<div class="helper-text"><span class="badge badge-normal">${escapeHtml(t("sentimentRoutine"))}</span></div>`;
        const escalatedBadge = g.escalated
          ? `<div class="helper-text"><span class="badge badge-escalated">ESCALATED: Brig. HQ</span></div>`
          : "";
        const statusBadge = `<span class="badge ${getStatusBadgeClass(g.status)}">${escapeHtml(getStatusLabel(g.status))}</span>`;
        const slaHtml = buildSlaBadge(g);
        const docHtml = g.documentName
          ? `<div class="helper-text">&#10004; ${escapeHtml(g.documentName)} (Scanned Safe)</div>`
          : "";
        const reuploadBadge =
          g.citizenReuploadedNotice && g.status !== "Resolved"
            ? `<div class="helper-text"><span class="badge badge-reuploaded">&#10004; Citizen Uploaded Requested Doc</span></div>`
            : "";
        const pendingNoticeBadge =
          g.docNotice && g.docNotice.active
            ? `<div class="helper-text"><span class="badge badge-action-required">Notice Pending Citizen Upload</span></div>`
            : "";

        const acctBlocked = isAccountBlocked(g.ownerId);
        const acctBadge = acctBlocked
          ? `<div class="helper-text"><span class="badge badge-acct-blocked">${escapeHtml(t("acctBlocked"))}</span></div>`
          : `<div class="helper-text"><span class="badge badge-acct-active">${escapeHtml(t("acctActive"))}</span></div>`;

        const reviewBtn =
          g.status === "Submitted"
            ? `<button type="button" class="btn-action-sm btn-review" data-action="review" data-id="${escapeHtml(g.id)}">${escapeHtml(t("btnReview"))}</button>`
            : "";
        const sendNoticeBtn =
          g.status !== "Resolved"
            ? `<button type="button" class="btn-action-sm btn-send-notice" data-action="send-notice" data-id="${escapeHtml(g.id)}">${escapeHtml(t("btnSendNotice"))}</button>`
            : "";
        const resolveBtn =
          g.status !== "Resolved"
            ? `<button type="button" class="btn-action-sm btn-resolve" data-action="resolve" data-id="${escapeHtml(g.id)}">${escapeHtml(t("btnResolve"))}</button>`
            : `<span class="muted-text">&#10004; Closed</span>`;
        const escalateBtn =
          g.status !== "Resolved" && !g.escalated
            ? `<button type="button" class="btn-action-sm btn-escalate" data-action="escalate" data-id="${escapeHtml(g.id)}">${escapeHtml(t("btnEscalate"))}</button>`
            : "";
        const draftReplyBtn = `<button type="button" class="btn-action-sm btn-ai-reply" data-action="draft-reply" data-id="${escapeHtml(g.id)}">${escapeHtml(t("btnDraftReply"))}</button>`;
        const blockAcctBtn = !acctBlocked
          ? `<button type="button" class="btn-action-sm btn-block-acct" data-action="block-account" data-owner="${escapeHtml(g.ownerId)}">${escapeHtml(t("btnBlockAccount"))}</button>`
          : "";
        const inspectBtn = `<button type="button" class="btn-action-sm btn-inspect-acct" data-action="view-case-ai" data-owner="${escapeHtml(g.ownerId)}">${escapeHtml(t("btnViewCaseAi"))}</button>`;

        return `
          <tr class="${isHigh ? "row-high-priority" : ""}">
            <td>
              <strong>${escapeHtml(g.id)}</strong>
              <div class="helper-text">${escapeHtml(g.createdAt)}</div>
              ${slaHtml}
            </td>
            <td>
              <strong>${escapeHtml(g.applicantName)}</strong>
              <div class="helper-text">${escapeHtml(g.applicantCategory)} &bull; ID: ${escapeHtml(g.ownerId)}</div>
              ${acctBadge}
            </td>
            <td>
              <strong>${escapeHtml(g.problemType)}</strong>
              <div>${escapeHtml(g.description)}</div>
              ${docHtml}
              ${reuploadBadge}
              ${pendingNoticeBadge}
            </td>
            <td>${prioBadge}${sentimentBadge}${escalatedBadge}</td>
            <td>${statusBadge}</td>
            <td>
              <div class="action-stack">
                ${reviewBtn}
                ${sendNoticeBtn}
                ${resolveBtn}
                ${escalateBtn}
                ${draftReplyBtn}
                ${blockAcctBtn}
                ${inspectBtn}
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const owner = btn.getAttribute("data-owner");
        const act = btn.getAttribute("data-action");
        if (act === "resolve") updateCaseStatus(id, "Resolved");
        else if (act === "review") updateCaseStatus(id, "Under Review");
        else if (act === "send-notice") openDocNoticeModal(id);
        else if (act === "escalate") escalateCase(id);
        else if (act === "draft-reply") openAiReplyModal(id);
        else if (act === "block-account") blockCitizenAccount(owner);
        else if (act === "view-case-ai") openWelfareInspectModal(owner);
      });
    });
  }

  function renderSecurityAlerts() {
    const tbody = document.getElementById("securityAlertsBody");
    if (!tbody) return;
    const alerts = loadSecurityAlerts();

    tbody.innerHTML = alerts
      .map((a) => {
        const isLocked = a.status === "IP Flagged & Blocked";
        const badgeCls = isLocked ? "badge-resolved" : a.status === "Blocked" ? "badge-high" : "badge-review";
        const actionBtn = isLocked
          ? `<span class="muted-text">&#128274; Locked</span>`
          : `<button type="button" class="btn-action-sm btn-lock-ip" data-alert-id="${escapeHtml(a.id)}">${escapeHtml(t("btnLockIp"))}</button>`;

        return `
          <tr>
            <td>${escapeHtml(a.timestamp)}</td>
            <td><strong>${escapeHtml(a.eventType)}</strong></td>
            <td><code>${escapeHtml(a.sourceIp)}</code></td>
            <td>${escapeHtml(a.details)}</td>
            <td><span class="badge ${badgeCls}">${escapeHtml(a.status)}</span></td>
            <td>${actionBtn}</td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("button[data-alert-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const aid = btn.getAttribute("data-alert-id");
        const alertsList = loadSecurityAlerts();
        const target = alertsList.find((item) => item.id === aid);
        if (!target) return;
        target.status = "IP Flagged & Blocked";
        saveStore(STORAGE_KEYS.SECURITY_ALERTS, alertsList);

        appendAuditEntry({
          timestamp: formatTimestamp(),
          officer: adminSession || "MAJ-VERMA-01",
          caseId: target.id,
          from: "Security Alert",
          to: "IP Flagged & Blocked",
          note: `Locked source ${target.sourceIp} (${target.eventType})`
        });

        renderSecurityAlerts();
        renderAuditLog();
      });
    });
  }

  function renderAuditLog() {
    const container = document.getElementById("auditLogList");
    const log = loadAuditLog();
    container.innerHTML = log
      .map(
        (entry) => `
        <div class="audit-entry">
          [${escapeHtml(entry.timestamp)}] | Officer: <strong>${escapeHtml(entry.officer)}</strong> |
          Case: <strong>${escapeHtml(entry.caseId)}</strong> |
          ${escapeHtml(entry.from)} &rarr; <strong>${escapeHtml(entry.to)}</strong>
          (${escapeHtml(entry.note)})
        </div>
      `
      )
      .join("");
  }

  // ==================== WELFARE ACCOUNT BLOCK & READ-ONLY INSPECTOR ====================
  const welfareInspectModal = document.getElementById("welfareInspectModal");
  const welfareInspectHeaderBox = document.getElementById("welfareInspectHeaderBox");
  const welfareInspectCases = document.getElementById("welfareInspectCases");
  const welfareInspectAiLog = document.getElementById("welfareInspectAiLog");

  function blockCitizenAccount(ownerId) {
    if (!adminSession || !ownerId) return;
    const blockedMap = loadBlockedAccounts();
    if (blockedMap[ownerId] && blockedMap[ownerId].blocked) return;

    const nowTs = formatTimestamp();
    blockedMap[ownerId] = {
      blocked: true,
      reason: "Deceased Veteran / Welfare Case Protection",
      blockedBy: adminSession,
      timestamp: nowTs
    };
    saveStore(STORAGE_KEYS.BLOCKED_ACCOUNTS, blockedMap);

    appendSecurityAlert({
      id: `SEC-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: nowTs,
      eventType: "Account Deactivated (Welfare Protection)",
      sourceIp: `Account: ${ownerId}`,
      details: `Marked Deceased/Blocked by ${adminSession}. Read-only welfare inspection active.`,
      status: "Blocked"
    });

    appendAuditEntry({
      timestamp: nowTs,
      officer: adminSession,
      caseId: ownerId,
      from: "Active Citizen Account",
      to: "Blocked — Welfare Only",
      note: "Deceased Veteran / Welfare Case Protection activated."
    });

    // If that citizen happened to be signed in on the same browser, terminate immediately
    if (citizenSession === ownerId) {
      document.getElementById("btnCitizenLogout").click();
    }

    renderAdminDashboard();
  }

  function openWelfareInspectModal(ownerId) {
    if (!adminSession || !ownerId) return;
    const blockedRec = getBlockedRecord(ownerId);
    const isBlocked = Boolean(blockedRec && blockedRec.blocked);
    const statusBadge = isBlocked
      ? `<span class="badge badge-acct-blocked">${escapeHtml(t("acctBlocked"))}</span>`
      : `<span class="badge badge-acct-active">${escapeHtml(t("acctActive"))}</span>`;

    const metaLine = isBlocked
      ? `<div class="helper-text">Blocked by <strong>${escapeHtml(blockedRec.blockedBy)}</strong> at ${escapeHtml(blockedRec.timestamp)} &bull; Reason: ${escapeHtml(blockedRec.reason)}</div>`
      : `<div class="helper-text">Read-only Welfare Officer verification view for citizen account.</div>`;

    welfareInspectHeaderBox.innerHTML = `
      <div><strong>Citizen Account / Owner ID:</strong> <code>${escapeHtml(ownerId)}</code> ${statusBadge}</div>
      ${metaLine}
    `;

    const cases = loadGrievances().filter((g) => g.ownerId === ownerId);
    if (cases.length === 0) {
      welfareInspectCases.innerHTML = `<p class="muted-text">No grievances filed under this account.</p>`;
    } else {
      welfareInspectCases.innerHTML = cases
        .map((c) => {
          const docLine = c.documentName
            ? `<div class="helper-text">&#10004; Attached Document: ${escapeHtml(c.documentName)} (${escapeHtml(c.documentSize || "Verified")}) [Scanned Safe]</div>`
            : `<div class="helper-text">No supporting document attached.</div>`;
          return `
            <div class="inspect-case-item">
              <div><strong>${escapeHtml(c.id)}</strong> &bull; ${escapeHtml(c.problemType)} &bull; <strong>${escapeHtml(c.priority)}</strong> &bull; ${escapeHtml(c.status)}</div>
              <div class="helper-text">Applicant: ${escapeHtml(c.applicantName)} (${escapeHtml(c.applicantCategory)}) &bull; ${escapeHtml(c.createdAt)}</div>
              <p>${escapeHtml(c.description)}</p>
              ${docLine}
            </div>
          `;
        })
        .join("");
    }

    const aiHistory = loadCitizenAiHistory(ownerId);
    if (aiHistory.length === 0) {
      welfareInspectAiLog.innerHTML = `<p class="muted-text">No saved VeerCare AI conversation history for this account.</p>`;
    } else {
      welfareInspectAiLog.innerHTML = aiHistory
        .map((entry) => {
          const isUser = entry.role === "user";
          const cls = isUser ? "ai-msg ai-msg-user" : "ai-msg ai-msg-bot";
          const badgeHtml = entry.badgeText
            ? `<div class="ai-detect-badge ${entry.badgeHigh ? "ai-detect-high" : "ai-detect-normal"}">${escapeHtml(entry.badgeText)}</div>`
            : "";
          return `
            <div class="${cls}">
              <div>${escapeHtml(entry.text)}</div>
              ${badgeHtml}
              <div class="helper-text">${escapeHtml(entry.timestamp || "")}</div>
            </div>
          `;
        })
        .join("");
    }

    welfareInspectModal.classList.remove("hidden");
  }

  document.getElementById("btnCloseWelfareInspect").addEventListener("click", () => {
    welfareInspectModal.classList.add("hidden");
  });
  welfareInspectModal.addEventListener("click", (e) => {
    if (e.target === welfareInspectModal) welfareInspectModal.classList.add("hidden");
  });

  // ==================== VEERCARE SAHAYAK AI ASSISTANT (LOGIN-GATED) ====================
  const aiFabBtn = document.getElementById("aiFabBtn");
  const aiChatDrawer = document.getElementById("aiChatDrawer");
  const btnCloseAiDrawer = document.getElementById("btnCloseAiDrawer");
  const aiChatMessages = document.getElementById("aiChatMessages");
  const aiChatForm = document.getElementById("aiChatForm");
  const aiChatInput = document.getElementById("aiChatInput");
  const btnAiChatMic = document.getElementById("btnAiChatMic");
  let aiInitialized = false;

  function classifyAiIntent(text) {
    const lower = (text || "").toLowerCase();
    let category = "Other";
    if (/(echs|hospital|medical|doctor|medicine|icu|cardiac|surgery|dialysis|ambulance|cancer|अस्पताल|चिकित्सा|दवा|हस्पताल|रुग्णालय|மருத்துவ|হাসপাতাল)/i.test(lower)) {
      category = "Medical";
    } else if (/(pension|sparsh|ppo|arrears|orop|bank|ifsc|pcda|पेंशन|पेन्शन|ஓய்வூதியம்|পেনশন)/i.test(lower)) {
      category = "Pension";
    } else if (/(housing|awpo|flat|quarter|allotment|plot|आवास|घर|ਰਿਹਾਇਸ਼|गृहनिर्माण|வீட்டுவசதி|আবাসন)/i.test(lower)) {
      category = "Housing";
    } else if (/(canteen|csd|grocery|smart card|कैंटीन|कॅन्टीन|कंटीन|கேன்டீன்|ক্যান্টিন)/i.test(lower)) {
      category = "Canteen";
    }

    const priority = detectPriority(category, text);
    const sentiment = detectSentiment(category, text);
    const sla = priority === "HIGH" ? "48h SLA" : "7-Day SLA";
    return { category, priority, sentiment, sla };
  }

  function appendAiUserBubble(text, persist) {
    const div = document.createElement("div");
    div.className = "ai-msg ai-msg-user";
    div.textContent = text;
    aiChatMessages.appendChild(div);
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    if (persist && citizenSession) {
      saveCitizenAiTurn(citizenSession, { role: "user", text });
    }
  }

  function appendAiBotBubble(htmlContent, bindActionsFn, persistTurn) {
    const div = document.createElement("div");
    div.className = "ai-msg ai-msg-bot";
    div.innerHTML = htmlContent;
    aiChatMessages.appendChild(div);
    if (typeof bindActionsFn === "function") {
      bindActionsFn(div);
    }
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    if (persistTurn && citizenSession) {
      saveCitizenAiTurn(citizenSession, persistTurn);
    }
  }

  function clearAiSessionUI() {
    aiInitialized = false;
    aiChatMessages.innerHTML = "";
    aiChatInput.value = "";
    toggleAiDrawer(false);
  }

  function renderLoginGateMessage() {
    appendAiBotBubble(
      `<div><strong>${escapeHtml(t("aiLoginGateMsg"))}</strong></div>
       <div class="ai-helpline-inline">
         <a href="tel:1800114115">&#9742; ${escapeHtml(t("helplineEchs"))}</a>
         <a href="tel:18001805325">&#9742; ${escapeHtml(t("helplineSparsh"))}</a>
         <a href="tel:1800112025">&#9742; ${escapeHtml(t("helplineWelfare"))}</a>
       </div>`
    );
  }

  function appendAiNoticeReminders(ownerId) {
    if (!ownerId) return;
    const pendingCases = loadGrievances().filter(
      (g) => g.ownerId === ownerId && g.docNotice && g.docNotice.active
    );
    pendingCases.forEach((c) => {
      const docs = (c.docNotice.requestedDocs || []).map((d) => escapeHtml(d)).join(", ");
      const msg = c.docNotice.customMessage ? `<div><em>"${escapeHtml(c.docNotice.customMessage)}"</em></div>` : "";
      appendAiBotBubble(
        `<div class="ai-detect-badge ai-detect-high">&#9888; ${escapeHtml(t("noticeAlertHeading"))} (${escapeHtml(c.id)})</div>
         ${docs ? `<div><strong>Requested:</strong> ${docs}</div>` : ""}
         ${msg}
         <div class="ai-msg-actions">
           <button type="button" class="ai-action-btn" data-ai-act="go-upload-notice" data-case="${escapeHtml(c.id)}">${escapeHtml(t("btnUploadMissingDoc"))}</button>
         </div>`,
        (node) => {
          node.querySelector("[data-ai-act='go-upload-notice']").addEventListener("click", () => {
            switchPortal("citizen");
            switchCitizenTab("track");
            const cardEl = document.getElementById(`citizenCard_${c.id}`);
            if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        }
      );
    });
  }

  function restoreCitizenAiChat(ownerId) {
    aiChatMessages.innerHTML = "";
    aiInitialized = true;
    const saved = loadCitizenAiHistory(ownerId);
    if (saved.length === 0) {
      appendAiBotBubble(`<span id="aiWelcomeText">${escapeHtml(t("aiWelcomeMsg"))}</span>`);
      appendAiNoticeReminders(ownerId);
      return;
    }

    const divider = document.createElement("div");
    divider.className = "ai-restored-divider";
    divider.textContent = `${t("aiRestoredBanner")} (${ownerId})`;
    aiChatMessages.appendChild(divider);

    saved.forEach((turn) => {
      if (turn.role === "user") {
        appendAiUserBubble(turn.text, false);
      } else {
        const badgeHtml = turn.badgeText
          ? `<div class="ai-detect-badge ${turn.badgeHigh ? "ai-detect-high" : "ai-detect-normal"}">${escapeHtml(turn.badgeText)}</div>`
          : "";
        const fillBtnHtml =
          turn.category && turn.fillText
            ? `<div class="ai-msg-actions"><button type="button" class="ai-action-btn" data-ai-act="restore-fill">${escapeHtml(t("aiBtnFillForm"))}</button></div>`
            : "";

        appendAiBotBubble(
          `<div>${escapeHtml(turn.text)}</div>${badgeHtml}${fillBtnHtml}`,
          (node) => {
            const btn = node.querySelector("[data-ai-act='restore-fill']");
            if (btn) {
              btn.addEventListener("click", () => {
                fillFormFromAi(turn.category, turn.fillText);
              });
            }
          }
        );
      }
    });
    appendAiNoticeReminders(ownerId);
  }

  function initAiChat() {
    if (aiInitialized) return;
    aiInitialized = true;
    if (citizenSession) {
      restoreCitizenAiChat(citizenSession);
    } else {
      appendAiBotBubble(`<span id="aiWelcomeText">${escapeHtml(t("aiWelcomeMsg"))}</span>`);
      renderLoginGateMessage();
    }
  }

  function toggleAiDrawer(forceOpen) {
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : aiChatDrawer.classList.contains("hidden");
    if (shouldOpen) initAiChat();
    aiChatDrawer.classList.toggle("hidden", !shouldOpen);
    aiFabBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    if (shouldOpen) {
      aiChatInput.focus();
    }
  }

  function fillFormFromAi(category, summaryText) {
    if (!citizenSession) {
      renderLoginGateMessage();
      return;
    }
    switchPortal("citizen");
    receiptCard.classList.add("hidden");
    grievanceFormCard.classList.remove("hidden");
    switchCitizenTab("file");

    problemTypeSelect.value = category;
    grievanceDesc.value = summaryText;
    allowDuplicateSubmit = false;
    duplicateAlert.classList.add("hidden");
    refreshAutoPriorityBanner();

    grievanceFormCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function replyWithLatestCaseStatus() {
    if (!citizenSession) {
      renderLoginGateMessage();
      return;
    }

    const myCases = loadGrievances().filter((g) => g.ownerId === citizenSession);
    if (myCases.length === 0) {
      const emptyMsg = `You have no submitted grievances under account ${citizenSession} yet.`;
      appendAiBotBubble(escapeHtml(emptyMsg), null, { role: "bot", text: emptyMsg });
      return;
    }

    const latest = myCases[0];
    const prioText = latest.priority === "HIGH" ? "HIGH PRIORITY (48h SLA)" : "STANDARD (7-Day SLA)";
    const badgeCls = latest.priority === "HIGH" ? "ai-detect-high" : "ai-detect-normal";
    const summaryLine = `Latest case for ${citizenSession}: ${latest.id} (${latest.problemType}) — Status: ${getStatusLabel(latest.status)}`;

    appendAiBotBubble(
      `<div>Latest case for <strong>${escapeHtml(citizenSession)}</strong>:</div>
       <div><strong>Tracking ID:</strong> ${escapeHtml(latest.id)}</div>
       <div><strong>Category:</strong> ${escapeHtml(latest.problemType)} &bull; <strong>Status:</strong> ${escapeHtml(getStatusLabel(latest.status))}</div>
       <div class="ai-detect-badge ${badgeCls}">${escapeHtml(prioText)}</div>
       <div class="ai-msg-actions">
         <button type="button" class="ai-action-btn" data-ai-act="open-track">View Full Timeline</button>
       </div>`,
      (node) => {
        node.querySelector("[data-ai-act='open-track']").addEventListener("click", () => {
          switchPortal("citizen");
          switchCitizenTab("track");
        });
      },
      {
        role: "bot",
        text: summaryLine,
        badgeText: prioText,
        badgeHigh: latest.priority === "HIGH"
      }
    );
    appendAiNoticeReminders(citizenSession);
  }

  function handleAiChip(chipType) {
    initAiChat();
    if (chipType === "sla") {
      if (citizenSession) appendAiUserBubble(t("aiChipSla"), true);
      else appendAiUserBubble(t("aiChipSla"), false);
      const slaText =
        "HIGH PRIORITY (48-Hour SLA): Assigned to Medical / ECHS or urgent keywords (hospital, ICU, surgery, urgent). STANDARD (7-Day SLA): Assigned to routine Pension, Housing, or Canteen cases.";
      appendAiBotBubble(
        `<div><strong>How VeerCare Priority &amp; SLA Works:</strong></div>
         <div>&bull; <strong>HIGH PRIORITY (48-Hour SLA):</strong> Automatically assigned to all <em>Medical / ECHS</em> cases or descriptions with urgent words (hospital, ICU, surgery, stopped, urgent).</div>
         <div>&bull; <strong>STANDARD (7-Day SLA):</strong> Assigned to routine Pension, Housing, or Canteen inquiries.</div>
         <div>&bull; Unresolved urgent cases show live countdowns and can be escalated to a Senior Officer.</div>`,
        null,
        citizenSession ? { role: "bot", text: slaText } : null
      );
      return;
    }

    if (chipType === "helpline") {
      appendAiUserBubble(t("aiChipHelpline"), Boolean(citizenSession));
      appendAiBotBubble(
        `<div><strong>Tap a 24x7 Helpline to Call:</strong></div>
         <div class="ai-helpline-inline">
           <a href="tel:1800114115">&#9742; ${escapeHtml(t("helplineEchs"))}</a>
           <a href="tel:18001805325">&#9742; ${escapeHtml(t("helplineSparsh"))}</a>
           <a href="tel:1800112025">&#9742; ${escapeHtml(t("helplineWelfare"))}</a>
         </div>`,
        null,
        citizenSession
          ? { role: "bot", text: "Shared 24x7 Emergency Helplines (ECHS 1800-114-115, SPARSH 1800-180-5325, Welfare 1800-11-2025)." }
          : null
      );
      return;
    }

    // Private actions below require citizen OTP login
    if (!citizenSession) {
      appendAiUserBubble(chipType === "medical" ? t("aiChipMedical") : t("aiChipStatus"), false);
      renderLoginGateMessage();
      return;
    }

    if (chipType === "medical") {
      appendAiUserBubble(t("aiChipMedical"), true);
      const sampleText =
        "Urgent medical assistance required: My ECHS card renewal and hospital cardiac referral are pending. Request priority clearance.";
      fillFormFromAi("Medical", sampleText);
      const botMsg = "Pre-filled an urgent Medical (ECHS) grievance into your form.";
      const badgeStr = "AI Detected: Medical • HIGH PRIORITY • 48h SLA";
      appendAiBotBubble(
        `<div>${escapeHtml(botMsg)}</div>
         <div class="ai-detect-badge ai-detect-high">${escapeHtml(badgeStr)}</div>`,
        null,
        {
          role: "bot",
          text: botMsg,
          category: "Medical",
          fillText: sampleText,
          badgeText: badgeStr,
          badgeHigh: true
        }
      );
    } else if (chipType === "status") {
      appendAiUserBubble(t("aiChipStatus"), true);
      replyWithLatestCaseStatus();
    }
  }

  function handleUserAiMessage(rawText) {
    const text = (rawText || "").trim();
    if (!text) return;
    initAiChat();

    const lower = text.toLowerCase();
    if (/(helpline|phone|call|number|toll)/i.test(lower)) {
      appendAiUserBubble(text, Boolean(citizenSession));
      appendAiBotBubble(
        `<div><strong>Tap a 24x7 Helpline to Call:</strong></div>
         <div class="ai-helpline-inline">
           <a href="tel:1800114115">&#9742; ${escapeHtml(t("helplineEchs"))}</a>
           <a href="tel:18001805325">&#9742; ${escapeHtml(t("helplineSparsh"))}</a>
           <a href="tel:1800112025">&#9742; ${escapeHtml(t("helplineWelfare"))}</a>
         </div>`,
        null,
        citizenSession
          ? { role: "bot", text: "Shared 24x7 Emergency Helplines." }
          : null
      );
      return;
    }

    if (!citizenSession) {
      appendAiUserBubble(text, false);
      renderLoginGateMessage();
      return;
    }

    appendAiUserBubble(text, true);

    if (/(status|track|latest|my case|vc-2025)/i.test(lower)) {
      replyWithLatestCaseStatus();
      return;
    }
    if (/(sla|priority|hours|48h|timeline)/i.test(lower) && !/(echs|hospital|pension|housing|canteen)/i.test(lower)) {
      const slaText =
        "HIGH PRIORITY (48-Hour SLA): Medical / ECHS or urgent cases. STANDARD (7-Day SLA): Routine Pension, Housing, or Canteen cases.";
      appendAiBotBubble(`<div>${escapeHtml(slaText)}</div>`, null, { role: "bot", text: slaText });
      return;
    }

    const analysis = classifyAiIntent(text);
    const badgeCls = analysis.priority === "HIGH" ? "ai-detect-high" : "ai-detect-normal";
    const prioLabel = analysis.priority === "HIGH" ? "HIGH PRIORITY" : "STANDARD";
    const badgeStr = `AI Detected: ${analysis.category} • ${prioLabel} • ${analysis.sla}`;
    const replyText = "I analyzed your message and prepared the best category for your grievance:";

    appendAiBotBubble(
      `<div>${escapeHtml(replyText)}</div>
       <div class="ai-detect-badge ${badgeCls}">${escapeHtml(badgeStr)}</div>
       <div class="ai-msg-actions">
         <button type="button" class="ai-action-btn" data-ai-act="fill-form">${escapeHtml(t("aiBtnFillForm"))}</button>
       </div>`,
      (node) => {
        node.querySelector("[data-ai-act='fill-form']").addEventListener("click", () => {
          fillFormFromAi(analysis.category, text);
          const filledNotice = `Filled your ${analysis.category} details into the form! Add your Name & Rank and press Submit.`;
          appendAiBotBubble(`<div>${escapeHtml(filledNotice)}</div>`, null, {
            role: "bot",
            text: filledNotice
          });
        });
      },
      {
        role: "bot",
        text: replyText,
        category: analysis.category,
        fillText: text,
        badgeText: badgeStr,
        badgeHigh: analysis.priority === "HIGH"
      }
    );
  }

  aiFabBtn.addEventListener("click", () => toggleAiDrawer());
  btnCloseAiDrawer.addEventListener("click", () => toggleAiDrawer(false));

  document.querySelectorAll("#aiChipRow .ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      handleAiChip(chip.getAttribute("data-ai-chip"));
    });
  });

  aiChatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = aiChatInput.value;
    aiChatInput.value = "";
    handleUserAiMessage(val);
  });

  btnAiChatMic.addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      initAiChat();
      appendAiBotBubble(
        `<div>Live voice is not supported in this browser (use Chrome/Edge on HTTPS or localhost). You can type below or tap a quick chip above!</div>`
      );
      return;
    }
    try {
      const chatRec = new SpeechRec();
      chatRec.lang = VOICE_LANG_CODES[currentLang] || "en-IN";
      chatRec.interimResults = false;
      chatRec.maxAlternatives = 1;
      btnAiChatMic.classList.add("listening");
      chatRec.onresult = (event) => {
        const spoken =
          event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : "";
        if (spoken) handleUserAiMessage(spoken);
      };
      chatRec.onerror = (ev) => {
        btnAiChatMic.classList.remove("listening");
        initAiChat();
        appendAiBotBubble(
          `<div>Microphone unavailable (${escapeHtml(ev && ev.error ? ev.error : "blocked")}). Please type your issue below or tap <strong>File Urgent Medical Case</strong>.</div>`
        );
      };
      chatRec.onend = () => {
        btnAiChatMic.classList.remove("listening");
      };
      chatRec.start();
    } catch {
      btnAiChatMic.classList.remove("listening");
    }
  });

  // Initialize safely after DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applyLanguage(currentLang));
  } else {
    applyLanguage(currentLang);
  }
})();
