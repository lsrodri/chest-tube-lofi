/* =========================================================================
    1. LOCALIZED UI STRINGS (EN / DE)
    ========================================================================= */
const UI_STRINGS = {
    en: {
        pageTitle: "Lo-Fi Wireframe - Chest Tube Insertion (10-Step Simulator UI)",
        researcherBadge: "XR Lo-Fi Testbed",
        frameBezel: "[Frame: 1024×768 iPad Bezel]",
        frameFill: "[Frame: Fill Browser Viewport]",
        jumpLabel: "Jump:",
        stepPrefix: "Step",
        resetSessionBar: "[RESET SESSION]",
        resetSessionTitle: "Reset all step verifications",
        logReady: "LOG READY (0 events)",
        exportCsvBar: "[EXPORT CSV]",
        viewLogBar: "[VIEW LOG]",
        hideBar: "[Hide Bar]",
        hideBarTitle: "Hide utility bar for full-bleed DevTools screenshot",
        restoreBar: "[+ Researcher Bar]",
        textModePrefix: "TEXT MODE:",
        textModeCompact: "COMPACT",
        textModeFull: "FULL",
        textModeTitle: "Toggle persistent text mode between compact and full",
        langToggleTitle: "Switch interface language between English and German",
        completedBadge: "COMPLETED",
        completedTitle: "All 10 Core Chest Tube Steps Verified",
        sessionSummaryPill: "SESSION SUMMARY",
        stepOfBadge: (n) => `STEP ${n} / 10`,
        stepOfText: (n) => `Step ${n} of 10`,
        statePills: {
            A: "STATE A: BRIEFING / EXECUTION",
            B: "STATE B: VIDEO DEMO OVERLAY",
            C: (qId) => `STATE C: SELF-CHECK (${qId})`,
            D: (qId) => `STATE D: REMEDIATION GATE (${qId})`
        },
        // State A
        criticalCueHeader: "CRITICAL PERCEPTION & SAFETY CUE (P/C ELEMENT)",
        fullPromptHeader: "SYSTEM ACTION PROMPT (FULL BRIEFING VIEW)",
        compactListBtn: "COMPACT LIST",
        compactListBtnTitle: "Return to compact list for this step",
        compactPromptHeader: "COMPACT / HANDS BUSY MODE (TAP TO PREVIEW FULL TEXT)",
        compactPromptAria: "Expand compact checklist to full text for this step",
        handsBusyTag: "Hands-Busy Mode",
        verificationGateHeader: (n) => `STEP ${n} VERIFICATION GATE STATUS:`,
        statusPending: "[ ] PENDING",
        statusVerified: "[OK] VERIFIED",
        statusNeedsFix: "[REVIEW] NEEDS FIX",
        badgePlay: "PLAY",
        watchDemoBtn: "Watch Demo Video",
        watchDemoSub: "Optional visual instruction with playback controls",
        badgeNext: "NEXT",
        proceedToStep: (n) => `Proceed to Step ${n}`,
        completeProcedureBtn: "Complete Procedure",
        allChecksVerifiedSub: (n) => `All checks verified for Step ${n}`,
        badgeCheck: "CHECK",
        taskPerformedBtn: "Task Performed — Verify Step",
        answerChecksSub: (count) => `Answer ${count} diagnostic self-check${count > 1 ? "s" : ""}`,
        // State B
        demoVideoBanner: (n, title) => `DEMO VIDEO: STEP ${n} — ${title}`,
        splitAttentionTag: "INSTRUCTIONS HIDDEN TO PREVENT SPLIT-ATTENTION",
        demoFocusTag: "DEMO FOCUS:",
        scrubLabel: "SCRUB:",
        badgePause: "PAUSE",
        labelPause: "Pause",
        labelPlay: "Play",
        badgeBack: "BACK",
        badgeRestart: "RESTART",
        labelRewatch: "Rewatch",
        badgeExit: "EXIT",
        labelBackToTask: "Back to Task",
        // State C
        selfCheckCounter: (cur, total) => `DIAGNOSTIC SELF-CHECK ${cur} OF ${total}`,
        inspectTrainerHint: "Inspect your physical setup on the trainer",
        tabPending: "[ ]",
        tabVerified: "[OK]",
        tabFailed: "[REVIEW]",
        verifiedBanner: (qId) => `OK ${qId} VERIFIED - OPTIMAL PHYSICAL STATE CONFIRMED`,
        gateUnlocked: "Gate Unlocked",
        proceedToStepFull: (n, title) => `Proceed to Step ${n}: ${title}`,
        completeAndSummary: "Complete Procedure & View Summary",
        continueToQuestion: (label) => `Continue to ${label}`,
        lockedQuizPrompt: "[LOCKED: Select the option card above that matches your physical state on the trainer]",
        backToStepInstructions: (n) => `Back to Step ${n} Instructions`,
        // State D
        badgeAlert: "ALERT",
        deviationDetected: (qLabel) => `PROCEDURAL DEVIATION DETECTED (${qLabel})`,
        deviationCategoryPrefix: "Deviation Category:",
        reportedStateHeader: "REPORTED PHYSICAL STATE ON SIMULATOR:",
        clinicalRiskHeader: "CLINICAL RISK & POTENTIAL PATIENT HARM:",
        physicalFixHeader: "REQUIRED PHYSICAL FIX ON SIMULATOR TRAINER",
        stepGateLocked: (n) => `Step ${n} Gate Locked`,
        badgeReview: "REVIEW",
        reviewInstructionsBtn: "Review Instructions",
        watchDemoShortBtn: "Watch Demo",
        badgeRollback: "ROLLBACK",
        rollbackToStepBtn: (n) => `Roll Back to Step ${n}`,
        checkOtherQuestionBtn: (qId) => `Check ${qId} First`,
        badgeRetry: "RETRY",
        fixedOnTrainerBtn: "Fixed on Trainer — Re-Verify",
        // State DONE
        doneBanner: "PROCEDURE COMPLETE — ALL 10 CORE STEPS VERIFIED",
        doneSubTag: "Bülau Thoracic Drainage",
        doneHeading: "Chest Tube Insertion & Functional Check Completed",
        doneDescription: "All 10 procedural steps and diagnostic self-checks on the simulator have been verified. You can now export the session interaction telemetry CSV for your usability analysis.",
        metricTotalEvents: "TOTAL UI EVENTS",
        metricDemoVideos: "DEMO VIDEOS",
        metricDeviations: "DEVIATIONS CAUGHT",
        metricTextToggles: "TEXT TOGGLES",
        metricRollbacks: "TRACT ROLLBACKS",
        badgeLog: "LOG",
        inspectCsvBtn: "Inspect / Copy CSV Log",
        badgeSave: "SAVE",
        downloadCsvBtn: "Download Session CSV",
        badgeReset: "RESET",
        newParticipantBtn: "Start New Participant Session",
        // Telemetry Modal
        modalTitle: "Session Telemetry Log (CSV Format)",
        modalSubtitle: "Tracks task-switching, video playback controls, text toggles, language switches, quiz attempts, and remediation loops.",
        modalClose: "[CLOSE]",
        copyReady: "Ready to copy or download.",
        copySuccess: "Copied CSV to clipboard.",
        copyCsvBtn: "[COPY CSV TO CLIPBOARD]",
        downloadCsvModalBtn: "[DOWNLOAD CSV FILE]",
        // Canvas Schematic Labels
        canvas: {
            hudTag: (n) => `[WIREFRAME SIMULATOR FEED — STEP ${n} ANIMATION]`,
            parietalPleura: "PARIETAL PLEURA",
            rib4: "RIB 4",
            nvBundle: "NV Bundle (Avoid)",
            rib5Upper: "RIB 5 (Upper Edge ↑)",
            s1Trocar: "1. Pull Out Obsolete Trocar →",
            s1Tip: "← 1 cm Soft Tip Protruding",
            s1Clamp: "2. Clamp Forceps Flush 1 cm Behind Tip",
            s2Pec: "Pectoralis Major",
            s2Lat: "Latissimus Dorsi",
            s2Ics: "4th/5th ICS (1 Hand-Width Below Axilla)",
            s2Incision: "4–5 cm Incision (Cutis & Subcutis Only)",
            s3Caption: "Closed Curved Scissors (Convexity Cranial) → Upper Rib Edge",
            s4Guard: "DEPTH STOP HAND",
            s4Lor: "LOSS OF RESISTANCE (STOP)",
            s5Caption: "Spread ≥ 1 Finger Width (Perpendicular Posture)",
            s6ScisOut: "↑ Open Scissors Out",
            s6FingerIn: "↓ Index Finger In (Opposing Motion)",
            s7Caption: "360° Sweep Inside Pleura — Finger Remains Parked",
            s8Caption: "1 cm Drain Tip Touches Fingertip → Align → Unclamp",
            s9Caption: "All Side Holes Intrathoracic (Over Guiding Finger)",
            s10Caption: "Respiratory Fogging Verified + Finger Out + Drain Clamped"
        }
    },
    de: {
        pageTitle: "Lo-Fi Wireframe - Thoraxdrainageanlage (10-Schritte-Simulator-UI)",
        researcherBadge: "XR Lo-Fi Testbed",
        frameBezel: "[Rahmen: 1024×768 iPad-Bezel]",
        frameFill: "[Rahmen: Browserfenster füllen]",
        jumpLabel: "Sprung:",
        stepPrefix: "Schritt",
        resetSessionBar: "[SITZUNG ZURÜCKSETZEN]",
        resetSessionTitle: "Alle Schrittprüfungen zurücksetzen",
        logReady: "LOG BEREIT (0 Ereignisse)",
        exportCsvBar: "[CSV EXPORTIEREN]",
        viewLogBar: "[LOG ANZEIGEN]",
        hideBar: "[Leiste ausblenden]",
        hideBarTitle: "Forschungsleiste für Vollbildansicht ausblenden",
        restoreBar: "[+ Forschungsleiste]",
        textModePrefix: "TEXTMODUS:",
        textModeCompact: "KOMPAKT",
        textModeFull: "VOLLSTÄNDIG",
        textModeTitle: "Dauerhaften Textmodus zwischen Kompakt und Vollständig umschalten",
        langToggleTitle: "Sprache zwischen Englisch und Deutsch umschalten",
        completedBadge: "ABGESCHLOSSEN",
        completedTitle: "Alle 10 Kernschritte der Thoraxdrainage verifiziert",
        sessionSummaryPill: "SITZUNGSZUSAMMENFASSUNG",
        stepOfBadge: (n) => `SCHRITT ${n} / 10`,
        stepOfText: (n) => `Schritt ${n} von 10`,
        statePills: {
            A: "STATUS A: ANWEISUNG / AUSFÜHRUNG",
            B: "STATUS B: DEMO-VIDEO-ANSICHT",
            C: (qId) => `STATUS C: SELBSTPRÜFUNG (${qId})`,
            D: (qId) => `STATUS D: KORREKTUR-SPERRE (${qId})`
        },
        // State A
        criticalCueHeader: "KRITISCHER WAHRNEHMUNGS- & SICHERHEITSHINWEIS (P/C-ELEMENT)",
        fullPromptHeader: "HANDLUNGSANWEISUNG (VOLLSTÄNDIGE ANSICHT)",
        compactListBtn: "KOMPAKTE LISTE",
        compactListBtnTitle: "Für diesen Schritt zur kompakten Liste zurückkehren",
        compactPromptHeader: "KOMPAKT- / HANDS-BUSY-MODUS (TIPPEN FÜR VOLLTEXT)",
        compactPromptAria: "Kompakte Checkliste für diesen Schritt auf Volltext erweitern",
        handsBusyTag: "Hands-Busy-Modus",
        verificationGateHeader: (n) => `PRÜFSTATUS FÜR SCHRITT ${n}:`,
        statusPending: "[ ] AUSSTEHEND",
        statusVerified: "[OK] VERIFIZIERT",
        statusNeedsFix: "[PRÜFEN] KORREKTUR NÖTIG",
        badgePlay: "PLAY",
        watchDemoBtn: "Demo-Video ansehen",
        watchDemoSub: "Optionale visuelle Anleitung mit Wiedergabesteuerung",
        badgeNext: "WEITER",
        proceedToStep: (n) => `Weiter zu Schritt ${n}`,
        completeProcedureBtn: "Prozedur abschließen",
        allChecksVerifiedSub: (n) => `Alle Prüfungen für Schritt ${n} verifiziert`,
        badgeCheck: "PRÜFEN",
        taskPerformedBtn: "Ausgeführt — Schritt verifizieren",
        answerChecksSub: (count) => `${count} diagnostische Kontrollfrage${count > 1 ? "n" : ""} beantworten`,
        // State B
        demoVideoBanner: (n, title) => `DEMO-VIDEO: SCHRITT ${n} — ${title}`,
        splitAttentionTag: "TEXT ZUR VERMEIDUNG VON SPLIT-ATTENTION AUSGEBLENDET",
        demoFocusTag: "VIDEO-FOKUS:",
        scrubLabel: "ZEITLEISTE:",
        badgePause: "PAUSE",
        labelPause: "Pause",
        labelPlay: "Abspielen",
        badgeBack: "ZURÜCK",
        badgeRestart: "NEUSTART",
        labelRewatch: "Erneut ansehen",
        badgeExit: "ZURÜCK",
        labelBackToTask: "Zur Aufgabe",
        // State C
        selfCheckCounter: (cur, total) => `DIAGNOSTISCHE SELBSTPRÜFUNG ${cur} VON ${total}`,
        inspectTrainerHint: "Überprüfen Sie Ihren physischen Aufbau am Simulator",
        tabPending: "[ ]",
        tabVerified: "[OK]",
        tabFailed: "[PRÜFEN]",
        verifiedBanner: (qId) => `OK ${qId} VERIFIZIERT — OPTIMALER PHYSISCHER ZUSTAND BESTÄTIGT`,
        gateUnlocked: "Sperre freigegeben",
        proceedToStepFull: (n, title) => `Weiter zu Schritt ${n}: ${title}`,
        completeAndSummary: "Prozedur abschließen & Übersicht anzeigen",
        continueToQuestion: (label) => `Weiter zu ${label}`,
        lockedQuizPrompt: "[GESPERRT: Wählen Sie oben die Antwortkarte, die Ihrem Zustand am Simulator entspricht]",
        backToStepInstructions: (n) => `Zurück zu den Anweisungen (Schritt ${n})`,
        // State D
        badgeAlert: "HINWEIS",
        deviationDetected: (qLabel) => `ABWEICHUNG IM ABLAUF ERKANNT (${qLabel})`,
        deviationCategoryPrefix: "Abweichungskategorie:",
        reportedStateHeader: "GEMELDETER PHYSISCHER ZUSTAND AM SIMULATOR:",
        clinicalRiskHeader: "KLINISCHES RISIKO UND MÖGLICHER PATIENTENSCHADEN:",
        physicalFixHeader: "ERFORDERLICHE PHYSISCHE KORREKTUR AM SIMULATOR",
        stepGateLocked: (n) => `Schritt-${n}-Sperre aktiv`,
        badgeReview: "ANSEHEN",
        reviewInstructionsBtn: "Anweisungen prüfen",
        watchDemoShortBtn: "Demo ansehen",
        badgeRollback: "ZURÜCK",
        rollbackToStepBtn: (n) => `Zurück zu Schritt ${n}`,
        checkOtherQuestionBtn: (qId) => `Zuerst ${qId} prüfen`,
        badgeRetry: "ERNEUT",
        fixedOnTrainerBtn: "Am Trainer korrigiert — Erneut prüfen",
        // State DONE
        doneBanner: "PROZEDUR ABGESCHLOSSEN — ALLE 10 KERNSCHRITTE VERIFIZIERT",
        doneSubTag: "Thoraxdrainage nach Bülau",
        doneHeading: "Thoraxdrainageanlage & Funktionskontrolle abgeschlossen",
        doneDescription: "Alle 10 Prozedurschritte und diagnostischen Selbstprüfungen am Simulator wurden verifiziert. Sie können nun das Interaktions-Telemetrieprotokoll als CSV für Ihre Usability-Auswertung exportieren.",
        metricTotalEvents: "UI-EREIGNISSE GESAMT",
        metricDemoVideos: "DEMO-VIDEOS",
        metricDeviations: "ERKANNTE ABWEICHUNGEN",
        metricTextToggles: "TEXTMODUS-WECHSEL",
        metricRollbacks: "ZUGANGS-RÜCKSCHRITTE",
        badgeLog: "LOG",
        inspectCsvBtn: "CSV-Log ansehen / kopieren",
        badgeSave: "SPEICHERN",
        downloadCsvBtn: "Sitzungs-CSV herunterladen",
        badgeReset: "NEU",
        newParticipantBtn: "Neue Teilnehmenden-Sitzung starten",
        // Telemetry Modal
        modalTitle: "Sitzungs-Telemetrieprotokoll (CSV-Format)",
        modalSubtitle: "Protokolliert Aufgabenwechsel, Videosteuerung, Textmodus-Wechsel, Sprachwechsel, Prüfantworten und Korrekturschleifen.",
        modalClose: "[SCHLIESSEN]",
        copyReady: "Bereit zum Kopieren oder Herunterladen.",
        copySuccess: "CSV in die Zwischenablage kopiert.",
        copyCsvBtn: "[CSV IN ZWISCHENABLAGE KOPIEREN]",
        downloadCsvModalBtn: "[CSV-DATEI HERUNTERLADEN]",
        // Canvas Schematic Labels
        canvas: {
            hudTag: (n) => `[WIREFRAME-SIMULATOR-ANSICHT — SCHRITT-${n}-ANIMATION]`,
            parietalPleura: "PLEURA PARIETALIS",
            rib4: "RIPPE 4",
            nvBundle: "Gefäß-Nerven-Bündel (schonen)",
            rib5Upper: "RIPPE 5 (Oberrand ↑)",
            s1Trocar: "1. Obsoleten Trokar herausziehen →",
            s1Tip: "← 1 cm weiche Spitze überstehend",
            s1Clamp: "2. Kornzange bündig 1 cm hinter der Spitze ansetzen",
            s2Pec: "M. pectoralis major",
            s2Lat: "M. latissimus dorsi",
            s2Ics: "4./5. ICR (1 Handbreite unter Axilla)",
            s2Incision: "4–5 cm Hautschnitt (nur Cutis & Subcutis)",
            s3Caption: "Geschlossene gebogene Schere (Konvexität kranial) → Rippenoberrand",
            s4Guard: "TIEFENBEGRENZUNG",
            s4Lor: "WIDERSTANDSVERLUST (STOPP)",
            s5Caption: "Aufspreizen ≥ 1 Fingerbreite (frontale Haltung)",
            s6ScisOut: "↑ Geöffnete Schere heraus",
            s6FingerIn: "↓ Zeigefinger hinein (gegenläufig)",
            s7Caption: "360°-Austastung in der Pleura — Finger bleibt geparkt",
            s8Caption: "1-cm-Drainagespitze an Fingerspitze → Ausrichten → Öffnen",
            s9Caption: "Alle Seitenlöcher intrathorakal (über Leitfinger)",
            s10Caption: "Beschlagen geprüft + Finger heraus + Drainage abgeklemmt"
        }
    }
};

/* =========================================================================
    2. COMPLETE BILINGUAL 10-STEP CLINICAL DATASET (EN & DE, OPTION-LEVEL)
    ========================================================================= */
const STEPS_DATA = [
    {
        stepNumber: 1,
        shortTitle: {
            en: "Select & Prepare Drainage Tube",
            de: "Drainageschlauch auswählen und vorbereiten"
        },
        actionPrompt: {
            en: "Select the appropriate chest tube caliber for your patient and estimate the target insertion depth. Completely remove the metal trocar. Using your dominant hand, clamp the dressing forceps (Kornzange) firmly 1 cm behind the drainage tip.",
            de: "Wählen Sie das passende Kaliber der Thoraxdrainage für Ihren Patienten und schätzen Sie die angestrebte Einführtiefe ab. Entfernen Sie den Metalltrokar vollständig. Setzen Sie die Kornzange mit Ihrer dominanten Hand fest 1 cm hinter der Drainagespitze an."
        },
        compactBullets: {
            en: [
                "1. Estimate tube length & caliber for patient",
                "2. Pull out and discard metal trocar completely",
                "3. Clamp Kornzange firmly 1 cm behind drain tip (dominant hand)"
            ],
            de: [
                "1. Länge und Kaliber patientenabhängig abschätzen",
                "2. Metalltrokar vollständig herausziehen und entsorgen",
                "3. Kornzange fest 1 cm hinter der Drainagespitze ansetzen (dominante Hand)"
            ]
        },
        criticalCue: {
            en: "Verify lumen and side holes are intact. Ensure clamped forceps sit flush without widening the tube profile, leaving 1 cm of soft tip protruding.",
            de: "Vergewissern Sie sich, dass Lumen und Seitenlöcher intakt sind. Achten Sie darauf, dass die angesetzte Kornzange bündig sitzt, ohne das Profil des Schlauchs zu verbreitern, und 1 cm der weichen Spitze übersteht."
        },
        demoFocus: {
            en: "Estimating insertion length against thorax, complete removal of obsolete metal trocar, and clamping Kornzange flush 1 cm behind the tip in dominant hand.",
            de: "Einführtiefe am Thorax abschätzen, obsoleten Metalltrokar vollständig entfernen und Kornzange bündig 1 cm hinter der Spitze in der dominanten Hand ansetzen."
        },
        videoDescription: {
            en: "Show the clinician estimating the target insertion length by holding the chest tube against the thorax, pulling the obsolete inner metal trocar completely out of the lumen and discarding it, verifying the side holes, and clamping the dressing forceps (Kornzange) firmly and flush 1 cm behind the tip in the dominant hand so 1 cm of soft tip protrudes.",
            de: "Zeigt die behandelnde Person beim Abschätzen der Ziel-Einführtiefe durch Anhalten des Drainageschlauchs an den Thorax, beim vollständigen Herausziehen und Entsorgen des obsoleten inneren Metalltrokars aus dem Lumen, beim Überprüfen der Seitenlöcher sowie beim festen, bündigen Ansetzen der Kornzange 1 cm hinter der Spitze in der dominanten Hand, sodass 1 cm der weichen Spitze übersteht."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q1.1",
                label: {
                    en: "Q1.1: Tube & Trocar State",
                    de: "Q1.1: Zustand von Drainage und Trokar"
                },
                questionText: {
                    en: "Look at the drainage tube you selected: how is the inner metal trocar currently positioned?",
                    de: "Betrachten Sie den ausgewählten Drainageschlauch: Wie ist der innere Metalltrokar derzeit positioniert?"
                },
                gateBadge: {
                    en: "HARD BLOCK: FIX BEFORE PROCEEDING",
                    de: "Harte Sperre: Vor dem Fortfahren beheben"
                },
                options: [
                    {
                        text: {
                            en: "The trocar has been completely pulled out and set aside; only the flexible tube with intact side holes remains.",
                            de: "Der Trokar wurde vollständig herausgezogen und beiseitegelegt; nur noch der flexible Schlauch mit intakten Seitenlöchern ist vorhanden."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "The trocar is pulled back a few centimeters so the soft tip is free, but the metal rod remains inside the tube to stiffen it.",
                            de: "Der Trokar ist einige Zentimeter zurückgezogen, sodass die weiche Spitze frei liegt, der Metallstab verbleibt jedoch zur Versteifung im Schlauch."
                        },
                        isOptimal: false,
                        category: { en: "Partial Trocar Error", de: "Fehler: Teilweise zurückgezogener Trokar" },
                        riskText: {
                            en: "Even when partially retracted, an internal metal trocar creates a rigid spear that can slip forward or force the drain straight through lung parenchyma, heart, diaphragm, liver, or spleen instead of following the intrapleural plane.",
                            de: "Selbst teilweise zurückgezogen wirkt ein innenliegender Metalltrokar wie ein starrer Spieß, der nach vorne rutschen oder die Drainage direkt durch Lungenparenchym, Herz, Zwerchfell, Leber oder Milz zwingen kann, anstatt der intrapleuralen Ebene zu folgen."
                        },
                        fixText: {
                            en: "Pull the metal trocar completely out of the chest tube and set it aside so only the flexible drain remains.",
                            de: "Ziehen Sie den Metalltrokar vollständig aus dem Drainageschlauch heraus und legen Sie ihn beiseite, sodass nur noch die flexible Drainage verbleibt."
                        }
                    },
                    {
                        text: {
                            en: "The trocar is still fully inserted up to the tip of the drain.",
                            de: "Der Trokar ist noch vollständig bis in die Spitze der Drainage eingeführt."
                        },
                        isOptimal: false,
                        category: { en: "Critical Trocar Hazard", de: "Kritische Trokargefahr" },
                        riskText: {
                            en: "Inserting a chest tube with a seated metal trocar is obsolete and carries a high risk of fatal perforation of the lung, heart, great vessels, liver, or spleen.",
                            de: "Die Einlage einer Thoraxdrainage mit eingesetztem Metalltrokar ist obsolet und birgt ein hohes Risiko für eine tödliche Perforation von Lunge, Herz, großen Gefäßen, Leber oder Milz."
                        },
                        fixText: {
                            en: "Completely pull out and discard the metal trocar from the tube before clamping the forceps or approaching the thorax.",
                            de: "Ziehen Sie den Metalltrokar vollständig aus dem Schlauch heraus und entsorgen Sie ihn, bevor Sie die Kornzange ansetzen oder sich dem Thorax nähern."
                        }
                    },
                    {
                        text: {
                            en: "The trocar is removed, but I selected a thin-caliber drain despite suspecting a hemothorax (or did not estimate insertion depth against the chest).",
                            de: "Der Trokar wurde entfernt, ich habe jedoch trotz Verdachts auf einen Hämatothorax eine dünnkalibrige Drainage gewählt (oder die Einführtiefe nicht am Thorax abgeschätzt)."
                        },
                        isOptimal: false,
                        category: { en: "Caliber / Length Estimation Error", de: "Fehler bei Kaliber- / Längenschätzung" },
                        riskText: {
                            en: "Too narrow a drain clogs quickly with blood clots and fails to evacuate a hemothorax; skipping external depth estimation increases the risk of leaving side holes outside the pleura or over-inserting into mediastinal structures.",
                            de: "Eine zu dünne Drainage verlegt sich rasch durch Blutkoagel und kann einen Hämatothorax nicht suffizient entlasten; das Auslassen der äußeren Tiefenschätzung erhöht das Risiko, dass Seitenlöcher extrapleural verbleiben oder die Drainage zu tief in mediastinale Strukturen vorgeschoben wird."
                        },
                        fixText: {
                            en: "Switch to an appropriately sized large-bore drain for a suspected hemothorax and hold the tube along the thorax from the incision site toward the target region to note your target centimeter mark.",
                            de: "Wechseln Sie bei Verdacht auf einen Hämatothorax auf eine ausreichend großlumige Drainage und halten Sie den Schlauch von der Insertionsstelle in Richtung Zielregion an den Thorax, um Ihre Ziel-Zentimetermarkierung festzulegen."
                        }
                    }
                ]
            },
            {
                id: "Q1.2",
                label: {
                    en: "Q1.2: Forceps Clamping Position",
                    de: "Q1.2: Ansatzposition der Kornzange"
                },
                questionText: {
                    en: "Where and how are the dressing forceps (Kornzange) clamped onto the drain in your dominant hand?",
                    de: "Wo und wie ist die Kornzange in Ihrer dominanten Hand an der Drainage angesetzt?"
                },
                gateBadge: {
                    en: "HARD BLOCK: FIX BEFORE PROCEEDING",
                    de: "Harte Sperre: Vor dem Fortfahren beheben"
                },
                options: [
                    {
                        text: {
                            en: "Clamped firmly 1 cm behind the tip so the soft tip protrudes, with the jaws flush so they barely widen the tube's profile.",
                            de: "Fest 1 cm hinter der Spitze angesetzt, sodass die weiche Spitze übersteht und die Branchen bündig anliegen, ohne das Schlauchprofil nennenswert zu verbreitern."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Clamped 3–4 cm behind the tip, leaving a long floppy section of tubing ahead of the forceps.",
                            de: "3-4 cm hinter der Spitze angesetzt, sodass ein langes, nachgiebiges Schlauchstück über die Kornzange hinausragt."
                        },
                        isOptimal: false,
                        category: { en: "Over-Protrusion Error", de: "Fehler: Zu langer Überstand" },
                        riskText: {
                            en: "A long unsupported tip bends or kinks against tissue layers during insertion, causing you to lose tactile tip-to-fingertip rendezvous and directional control in Step 8.",
                            de: "Eine lange, ungestützte Spitze knickt beim Einführen an Gewebeschichten ab oder biegt sich weg, wodurch Sie in Schritt 8 den taktilen Kontakt zwischen Drainagespitze und Fingerspitze sowie die Richtungskontrolle verlieren."
                        },
                        fixText: {
                            en: "Unclamp the dressing forceps and re-clamp firmly ~1 cm behind the drainage tip so only a short, controllable 1 cm soft tip protrudes.",
                            de: "Öffnen Sie die Kornzange und setzen Sie sie etwa 1 cm hinter der Drainagespitze erneut fest an, sodass nur eine kurze, gut kontrollierbare weiche Spitze von 1 cm übersteht."
                        }
                    },
                    {
                        text: {
                            en: "Clamped directly across the very tip of the drainage tube so nothing protrudes past the metal jaws.",
                            de: "Direkt an der äußersten Spitze des Drainageschlauchs angesetzt, sodass nichts über die Metallbranchen hinausragt."
                        },
                        isOptimal: false,
                        category: { en: "Tip-Flush Clamping Error", de: "Fehler: Bündiges Fassen direkt an der Spitze" },
                        riskText: {
                            en: "Clamping directly across the tip crushes or damages the drain, leads with hard metal jaws (risking parenchymal injury), and prevents soft tip-to-fingertip contact in Step 8.",
                            de: "Das direkte Fassen an der Spitze quetscht oder beschädigt die Drainage, führt harte Metallbranchen voraus (Risiko einer Parenchymverletzung) und verhindert den weichen Spitze-zu-Finger-Kontakt in Schritt 8."
                        },
                        fixText: {
                            en: "Release the forceps and re-clamp firmly ~1 cm proximal to the tip so 1 cm of soft tubing extends beyond the jaws.",
                            de: "Lösen Sie die Kornzange und setzen Sie sie etwa 1 cm proximal der Spitze erneut fest an, sodass 1 cm des weichen Schlauchs über die Branchen hinausragt."
                        }
                    },
                    {
                        text: {
                            en: "Clamped 1 cm behind the tip, but the forceps sit loosely or at a tilted angle that widens the cross-section.",
                            de: "1 cm hinter der Spitze angesetzt, die Kornzange sitzt jedoch locker oder verkantet und vergrößert so den Querschnitt."
                        },
                        isOptimal: false,
                        category: { en: "Loose / Tilted Grip Error", de: "Fehler: Lockerer / verkanteter Sitz" },
                        riskText: {
                            en: "A tilted grip widens the combined instrument-tube profile and traumatizes the intercostal tract, while a loose grip lets the tube slip off the forceps mid-insertion.",
                            de: "Ein verkanteter Sitz vergrößert das gemeinsame Profil aus Instrument und Schlauch und traumatisiert den Interkostalkanal, während ein lockerer Sitz zum Abrutschen der Drainage während des Einführens führt."
                        },
                        fixText: {
                            en: "Open the forceps, align the jaws flush and parallel along the tube axis 1 cm behind the tip, and lock the ratchet firmly.",
                            de: "Öffnen Sie die Kornzange, richten Sie die Branchen 1 cm hinter der Spitze bündig und parallel zur Schlauchachse aus und lassen Sie die Raste fest einrasten."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 2,
        shortTitle: {
            en: "Landmark Identification & Skin Incision",
            de: "Landmarken-Identifikation & Hautschnitt"
        },
        actionPrompt: {
            en: "Palpate the Triangle of Safety (4th/5th intercostal space, one patient hand-width below the axilla) with your non-dominant hand. Make a 4–5 cm skin incision starting from the lateral edge of the pectoralis major, directed dorsally along the rib course through cutis and subcutis. Safely set down the scalpel.",
            de: "Tasten Sie mit der nicht-dominanten Hand das Triangle of Safety (4./5. Interkostalraum, eine Patientenhandbreite unterhalb der Axilla). Führen Sie einen 4-5 cm langen Hautschnitt vom lateralen Rand des M. pectoralis major nach dorsal entlang des Rippenverlaufs durch Cutis und Subcutis. Legen Sie das Skalpell anschließend sicher ab."
        },
        compactBullets: {
            en: [
                "1. Palpate 4th/5th ICS (1 hand-width below axilla)",
                "2. Incise 4–5 cm from pec major dorsally along rib (cutis & subcutis only)",
                "3. Safely set down scalpel on tray"
            ],
            de: [
                "1. 4./5. ICR tasten (1 Handbreite unterhalb der Axilla)",
                "2. Schnitt 4-5 cm vom M. pectoralis major nach dorsal entlang der Rippe (nur Cutis & Subcutis)",
                "3. Skalpell sicher auf dem Instrumententisch ablegen"
            ]
        },
        criticalCue: {
            en: "Do not orient by the nipple (mamillary line is unreliable). If using a fenestrated drape, make a pressure mark with a hard object beforehand.",
            de: "Orientieren Sie sich nicht an der Mamille (Mamillarlinie ist unzuverlässig). Setzen Sie bei Verwendung einer Lochtuchabdeckung vorab eine Druckmarke mit einem harten Gegenstand."
        },
        demoFocus: {
            en: "Palpating Triangle of Safety (pectoralis major, latissimus dorsi, 4th/5th ICS via transverse hand-width below axilla), 4–5 cm incision through cutis/subcutis, and safe scalpel disposal.",
            de: "Tasten des Triangle of Safety (M. pectoralis major, M. latissimus dorsi, 4./5. ICR eine Handbreite unter der Axilla), 4–5 cm Hautschnitt durch Cutis/Subcutis und sicheres Ablegen des Skalpells."
        },
        videoDescription: {
            en: "Show palpation of the Triangle of Safety bounded by the lateral border of the pectoralis major and anterior border of the latissimus dorsi, measuring the 4th/5th intercostal space (ICS) one transverse patient hand-width below the axilla, making a 4–5 cm skin incision dorsally parallel to the rib through cutis and subcutis only, and safely setting down the scalpel on the instrument tray.",
            de: "Zeigt das Tasten des Triangle of Safety - begrenzt durch den lateralen Rand des M. pectoralis major und den anterioren Rand des M. latissimus dorsi -, das Abmessen des 4./5. Interkostalraums (ICR) eine quer gelegte Patientenhandbreite unterhalb der Axilla, das Setzen eines 4-5 cm langen Hautschnitts nach dorsal parallel zum Rippenverlauf ausschließlich durch Cutis und Subcutis sowie das sichere Ablegen des Skalpells auf dem Instrumententisch."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q2.1",
                label: {
                    en: "Q2.1: Anatomical Landmarking",
                    de: "Q2.1: Anatomische Landmarkenbestimmung"
                },
                questionText: {
                    en: "How did you determine the incision site within the Triangle of Safety?",
                    de: "Wie haben Sie die Insertionsstelle innerhalb des Triangle of Safety bestimmt?"
                },
                gateBadge: {
                    en: "CONSUMABLE PAD WARNING / LANDMARK FIX",
                    de: "Hinweis auf Verbrauchsmaterial [Übungspad] / Korrektur der Landmarken"
                },
                options: [
                    {
                        text: {
                            en: "Palpated the lateral edge of the pectoralis major and anterior edge of the latissimus dorsi, placing the site at the 4th/5th ICS (one patient hand-width below the axilla).",
                            de: "Den lateralen Rand des M. pectoralis major und den anterioren Rand des M. latissimus dorsi getastet und die Insertionsstelle im 4./5. ICR (eine Patientenhandbreite unterhalb der Axilla) festgelegt."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Aligned the incision horizontally with the nipple (mamillary line) without measuring a hand-width below the axilla.",
                            de: "Den Schnitt horizontal auf Höhe der Mamille (Mamillarlinie) ausgerichtet, ohne eine Handbreite unterhalb der Axilla abzumessen."
                        },
                        isOptimal: false,
                        category: { en: "Mamillary Line Orientation Error", de: "Fehler: Orientierung an der Mamillarlinie" },
                        riskText: {
                            en: "Nipple position varies significantly with body habitus and breast anatomy; orienting by the mamillary line frequently places access too low (caudal), risking injury to the diaphragm, liver (right), or spleen (left).",
                            de: "Die Lage der Mamille variiert stark je nach Körperbau und Brustanatomie; die Orientierung an der Mamillarlinie führt häufig zu einem zu tiefen (kaudalen) Zugang mit Risiko für Verletzungen von Zwerchfell, Leber (rechts) oder Milz (links)."
                        },
                        fixText: {
                            en: "Re-landmark using fixed boundaries—palpate the lateral border of the pectoralis major and anterior border of the latissimus dorsi, and measure one patient hand-width below the axilla (4th/5th ICS). If you already cut too low on the simulator pad, make a new incision at the correct 4th/5th ICS if pad space permits.",
                            de: "Bestimmen Sie die Landmarken anhand fixer anatomischer Grenzen neu - tasten Sie den lateralen Rand des M. pectoralis major und den anterioren Rand des M. latissimus dorsi und messen Sie eine Patientenhandbreite unterhalb der Axilla ab (4./5. ICR). Falls Sie am Übungspad bereits zu tief geschnitten haben, setzen Sie - sofern ausreichend Platz auf dem Pad vorhanden ist - eine neue Inzision im korrekten 4./5. ICR."
                        }
                    },
                    {
                        text: {
                            en: "Placed the incision lower on the chest wall (6th/7th ICS, near the costal margin).",
                            de: "Den Schnitt weiter unten an der Thoraxwand gesetzt (6./7. ICR, nahe dem Rippenbogen)."
                        },
                        isOptimal: false,
                        category: { en: "Caudal Placement Error", de: "Fehler: Zu kaudale Platzierung" },
                        riskText: {
                            en: "Entering at the 6th/7th ICS risks penetrating below the dome of the diaphragm into the peritoneal cavity, causing life-threatening laceration of the liver or spleen.",
                            de: "Ein Zugang im 6./7. ICR birgt das Risiko, unterhalb der Zwerchfellkuppel in die Peritonealhöhle einzudringen und lebensbedrohliche Verletzungen von Leber oder Milz zu verursachen."
                        },
                        fixText: {
                            en: "Re-measure one patient hand-width below the axilla to locate the 4th/5th ICS within the Triangle of Safety. If you already incised at the 6th/7th ICS on the simulator pad, create a corrected incision at the 4th/5th ICS if pad space permits.",
                            de: "Messen Sie erneut eine Patientenhandbreite unterhalb der Axilla ab, um den 4./5. ICR im Triangle of Safety zu lokalisieren. Falls Sie am Übungspad bereits im 6./7. ICR inzidiert haben, legen Sie - sofern der Platz auf dem Pad es zulässt - einen korrigierten Schnitt im 4./5. ICR an."
                        }
                    },
                    {
                        text: {
                            en: "Applied the fenestrated drape first without pressing a skin mark beforehand, and estimated the rib space through the drape window.",
                            de: "Zuerst das Lochtuch aufgelegt, ohne zuvor eine Druckmarke auf der Haut zu setzen, und den Interkostalraum durch das Lochtuchfenster abgeschätzt."
                        },
                        isOptimal: false,
                        category: { en: "Unmarked Draping Orientation Loss", de: "Orientierungsverlust durch fehlende Markierung vor Abdeckung" },
                        riskText: {
                            en: "Draping hides the axilla, pectoralis major, and latissimus dorsi, causing spatial drift outside the Triangle of Safety toward abdominal organs, breast tissue, or major axillary vessels.",
                            de: "Die Abdeckung verdeckt Axilla, M. pectoralis major und M. latissimus dorsi, was zu einem räumlichen Abdriften außerhalb des Triangle of Safety in Richtung Bauchorgane, Brustdrüsengewebe oder großer axillärer Gefäße führt."
                        },
                        fixText: {
                            en: "Lift or adjust the drape to re-palpate the full Triangle of Safety, press a clear indentation mark at the 4th/5th ICS before re-draping, and verify the site before cutting (or re-incise at the verified 4th/5th ICS if already misplaced).",
                            de: "Heben oder korrigieren Sie das Lochtuch, um das gesamte Triangle of Safety erneut zu tasten, drücken Sie vor dem erneuten Abdecken eine deutliche Druckmarke im 4./5. ICR ein und überprüfen Sie die Stelle vor dem Schnitt (oder inzidieren Sie erneut im verifizierten 4./5. ICR, falls bereits falsch angesetzt)."
                        }
                    }
                ]
            },
            {
                id: "Q2.2",
                label: {
                    en: "Q2.2: Incision Depth & Sharps Safety",
                    de: "Q2.2: Schnitttiefe & Skalpellsicherheit"
                },
                questionText: {
                    en: "Inspect your skin incision and your work area: what is the depth, length, and scalpel status?",
                    de: "Kontrollieren Sie Ihren Hautschnitt und Ihren Arbeitsbereich: Wie sind Tiefe, Länge und Status des Skalpells?"
                },
                gateBadge: {
                    en: "HARD BLOCK: SHARPS & INCISION CHECK",
                    de: "Harte Sperre: Prüfung von Skalpell & Inzision"
                },
                options: [
                    {
                        text: {
                            en: "The incision is 4–5 cm long parallel to the rib through the cutis and subcutis down to the muscle surface, and the scalpel is safely set down.",
                            de: "Der Schnitt ist 4-5 cm lang, verläuft parallel zur Rippe durch Cutis und Subcutis bis auf die Muskulatur, und das Skalpell wurde sicher abgelegt."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "The incision is only 1.5–2 cm long (too tight to fit both a finger and an instrument simultaneously).",
                            de: "Der Schnitt ist nur 1,5-2 cm lang (zu eng, um gleichzeitig Finger und Instrument einzuführen)."
                        },
                        isOptimal: false,
                        category: { en: "Incision Too Short Error", de: "Fehler: Schnitt zu kurz" },
                        riskText: {
                            en: "An incision under 4 cm restricts access and prevents the simultaneous opposing-motion swap in Step 6 (opened scissors and index finger), increasing the risk of losing the pleural tract or tearing tissue.",
                            de: "Ein Schnitt unter 4 cm schränkt den Zugang ein und verhindert den gleichzeitigen gegenläufigen Wechsel in Schritt 6 (geöffnete Schere und Zeigefinger), wodurch das Risiko steigt, den Zugangsweg zur Pleura zu verlieren oder Gewebe einzureißen."
                        },
                        fixText: {
                            en: "Extend the skin and subcutis incision along the rib course to a full 4–5 cm, then place the scalpel safely on the instrument tray.",
                            de: "Erweitern Sie den Schnitt durch Cutis und Subcutis entlang des Rippenverlaufs auf volle 4-5 cm und legen Sie das Skalpell anschließend sicher auf dem Instrumententisch ab."
                        }
                    },
                    {
                        text: {
                            en: "The scalpel cut deeply through the intercostal muscle fibers rather than stopping at the subcutis.",
                            de: "Mit dem Skalpell tief durch die Fasern der Interkostalmuskulatur geschnitten, statt an der Subcutis zu stoppen."
                        },
                        isOptimal: false,
                        category: { en: "Sharp Muscle Transection Error", de: "Fehler: Scharfe Muskeldurchtrennung" },
                        riskText: {
                            en: "Transecting intercostal muscle sharply with a scalpel causes severe muscular bleeding and risks lacerating the intercostal neurovascular bundle or underlying pleura and lung.",
                            de: "Das scharfe Durchtrennen der Muskulatur mit dem Skalpell führt zu starken Muskelblutungen und gefährdet das interkostale Gefäß-Nerven-Bündel sowie die darunterliegende Pleura und Lunge."
                        },
                        fixText: {
                            en: "Stop using the scalpel immediately and set it safely on the instrument tray; use strictly blunt dissection with curved Metzenbaum scissors for all deeper muscle layers.",
                            de: "Beenden Sie die Verwendung des Skalpells sofort und legen Sie es sicher auf dem Instrumententisch ab; nutzen Sie für alle tieferen Muskelschichten ausschließlich die stumpfe Präparation mit der gebogenen Metzenbaumschere."
                        }
                    },
                    {
                        text: {
                            en: "The incision is 4–5 cm through the subcutis, but the scalpel is still in my hand or resting loose on the drape.",
                            de: "Der Schnitt ist 4-5 cm lang und reicht durch die Subcutis, das Skalpell liegt jedoch noch in meiner Hand oder lose auf dem Abdecktuch."
                        },
                        isOptimal: false,
                        category: { en: "Sharps Safety Hazard", de: "Gefahr durch ungesichertes Skalpell" },
                        riskText: {
                            en: "Holding an exposed scalpel or leaving it loose on the drape creates an immediate sharps injury hazard to the patient, the clinician, or assisting staff and risks puncturing sterile gloves.",
                            de: "Ein offen gehaltenes oder lose auf dem Tuch liegendes Skalpell stellt eine akute Schnitt- und Stichverletzungsgefahr für Patienten, Behandelnde und Assistenz dar und kann sterile Handschuhe perforieren."
                        },
                        fixText: {
                            en: "Place the scalpel safely in the designated sharps zone on the instrument tray before picking up the Metzenbaum scissors.",
                            de: "Legen Sie das Skalpell sicher in die vorgesehene Ablagezone für scharfe Instrumente auf dem Instrumententisch, bevor Sie die Metzenbaumschere aufnehmen."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 3,
        shortTitle: {
            en: "Blunt Dissection to Upper Rib Margin",
            de: "Stumpfe Präparation bis zum Rippenoberrand"
        },
        actionPrompt: {
            en: "Take the curved Metzenbaum scissors with the convex curve pointing cranially (upward). Bluntly dissect through the musculature until the closed tips contact the middle of the rib, then glide cranially with closed tips to the upper edge of the rib.",
            de: "Führen Sie die gebogene Metzenbaumschere mit der nach kranial (oben) gerichteten konvexen Seite. Präparieren Sie stumpf durch die Muskulatur, bis die geschlossene Spitze Kontakt zur Rippenmitte hat, und gleiten Sie dann mit geschlossener Spitze nach kranial bis zum Rippenoberrand."
        },
        compactBullets: {
            en: [
                "1. Orient Metzenbaum scissor curve cranially (upward)",
                "2. Bluntly dissect muscle until closed tips touch mid-rib",
                "3. Glide closed tips cranially to UPPER edge of rib"
            ],
            de: [
                "1. Krümmung der Metzenbaumschere nach kranial (oben) ausrichten",
                "2. Muskulatur stumpf präparieren bis zum Rippenkontakt (ca. Rippenmitte)",
                "3. Mit geschlossener Scherenspitze nach kranial zum Rippenoberrand hochgleiten"
            ]
        },
        criticalCue: {
            en: "Always enter at the upper (superior) edge of the rib because the intercostal nerves and vessels run in the costal groove at the lower edge.",
            de: "Gehen Sie stets am Rippenoberrand ein, da die Interkostalnerven und -gefäße im Sulcus costae am Rippenunterrand verlaufen."
        },
        demoFocus: {
            en: "Cranially arched Metzenbaum scissors spreading muscle bluntly, establishing tactile bone contact on mid-rib, and gliding closed tips onto the superior rib margin.",
            de: "Nach kranial gebogene Metzenbaumschere beim stumpfen Aufspreizen der Muskulatur, Knochenkontakt in Rippenmitte und Hochgleiten auf den Rippenoberrand."
        },
        videoDescription: {
            en: "Show curved Metzenbaum scissors held with the convex curve pointing cranially (upward), spreading muscle layers bluntly until the closed tips establish tactile bony contact on the middle of the rib, and gliding the closed tips cranially onto the upper (superior) rib edge while avoiding the neurovascular bundle in the inferior groove of the overlying rib.",
            de: "Zeigt die gebogene Metzenbaumschere mit nach kranial (oben) gerichteter Konvexität beim stumpfen Aufspreizen der Muskelschichten, bis die geschlossenen Spitzen taktilen Knochenkontakt etwa in Rippenmitte herstellen, gefolgt vom Hochgleiten mit geschlossener Scherenspitze nach kranial bis zum Rippenoberrand - unter Schonung des Gefäß-Nerven-Bündels im Sulcus costae der darüberliegenden Rippe."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q3.1",
                label: {
                    en: "Q3.1: Scissor Curve & Blunt Dissection",
                    de: "Q3.1: Scherenkrümmung & stumpfe Präparation"
                },
                questionText: {
                    en: "How did you advance the curved Metzenbaum scissors through the muscle layer toward the rib?",
                    de: "Wie haben Sie die gebogene Metzenbaumschere durch die Muskelschicht in Richtung Rippe vorgeschoben?"
                },
                gateBadge: {
                    en: "REVERSIBLE KINEMATIC FIX",
                    de: "Reversible kinematische Korrektur"
                },
                options: [
                    {
                        text: {
                            en: "Used blunt dissection with the curved scissor tips pointing cranially (convexity upward) until feeling bony contact near the middle of the rib.",
                            de: "Stumpf mit der gebogenen Metzenbaumschere bei nach kranial gerichteter Konvexität präpariert, bis ein knöcherner Kontakt etwa in Rippenmitte spürbar war."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Bluntly dissected down to the rib, but held the scissors with the curve pointing caudally (downward toward the lower rib edge).",
                            de: "Stumpf bis auf die Rippe präpariert, die Schere jedoch mit nach kaudal (nach unten zum Rippenunterrand) gerichteter Krümmung gehalten."
                        },
                        isOptimal: false,
                        category: { en: "Inverted Scissor Curve Error", de: "Fehler: Umgekehrte Scherenkrümmung" },
                        riskText: {
                            en: "Orienting the scissor curve caudally steers the tips toward the lower (inferior) rib margin, putting the intercostal neurovascular bundle in the costal groove at direct risk of injury.",
                            de: "Eine nach kaudal ausgerichtete Krümmung lenkt die Scherenspitze in Richtung Rippenunterrand (Margo inferior) und gefährdet unmittelbar das interkostale Gefäß-Nerven-Bündel im Sulcus costae."
                        },
                        fixText: {
                            en: "Withdraw slightly, rotate the Metzenbaum scissors so the convex curve points cranially (upward), and re-establish closed-tip contact on the middle of the rib.",
                            de: "Ziehen Sie die Schere leicht zurück, drehen Sie die Metzenbaumschere so, dass die konvexe Krümmung nach kranial (oben) zeigt, und stellen Sie mit geschlossener Spitze erneut Kontakt zur Rippenmitte her."
                        }
                    },
                    {
                        text: {
                            en: "Used snipping/cutting motions with the scissor blades to sever the muscle fibers down to the rib.",
                            de: "Durch Schneidbewegungen mit den Scherenblättern die Muskelfasern bis zur Rippe durchtrennt."
                        },
                        isOptimal: false,
                        category: { en: "Sharp Muscle Cutting Error", de: "Fehler: Scharfes Durchschneiden der Muskulatur" },
                        riskText: {
                            en: "Cutting muscle fibers sharply causes muscular hemorrhage, increases tissue trauma, and risks severing the intercostal neurovascular bundle or underlying pleura.",
                            de: "Scharfes Schneiden in der Muskulatur verursacht Muskelblutungen, erhöht das Gewebetrauma und birgt das Risiko, das interkostale Gefäß-Nerven-Bündel oder die darunterliegende Pleura zu verletzen."
                        },
                        fixText: {
                            en: "Stop snipping immediately; dissect strictly by blunt spreading (insert closed, spread open, withdraw open) with the convex curve pointing cranially until the closed tips contact the middle of the rib.",
                            de: "Beenden Sie das Schneiden sofort; präparieren Sie ausschließlich durch stumpfes Spreizen (geschlossen einführen, aufspreizen, geöffnet zurückziehen) mit nach kranial gerichteter Konvexität, bis die geschlossene Spitze die Rippenmitte berührt."
                        }
                    },
                    {
                        text: {
                            en: "Pushed through the tissue without clearly feeling the hard surface of the rib with the scissor tips.",
                            de: "Durch das Gewebe vorgedrungen, ohne die harte Knochenoberfläche der Rippe deutlich mit der Scherenspitze zu spüren."
                        },
                        isOptimal: false,
                        category: { en: "Missing Rib Contact Error", de: "Fehler: Fehlender Rippenkontakt" },
                        riskText: {
                            en: "Advancing without tactile rib contact removes your anatomical depth and height landmark, risking premature uncontrolled pleural entry or striking the neurovascular bundle beneath the overlying rib.",
                            de: "Ein Vorschieben ohne taktilen Rippenkontakt nimmt Ihnen die anatomische Tiefen- und Höhenorientierung und riskiert eine vorzeitige, unkontrollierte Pleuraperforation oder eine Verletzung des Gefäß-Nerven-Bündels unterhalb der darüberliegenden Rippe."
                        },
                        fixText: {
                            en: "Keep the blades closed with the convex curve pointing cranially and probe gently until you distinctly feel hard bony contact on the middle of the rib before gliding upward.",
                            de: "Halten Sie die Scherenblätter geschlossen (Konvexität nach kranial) und tasten Sie vorsichtig, bis Sie einen eindeutigen, harten Knochenkontakt in Rippenmitte spüren, bevor Sie nach kranial gleiten."
                        }
                    }
                ]
            },
            {
                id: "Q3.2",
                label: {
                    en: "Q3.2: Target Rib Margin",
                    de: "Q3.2: Ziel-Rippenrand"
                },
                questionText: {
                    en: "After contacting the rib, where did you glide the closed scissor tips to prepare for pleural entry?",
                    de: "Wohin haben Sie nach dem Rippenkontakt die geschlossene Scherenspitze zur Vorbereitung der Pleuraeröffnung geführt?"
                },
                gateBadge: {
                    en: "HARD BLOCK: NEUROVASCULAR PROTECTION",
                    de: "Harte Sperre: Schutz des Gefäß-Nerven-Bündels"
                },
                options: [
                    {
                        text: {
                            en: "Glided cranially over the bone surface until resting directly on the upper (superior) edge of the rib.",
                            de: "Mit geschlossener Spitze nach kranial über die Knochenoberfläche geglitten, bis sie direkt am Rippenoberrand auflag."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Slid downward to rest along the lower (inferior) edge of the rib.",
                            de: "Nach kaudal bis zum Rippenunterrand (Margo inferior) geglitten."
                        },
                        isOptimal: false,
                        category: { en: "Lower Rib Edge Hazard", de: "Gefahr am Rippenunterrand" },
                        riskText: {
                            en: "The intercostal vein, artery, and nerve sit in the costal groove directly along the lower (inferior) edge of the rib; entering here risks severe arterial hemorrhage and intercostal nerve injury.",
                            de: "Interkostalvene, -arterie und -nerv verlaufen im Sulcus costae unmittelbar am Rippenunterrand; ein Eingehen an dieser Stelle birgt das Risiko schwerer arterieller Blutungen und Interkostalnervenverletzungen."
                        },
                        fixText: {
                            en: "Keep the scissors closed, return to the middle surface of the rib, and glide cranially (upward) until the closed tips rest directly on the upper (superior) bony edge of that rib.",
                            de: "Halten Sie die Schere geschlossen, kehren Sie zur Rippenmitte zurück und gleiten Sie nach kranial (oben), bis die geschlossene Spitze direkt auf dem knöchernen Oberrand dieser Rippe ruht."
                        }
                    },
                    {
                        text: {
                            en: "Pushed well above the upper edge of the rib, right against the underside of the overlying rib.",
                            de: "Weit über die Rippenoberkante hinaus bis direkt an die Unterseite der darüberliegenden Rippe vorgeschoben."
                        },
                        isOptimal: false,
                        category: { en: "Overlying Rib Costal Groove Hazard", de: "Gefahr im Sulcus costae der darüberliegenden Rippe" },
                        riskText: {
                            en: "Pressing against the underside of the overlying rib puts your scissor tips directly into that upper rib's inferior costal groove, risking laceration of its intercostal neurovascular bundle.",
                            de: "Das Anliegen an der Unterseite der darüberliegenden Rippe bringt die Scherenspitze direkt in deren Sulcus costae und gefährdet das dort verlaufende Gefäß-Nerven-Bündel."
                        },
                        fixText: {
                            en: "Pull back onto the middle surface of the lower target rib, then glide just over its upper (superior) edge so your entry point stays immediately above the lower rib and well clear of the rib above.",
                            de: "Ziehen Sie zurück auf die Mitte der unteren Zielrippe und gleiten Sie dann nur knapp über deren Oberrand, sodass Ihr Eintrittspunkt unmittelbar oberhalb der unteren Rippe und in sicherem Abstand zur darüberliegenden Rippe bleibt."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 4,
        shortTitle: {
            en: "Bimanual Controlled Pleural Perforation",
            de: "Beidhändig kontrollierte Pleuraperforation"
        },
        actionPrompt: {
            en: "Keep the curved Metzenbaum scissors closed (convexity cranial). Brace bimanually: your non-dominant hand supports the shaft and limits penetration depth. Advance from the wrist at the upper rib edge under pressure with slight twisting movements until the pleura gives way.",
            de: "Halten Sie die gebogene Metzenbaumschere geschlossen (Konvexität nach kranial). Führen Sie sie beidhändig: Die nicht-dominante Hand stützt den Schaft und begrenzt die Eindringtiefe. Schieben Sie die Schere am Rippenoberrand aus dem Handgelenk unter Druck und mit leichten Drehbewegungen vor, bis die Pleura nachgibt."
        },
        compactBullets: {
            en: [
                "1. Keep scissors closed (curve pointing cranially)",
                "2. Brace shaft with non-dominant hand as depth stop",
                "3. Push from wrist with slight twists until loss of resistance"
            ],
            de: [
                "1. Schere geschlossen halten (Konvexität nach kranial)",
                "2. Schaft mit nicht-dominanter Hand als Tiefenbegrenzung abstützen",
                "3. Aus dem Handgelenk mit leichtem Drehen drücken bis zum Widerstandsverlust"
            ]
        },
        criticalCue: {
            en: "Stop advancing immediately upon feeling the loss of resistance as the parietal pleura is perforated.",
            de: "Stoppen Sie den Vortrieb sofort, sobald Sie den Widerstandsverlust beim Durchtritt durch die Pleura parietalis spüren."
        },
        demoFocus: {
            en: "Two-handed bimanual grip (non-dominant hand bracing shaft at skin level to limit depth) and wrist-driven slight twisting pressure until pleural perforation.",
            de: "Beidhändige Führung (nicht-dominante Hand als Tiefenbegrenzung auf Hautniveau) und kontrollierter Druck mit leichten Drehbewegungen bis zum Widerstandsverlust."
        },
        videoDescription: {
            en: "Show the two-handed bimanual grip with closed, cranially curved Metzenbaum scissors positioned at the upper rib margin: the non-dominant hand braces the shaft at skin level as a physical depth guard while the dominant wrist applies controlled slight twisting pressure until the parietal pleura gives way and advancement stops immediately on loss of resistance.",
            de: "Zeigt die beidhändige Führung der geschlossenen, nach kranial gebogenen Metzenbaumschere am Rippenoberrand: Die nicht-dominante Hand stützt den Schaft auf Hautniveau als physische Tiefenbegrenzung, während die dominante Hand aus dem Handgelenk unter kontrolliertem Druck mit leichten Drehbewegungen vorschiebt, bis die Pleura parietalis nachgibt und der Vortrieb beim Widerstandsverlust sofort gestoppt wird."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q4.1",
                label: {
                    en: "Q4.1: Bimanual Depth Control & Perforation",
                    de: "Q4.1: Beidhändige Tiefenbegrenzung & Perforation"
                },
                questionText: {
                    en: "How did you hold and advance the closed Metzenbaum scissors to perforate the parietal pleura?",
                    de: "Wie haben Sie die geschlossene Metzenbaumschere gehalten und vorgeschoben, um die Pleura parietalis zu perforieren?"
                },
                gateBadge: {
                    en: "POSTURAL RESET / DEPTH STOP GATE",
                    de: "Haltungskorrektur / Tiefenbegrenzungs-Sperre"
                },
                options: [
                    {
                        text: {
                            en: "Braced the scissor shaft with my non-dominant hand as a depth stop and pushed from the wrist with slight twisting movements until feeling a loss of resistance.",
                            de: "Den Scherenschaft mit der nicht-dominanten Hand als Tiefenbegrenzung abgestützt und aus dem Handgelenk mit leichten Drehbewegungen vorgeschoben, bis ein Widerstandsverlust spürbar war."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Pushed the scissors forward using only my dominant hand while my non-dominant hand rested elsewhere.",
                            de: "Die Schere nur mit der dominanten Hand vorgeschoben, während die nicht-dominante Hand nicht am Instrument abgestützt war."
                        },
                        isOptimal: false,
                        category: { en: "Unbraced One-Handed Plunge Risk", de: "Risiko durch einhändiges Vorschieben ohne Sicherung" },
                        riskText: {
                            en: "A one-handed push without a physical depth stop causes the scissors to plunge deeply into the thorax upon sudden loss of resistance, risking fatal injury to the lung, heart, or great vessels.",
                            de: "Ein einhändiges Vorschieben ohne physische Tiefenbegrenzung führt beim plötzlichen Widerstandsverlust zu einem unkontrollierten tiefen Eindringen in den Thorax - mit Risiko für lebensbedrohliche Verletzungen von Lunge, Herz oder großen Gefäßen."
                        },
                        fixText: {
                            en: "Reset to a bimanual grip—brace the scissor shaft firmly near the skin with your non-dominant hand as a physical depth guard, and advance from the dominant wrist with slight twisting movements until resistance gives way.",
                            de: "Wechseln Sie zurück in die beidhändige Führung: Stützen Sie den Scherenschaft hautnah mit der nicht-dominanten Hand als physische Tiefenbegrenzung ab und schieben Sie aus dem dominanten Handgelenk mit leichten Drehbewegungen vor, bis der Widerstand nachgibt."
                        }
                    },
                    {
                        text: {
                            en: "Perforated the pleura with the scissor blades partially open or cutting rather than closed and twisting.",
                            de: "Die Pleura mit teilweise geöffneten oder schneidenden Scherenblättern statt geschlossen und drehend perforiert."
                        },
                        isOptimal: false,
                        category: { en: "Open-Blade Perforation Error", de: "Fehler: Perforation mit geöffneter Schere" },
                        riskText: {
                            en: "Perforating with open or cutting blades creates an uncontrolled jagged opening and risks lacerating adherent lung parenchyma, intercostal vessels, or the diaphragm.",
                            de: "Das Perforieren mit geöffneten oder schneidenden Branchen erzeugt eine unkontrollierte, zerfetzte Öffnung und riskiert Verletzungen von adhärentem Lungenparenchym, Interkostalgefäßen oder dem Zwerchfell."
                        },
                        fixText: {
                            en: "Close the Metzenbaum blades completely (convex curve cranial), brace bimanually at skin level with your non-dominant hand, and confirm clean blunt intrapleural positioning before proceeding to Step 5.",
                            de: "Schließen Sie die Branchen der Metzenbaumschere vollständig (Konvexität nach kranial), stützen Sie die Schere beidhändig auf Hautniveau mit der nicht-dominanten Hand ab und bestätigen Sie eine saubere, stumpfe intrapleurale Lage, bevor Sie zu Schritt 5 übergehen."
                        }
                    },
                    {
                        text: {
                            en: "Applied pressure with two hands, but have not yet felt the pleura give way (no loss of resistance).",
                            de: "Beidhändig Druck ausgeübt, aber noch kein Nachgeben der Pleura (keinen Widerstandsverlust) gespürt."
                        },
                        isOptimal: false,
                        category: { en: "Incomplete Pleural Penetration", de: "Unvollständige Pleuraperforation" },
                        riskText: {
                            en: "Stopping short of pleural breakthrough causes you to dilate a false extrapleural pocket in Step 5, leading to extrapleural drain misplacement and failed decompression.",
                            de: "Wenn vor dem Durchtritt durch die Pleura gestoppt wird, weiten Sie in Schritt 5 lediglich eine falsche extrapleurale Tasche auf, was zu einer extrapleuralen Fehllage und ausbleibender Entlastung führt."
                        },
                        fixText: {
                            en: "Keep the closed scissor tips on the upper rib margin with your non-dominant hand bracing the shaft as a depth stop, and continue controlled wrist-twisting pressure until you feel a distinct loss of resistance as the parietal pleura opens.",
                            de: "Belassen Sie die geschlossene Scherenspitze am Rippenoberrand mit abgestützter nicht-dominanter Hand als Tiefenbegrenzung und setzen Sie den kontrollierten Druck mit leichten Drehbewegungen aus dem Handgelenk fort, bis Sie einen deutlichen Widerstandsverlust beim Eröffnen der Pleura parietalis spüren."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 5,
        shortTitle: {
            en: "Spread Open Metzenbaum Scissors",
            de: "Metzenbaumschere aufspreizen"
        },
        actionPrompt: {
            en: "Stand frontally in front of the Metzenbaum scissors, keeping them perpendicular to your body. Hold your depth position inside the pleura and spread the scissors open to at least one finger's width.",
            de: "Stellen Sie sich frontal vor die Metzenbaumschere und halten Sie diese senkrecht zum eigenen Körper. Halten Sie Ihre Eindringtiefe innerhalb der Pleura und spreizen Sie die Schere auf mindestens eine Fingerbreite auf."
        },
        compactBullets: {
            en: [
                "1. Stand frontally (scissors perpendicular to your body)",
                "2. Confirm pleural entry (hissing air / fluid)",
                "3. Spread scissors open at least 1 finger's width"
            ],
            de: [
                "1. Frontal stehen (Schere senkrecht zum eigenen Körper)",
                "2. Pleuraeröffnung bestätigen (Zischen entweichender Luft / Flüssigkeit)",
                "3. Schere mindestens fingerbreit aufspreizen"
            ]
        },
        criticalCue: {
            en: "Listen for hissing of escaping air or observe blood outflow confirming pleural opening. Maintain depth while spreading.",
            de: "Achten Sie auf das Zischen entweichender Luft oder auf Blutaustritt als Bestätigung der Pleuraeröffnung. Halten Sie die Tiefe beim Aufspreizen konstant."
        },
        demoFocus: {
            en: "Frontal practitioner posture perpendicular to chest wall, audible air hiss confirmation, and wide spreading of Metzenbaum blades to a full finger's width.",
            de: "Frontale Körperhaltung senkrecht zur Thoraxwand, Bestätigung der Pleuraeröffnung (Luftzischen/Flüssigkeit) und Aufspreizen auf mindestens eine Fingerbreite."
        },
        videoDescription: {
            en: "Show the clinician standing frontally with the Metzenbaum scissors held perpendicular to the body and chest wall, confirming pleural entry via audible escaping air (hiss) or fluid outflow, and spreading the scissor blades wide to at least one full finger's width while holding intrapleural depth steady.",
            de: "Zeigt die behandelnde Person frontal vor dem Situs stehend mit der Metzenbaumschere senkrecht zum eigenen Körper und zur Thoraxwand, wie sie die Pleuraeröffnung anhand eines hörbaren Zischens entweichender Luft oder eines Flüssigkeitsaustritts bestätigt und die Scherenblätter bei konstanter intrapleuraler Tiefe auf mindestens eine volle Fingerbreite aufspreizt."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q5.1",
                label: {
                    en: "Q5.1: Pleural Dilation & Frontal Posture",
                    de: "Q5.1: Aufspreizen der Pleuraöffnung & frontale Körperhaltung"
                },
                questionText: {
                    en: "What happened when you dilated the pleural opening with the Metzenbaum scissors?",
                    de: "Was geschah beim Aufspreizen der Pleuraöffnung mit der Metzenbaumschere?"
                },
                gateBadge: {
                    en: "REVERSIBLE KINEMATIC FIX",
                    de: "Reversible kinematische Korrektur"
                },
                options: [
                    {
                        text: {
                            en: "Stood frontally keeping the scissors perpendicular to my body, confirmed pleural entry (hissing air / fluid), and spread the blades at least one finger's width.",
                            de: "Frontal gestanden mit der Schere senkrecht zum Körper, die Pleuraeröffnung bestätigt (Zischen entweichender Luft / Flüssigkeit) und die Branchen mindestens fingerbreit aufgespreizt."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Spread the scissors only slightly (less than a finger's width) before preparing to withdraw them.",
                            de: "Die Schere vor dem Herausziehen nur leicht (weniger als fingerbreit) aufgespreizt."
                        },
                        isOptimal: false,
                        category: { en: "Insufficient Dilation Width", de: "Unzureichende Öffnungsweite" },
                        riskText: {
                            en: "An opening narrower than one finger's width blocks smooth index-finger entry in Step 6 and forces excessive pushing during drain insertion, risking tract loss or intrathoracic organ injury.",
                            de: "Eine Öffnung unter Fingerbreite behindert das problemlose Einführen des Zeigefingers in Schritt 6 und erzwingt übermäßigen Druck bei der Drainageeinlage - mit dem Risiko von Zugangsverlust oder intrathorakalen Organverletzungen."
                        },
                        fixText: {
                            en: "Maintain your intrapleural depth with the scissors perpendicular to your body and spread the blades firmly open to at least the full width of your index finger before withdrawing.",
                            de: "Halten Sie Ihre intrapleurale Tiefe mit senkrecht zum Körper ausgerichteter Schere und spreizen Sie die Branchen kräftig auf mindestens die volle Breite Ihres Zeigefingers auf, bevor Sie sie herausziehen."
                        }
                    },
                    {
                        text: {
                            en: "Stood at a slanted angle or allowed the scissor tips to slip backward out of the pleura while spreading.",
                            de: "In schräger Körperhaltung gestanden oder zugelassen, dass die Scherenspitze beim Aufspreizen aus der Pleura zurückrutscht."
                        },
                        isOptimal: false,
                        category: { en: "Slanted Posture / Lost Depth Error", de: "Fehler: Schräge Körperhaltung / Tiefenverlust" },
                        riskText: {
                            en: "Losing depth while spreading dilates only the chest wall muscle rather than the parietal pleura, leaving the pleural opening too tight and predisposing to extrapleural misplacement.",
                            de: "Ein Tiefenverlust beim Aufspreizen dilatiert lediglich die Thoraxwandmuskulatur statt der Pleura parietalis; die Pleuraöffnung bleibt zu eng und begünstigt eine extrapleurale Fehllage."
                        },
                        fixText: {
                            en: "Square your posture frontally perpendicular to the chest wall, carefully re-advance the closed tips through the pleural perforation under bimanual depth control, and spread the blades open to at least one finger's width.",
                            de: "Richten Sie Ihren Körper frontal und senkrecht zur Thoraxwand aus, führen Sie die geschlossene Spitze unter beidhändiger Tiefenbegrenzung vorsichtig erneut durch die Pleuraperforation ein und spreizen Sie die Branchen mindestens fingerbreit auf."
                        }
                    },
                    {
                        text: {
                            en: "Spread the blades in the tissue, but noticed no loss of resistance or pleural entry signs.",
                            de: "Die Branchen im Gewebe aufgespreizt, jedoch keinen Widerstandsverlust und keine Zeichen der Pleuraeröffnung bemerkt."
                        },
                        isOptimal: false,
                        category: { en: "Unconfirmed Extrapleural Pocket", de: "Unbestätigte extrapleurale Tasche" },
                        riskText: {
                            en: "Dilating tissue without confirmed pleural breach creates a false extrapleural pocket and guarantees an ineffective, misplaced chest tube.",
                            de: "Das Aufspreizen von Gewebe ohne gesicherte Pleuraeröffnung schafft eine falsche extrapleurale Tasche und führt zwangsläufig zu einer unwirksamen, fehlplatzierten Thoraxdrainage."
                        },
                        fixText: {
                            en: "Close the scissors, confirm placement on the upper rib margin, re-perform controlled bimanual perforation until you feel loss of resistance (and check for air hiss or fluid outflow), then spread to at least one finger's width.",
                            de: "Schließen Sie die Schere, prüfen Sie die Lage am Rippenoberrand, wiederholen Sie die kontrollierte beidhändige Perforation bis zum spürbaren Widerstandsverlust (und achten Sie auf Luftzischen oder Flüssigkeitsaustritt) und spreizen Sie anschließend mindestens fingerbreit auf."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 6,
        shortTitle: {
            en: "Opposing-Motion Swap (Scissors Out / Finger In)",
            de: "Gegenläufiger Wechsel (Schere heraus / Finger hinein)"
        },
        actionPrompt: {
            en: "Pull out the opened Metzenbaum scissors while simultaneously introducing the index finger of your non-dominant hand directly into the perforation in an opposing motion to secure the access.",
            de: "Ziehen Sie die geöffnete Metzenbaumschere heraus und führen Sie dabei gleichzeitig in einer gegenläufigen Bewegung den Zeigefinger Ihrer nicht-dominanten Hand direkt in die Perforation ein, um den Zugang zu sichern."
        },
        compactBullets: {
            en: [
                "1. Keep Metzenbaum scissors SPREAD OPEN while pulling back",
                "2. Simultaneously slide non-dominant index finger into tract",
                "3. Feel smooth parietal pleura (watch for sharp rib splinters)"
            ],
            de: [
                "1. Metzenbaumschere beim Herausziehen aufgespreizt halten",
                "2. Gleichzeitig nicht-dominanten Zeigefinger gegenläufig in den Zugang einführen",
                "3. Glatte Pleura parietalis ertasten (Vorsicht bei scharfen Rippenfragmenten)"
            ]
        },
        criticalCue: {
            en: "The simultaneous opposing motion prevents tissue layers from shifting and closing the tract. Use caution if ribs are fractured (sharp bone edges).",
            de: "Die gleichzeitige gegenläufige Bewegung verhindert, dass sich Gewebeschichten gegeneinander verschieben und den Zugangskanal verschließen. Besondere Vorsicht ist bei Rippenfrakturen (scharfe, gesplitterte Bruchkanten) geboten."
        },
        demoFocus: {
            en: "Synchronized crossover motion: withdrawing the opened Metzenbaum scissors while simultaneously sliding the non-dominant index finger into the dilated pleural opening.",
            de: "Synchronisierte gegenläufige Bewegung: Geöffnete Metzenbaumschere zurückziehen, während der nicht-dominante Zeigefinger gleichzeitig in die Pleuraöffnung gleitet."
        },
        videoDescription: {
            en: "Show the synchronized crossover (opposing) motion: keeping the Metzenbaum scissors spread open while pulling them outward out of the chest wall as the non-dominant index finger simultaneously slides directly into the dilated pleural perforation to secure the tract.",
            de: "Zeigt die synchronisierte gegenläufige Bewegung: Die Metzenbaumschere wird im aufgespreizten Zustand aus der Thoraxwand zurückgezogen, während der Zeigefinger der nicht-dominanten Hand gleichzeitig direkt in die aufgedehnte Pleuraperforation gleitet, um den Zugang zu sichern."
        },
        rollbackTarget: 5,
        questions: [
            {
                id: "Q6.1",
                label: {
                    en: "Q6.1: Opposing-Motion Tract Swap",
                    de: "Q6.1: Gegenläufiger Wechsel zur Zugangssicherung"
                },
                questionText: {
                    en: "How did you transition from the Metzenbaum scissors to your non-dominant index finger?",
                    de: "Wie haben Sie den Wechsel von der Metzenbaumschere zum Zeigefinger der nicht-dominanten Hand durchgeführt?"
                },
                gateBadge: {
                    en: "STEP-BACK ROLLBACK REQUIRED (TO STEP 5)",
                    de: "Rückschritt erforderlich [zu Schritt 5]"
                },
                options: [
                    {
                        text: {
                            en: "Pulled the opened scissors back while simultaneously sliding my non-dominant index finger into the perforation in an opposing motion, feeling smooth pleura.",
                            de: "Die geöffnete Schere zurückgezogen und gleichzeitig in gegenläufiger Bewegung den nicht-dominanten Zeigefinger in die Perforation eingeführt, wobei die weiche, glatte Pleura tastbar war."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Pulled the scissors completely out of the incision first, and then tried to push my finger in afterward.",
                            de: "Zuerst die Schere vollständig aus der Inzision herausgezogen und erst danach versucht, den Finger einzuführen."
                        },
                        isOptimal: false,
                        category: { en: "Sequential Swap — Tract Lost", de: "Sequenzieller Wechsel - Zugang verloren" },
                        riskText: {
                            en: "Removing the scissors before introducing your finger allows muscle and fascial layers to shift and close the tract, requiring renewed dissection with added bleeding risk or extrapleural misplacement.",
                            de: "Das Entfernen der Schere vor dem Einführen des Fingers ermöglicht das Verschieben von Muskel- und Faszienschichten und verschließt den Kanal, was eine erneute Präparation mit zusätzlichem Blutungsrisiko oder eine extrapleurale Fehllage nach sich zieht."
                        },
                        fixText: {
                            en: "If the foam channel collapsed on the simulator and you cannot directly feel the smooth pleural opening, tap 'Roll Back to Step 5' to re-insert and spread the scissors, then slide your index finger straight in simultaneously as the opened blades exit.",
                            de: "Falls der Schaumstoffkanal am Simulator zusammengefallen ist und Sie die glatte Pleuraöffnung nicht direkt ertasten können, tippen Sie auf „Zurück zu Schritt 5“, um die Schere erneut einzuführen und aufzuspreizen; lassen Sie anschließend Ihren Zeigefinger gleichzeitig beim Herausziehen der geöffneten Branchen direkt in die Öffnung gleiten."
                        }
                    },
                    {
                        text: {
                            en: "Closed the scissor blades inside the chest before pulling them out, causing the tract to narrow.",
                            de: "Die Scherenblätter vor dem Herausziehen im Thorax wieder geschlossen, wodurch sich der Zugangskanal verengt hat."
                        },
                        isOptimal: false,
                        category: { en: "Closed-Blade Withdrawal Error", de: "Fehler: Herausziehen der geschlossenen Schere" },
                        riskText: {
                            en: "Closing the scissor blades inside the chest pinches intercostal tissue and collapses the dilated opening before your finger can enter, risking bleeding, tissue tearing, and tract loss.",
                            de: "Das Schließen der Schere im Thorax klemmt Interkostalgewebe ein und lässt die gedehnte Öffnung vor dem Einführen des Fingers kollabieren - mit Risiko für Blutungen, Gewebeeinrisse und Zugangsverlust."
                        },
                        fixText: {
                            en: "Tap 'Roll Back to Step 5' to re-dilate the pleural opening to at least one finger's width, and keep the blades spread wide open as you withdraw them in an opposing motion with your index finger.",
                            de: "Tippen Sie auf „Zurück zu Schritt 5“, um die Pleuraöffnung erneut auf mindestens Fingerbreite aufzuspreizen, und halten Sie die Branchen beim gegenläufigen Herausziehen mit dem Zeigefinger weit geöffnet."
                        }
                    },
                    {
                        text: {
                            en: "Inserted my finger, but I feel rough muscle/fascia instead of smooth pleura (or did not check for sharp rib fracture splinters).",
                            de: "Den Finger eingeführt, taste jedoch raues Muskel-/Fasziengewebe statt glatter Pleura (oder habe nicht auf scharfe Frakturkanten bei Rippenfraktur geachtet)."
                        },
                        isOptimal: false,
                        category: { en: "Extrapleural Layer Misinterpretation", de: "Fehlinterpretation einer extrapleuralen Schicht" },
                        riskText: {
                            en: "Feeling rough fibrous tissue indicates your finger is in an extrapleural plane (leading to misplaced drainage), and failing to palpate cautiously around fractured ribs risks lacerating your gloved finger on sharp bone splinters.",
                            de: "Raues, faseriges Gewebe deutet auf eine extrapleurale Lage hin (Risiko einer Fehllage der Drainage); unvorsichtiges Tasten bei Rippenfrakturen birgt die Gefahr einer Eigenverletzung durch scharfe Knochensplitter."
                        },
                        fixText: {
                            en: "Palpate cautiously for sharp rib edges without forcing your finger through muscle, and tap 'Roll Back to Step 5' to re-confirm true intrapleural dilation before repeating the opposing-motion swap.",
                            de: "Tasten Sie vorsichtig nach scharfen Rippenkanten, ohne den Finger gewaltsam durch Muskulatur zu drücken, und tippen Sie auf „Zurück zu Schritt 5“, um eine echte intrapleurale Aufdehnung erneut zu sichern, bevor Sie den gegenläufigen Wechsel wiederholen."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 7,
        shortTitle: {
            en: "360° Intrapleural Palpation",
            de: "360°-Austastung der Pleurahöhle"
        },
        actionPrompt: {
            en: "Perform a 360° sweep of the pleura from the inside with your index finger, palpating the inner surface of the ribs. Confirm intrapleural position, release minor adhesions gently, and leave your finger parked inside the perforation.",
            de: "Führen Sie mit dem Zeigefinger eine 360°-Austastung der Pleura von innen durch und ertasten Sie die Innenseite der Rippen. Bestätigen Sie die intrapleurale Lage, lösen Sie lockere Verklebungen vorsichtig und lassen Sie den Finger in der Perforation verbleiben."
        },
        compactBullets: {
            en: [
                "1. Rotate index finger 360° inside pleural cavity",
                "2. Palpate ribs from inside & rule out organ/diaphragm injury",
                "3. KEEP FINGER PARKED inside perforation as guide"
            ],
            de: [
                "1. Zeigefinger in der Pleurahöhle um 360° rotieren",
                "2. Rippen von innen tasten & Organ-/Zwerchfellverletzung ausschließen",
                "3. Finger als Leitstruktur in der Perforation belassen"
            ]
        },
        criticalCue: {
            en: "Confirm true intrapleural position and rule out diaphragm rupture. Never forcefully tear adhesions, and do not remove your finger early.",
            de: "Bestätigen Sie eindeutig die intrapleurale Lage und schließen Sie eine Zwerchfellruptur aus. Lösen Sie Verklebungen niemals gewaltsam und ziehen Sie den Finger nicht vorzeitig heraus."
        },
        demoFocus: {
            en: "Full 360° internal finger rotation palpating smooth pleura and internal rib surfaces, keeping the index finger parked in the tract afterward.",
            de: "Vollständige 360°-Austastung entlang der glatten Pleura und Rippeninnenseiten; Zeigefinger anschließend als Leitstruktur geparkt lassen."
        },
        videoDescription: {
            en: "Show the non-dominant index finger inside the pleural cavity executing a full 360° internal sweep along the smooth parietal pleura and inner rib surfaces to confirm intrapleural position and gently clear minor adhesions, then leaving the index finger parked inside the perforation as a guide.",
            de: "Zeigt den nicht-dominanten Zeigefinger in der Pleurahöhle bei einer vollständigen 360°-Austastung entlang der glatten Pleura parietalis und der Rippeninnenseiten zur Bestätigung der intrapleuralen Lage und zum behutsamen Lösen kleiner Verklebungen; anschließend bleibt der Zeigefinger als Leitstruktur in der Perforation geparkt."
        },
        rollbackTarget: 5,
        questions: [
            {
                id: "Q7.1",
                label: {
                    en: "Q7.1: 360° Sweep & Finger Guide Parking",
                    de: "Q7.1: 360°-Austastung & Verbleib des Führungsfingers"
                },
                questionText: {
                    en: "What did you confirm during palpation, and where is your index finger right now?",
                    de: "Was haben Sie bei der Austastung bestätigt, und wo befindet sich Ihr Zeigefinger im Moment?"
                },
                gateBadge: {
                    en: "HARD BLOCK / TRACT ROLLBACK GATE",
                    de: "Harte Sperre / Zugangs-Rückschritt"
                },
                options: [
                    {
                        text: {
                            en: "Rotated my finger 360° feeling the smooth inner rib surfaces and pleura (ruling out organ contact/adhesions), and left my finger parked inside the opening.",
                            de: "Den Finger um 360° rotiert, dabei die glatten Rippeninnenseiten und die Pleura getastet (Organberührung/Verklebungen ausgeschlossen) und den Finger in der Öffnung belassen."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Completed the 360° palpation, and then pulled my finger out of the chest wall to pick up the chest tube.",
                            de: "Die 360°-Austastung abgeschlossen und den Finger anschließend aus der Thoraxwand gezogen, um die Thoraxdrainage aufzunehmen."
                        },
                        isOptimal: false,
                        category: { en: "Premature Finger Withdrawal", de: "Vorzeitiges Zurückziehen des Fingers" },
                        riskText: {
                            en: "Removing your finger early lets tissue layers shift and close the access tract, forcing blind re-entry in Step 8 and strongly increasing the risk of subcutaneous or extrapleural tunneling.",
                            de: "Ein vorzeitiges Entfernen des Fingers führt zum Verschieben der Gewebeschichten und zum Verlust des Zugangskanals, erzwingt in Schritt 8 ein blindes Wiedereinführen und erhöht stark das Risiko einer subkutanen oder extrapleuralen Tunnelung."
                        },
                        fixText: {
                            en: "Carefully re-insert your non-dominant index finger into the pleural opening (or tap 'Roll Back to Step 5' if the tract collapsed), confirm inner rib contact, and keep your finger parked inside while picking up the clamped tube with your dominant hand.",
                            de: "Führen Sie Ihren nicht-dominanten Zeigefinger vorsichtig erneut in die Pleuraöffnung ein (oder tippen Sie auf „Zurück zu Schritt 5“, falls der Kanal kollabiert ist), bestätigen Sie den inneren Rippenkontakt und belassen Sie den Finger im Zugang, während Sie mit der dominanten Hand die eingespannte Drainage aufnehmen."
                        }
                    },
                    {
                        text: {
                            en: "My fingertip only reached the intercostal muscles and could not sweep 360° along the inner surface of the ribs.",
                            de: "Meine Fingerspitze erreichte nur die Interkostalmuskulatur und konnte die Rippeninnenseite nicht um 360° abtasten."
                        },
                        isOptimal: false,
                        category: { en: "Shallow Extrapleural Finger Position", de: "Zu flache, extrapleurale Fingerlage" },
                        riskText: {
                            en: "Being unable to palpate the smooth inner surface of the ribs indicates extrapleural positioning; advancing a drain without confirmed intrapleural entry risks subcutaneous placement or undetected lung/abdominal injury.",
                            de: "Wenn die glatte Rippeninnenseite nicht tastbar ist, liegt eine extrapleurale Position vor; das Vorschieben einer Drainage ohne bestätigte intrapleurale Lage riskiert eine subkutane Fehllage oder unbemerkte Lungen- bzw. Abdominalverletzungen."
                        },
                        fixText: {
                            en: "Tap 'Roll Back to Step 5' to re-establish and dilate true intrapleural entry, re-insert your index finger via opposing motion, confirm a full 360° sweep along the inner rib surfaces, and leave your finger parked.",
                            de: "Tippen Sie auf „Zurück zu Schritt 5“, um einen echten intrapleuralen Zugang neu herzustellen und aufzuspreizen, führen Sie den Zeigefinger gegenläufig ein, bestätigen Sie eine vollständige 360°-Austastung entlang der Rippeninnenseiten und lassen Sie den Finger dort verbleiben."
                        }
                    },
                    {
                        text: {
                            en: "Felt resistance/adhesions inside the cavity and pushed forcefully to break them.",
                            de: "Ich habe Widerstand bzw. Verklebungen in der Höhle gespürt und kräftig dagegen gedrückt, um sie zu lösen."
                        },
                        isOptimal: false,
                        category: { en: "Forceful Adhesion Tearing Hazard", de: "Gefahr durch gewaltsames Lösen von Verklebungen" },
                        riskText: {
                            en: "Forcefully tearing dense pleuropulmonary adhesions can avulse lung parenchyma, causing massive intrathoracic hemorrhage, persistent air leak, or visceral organ injury.",
                            de: "Das gewaltsame Zerreißen fester pleuropulmonaler Verklebungen kann zu einem Lungeneinriss mit massiver intrathorakaler Blutung, persistierendem Luftleck oder Verletzungen innerer Organe führen."
                        },
                        fixText: {
                            en: "Stop applying force immediately. Only clear loose, filmy adhesions with gentle sweeping; if firm resistance persists, redirect gently toward an unobstructed intrapleural path (or reassess the insertion site clinically) while keeping your finger parked in the confirmed pleural opening.",
                            de: "Stoppen Sie die Kraftanwendung sofort. Lösen Sie ausschließlich lockere, zarte Verklebungen durch sanftes Ausstreichen; bei festem Widerstand weichen Sie behutsam in einen freien intrapleuralen Weg aus (bzw. prüfen klinisch die Insertionsstelle neu), während Ihr Finger in der bestätigten Pleuraöffnung verbleibt."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 8,
        shortTitle: {
            en: "Drain Insertion & Directional Alignment",
            de: "Einführen und Ausrichten der Drainage"
        },
        actionPrompt: {
            en: "Pull your intrapleural index finger slightly back to the perforation opening. Insert the forceps-clamped drain until the 1 cm protruding tip contacts your fingertip. Turn the forceps to align ventro-cranially (pneumothorax) or dorso-cranially/dorso-caudally (hemothorax), then open the forceps.",
            de: "Ziehen Sie Ihren intrapleuralen Zeigefinger leicht bis an die Perforationsöffnung zurück. Führen Sie die mit der Kornzange armierte Drainage ein, bis die 1 cm überstehende Spitze Ihre Fingerspitze berührt. Drehen Sie die Kornzange zur Ausrichtung nach ventro-kranial (Pneumothorax) oder nach dorso-kranial/dorso-kaudal (Hämatothorax) und öffnen Sie erst dann die Kornzange."
        },
        compactBullets: {
            en: [
                "1. Pull finger back to inner pleural opening",
                "2. Touch 1 cm drain tip directly onto your fingertip",
                "3. Rotate forceps to target direction, THEN open forceps"
            ],
            de: [
                "1. Finger leicht bis an die innere Pleuraöffnung zurückziehen",
                "2. 1 cm überstehende Drainagespitze direkt an die Fingerspitze führen",
                "3. Kornzange in Zielrichtung drehen, erst dann Kornzange öffnen"
            ]
        },
        criticalCue: {
            en: "Your finger acts like a guidewire. Only open the forceps after establishing tip-to-finger contact and aligning the trajectory.",
            de: "Ihr Finger dient als Leitstruktur, vergleichbar einem Führungsdraht. Öffnen Sie die Kornzange erst nach sicherem Kontakt zwischen Drainagespitze und Finger sowie korrekter Ausrichtung."
        },
        demoFocus: {
            en: "Tactile rendezvous of the 1 cm protruding drain tip onto the intrapleural fingertip, rotational alignment of the forceps, and releasing the forceps lock.",
            de: "Taktiler Kontakt der 1 cm überstehenden Drainagespitze an der intrapleuralen Fingerspitze, Ausrichten der Kornzange und anschließendes Öffnen."
        },
        videoDescription: {
            en: "Show the intrapleural index finger pulling slightly back to the inner pleural perforation, the clamped drain advancing in the dominant hand until the 1 cm protruding soft tip makes direct tactile contact with the fingertip, rotating the forceps to align ventro-cranially (pneumothorax) or dorso-cranially/dorso-caudally (hemothorax), and only then opening the forceps lock.",
            de: "Zeigt, wie der intrapleurale Zeigefinger leicht bis an die innere Pleuraperforation zurückgezogen wird, die mit der Kornzange gefasste Drainage in der dominanten Hand bis zum direkten taktilen Kontakt zwischen der 1 cm überstehenden weichen Drainagespitze und der Fingerspitze eingeführt wird, die Kornzange zur Ausrichtung nach ventro-kranial (Pneumothorax) bzw. dorso-kranial/dorso-kaudal (Hämatothorax) gedreht wird und erst danach die Kornzange geöffnet wird."
        },
        rollbackTarget: 7,
        questions: [
            {
                id: "Q8.1",
                label: {
                    en: "Q8.1: Fingertip-to-Drain Rendezvous",
                    de: "Q8.1: Kontakt zwischen Fingerspitze und Drainagespitze"
                },
                questionText: {
                    en: "How did you introduce the clamped drainage tube into the pleural opening?",
                    de: "Wie haben Sie den mit der Kornzange gefassten Drainageschlauch in die Pleuraöffnung eingeführt?"
                },
                gateBadge: {
                    en: "HARD BLOCK: GUIDEWIRE FINGER CONTACT",
                    de: "Harte Sperre: Leitfinger-Kontakt"
                },
                options: [
                    {
                        text: {
                            en: "Pulled my intrapleural finger slightly back to the inner opening, advanced the forceps in my dominant hand until the 1 cm protruding drain tip touched my fingertip, and kept the forceps closed.",
                            de: "Den intrapleuralen Finger leicht bis zur inneren Öffnung zurückgezogen, die Kornzange in der dominanten Hand bis zum Kontakt zwischen 1 cm überstehender Drainagespitze und Fingerspitze vorgeschoben und die Kornzange dabei geschlossen gehalten."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Pushed the clamped drain into the incision alongside my finger without feeling direct contact between the 1 cm drain tip and my fingertip.",
                            de: "Die gefasste Drainage neben meinem Finger in die Inzision geschoben, ohne direkten Kontakt zwischen der 1 cm langen Drainagespitze und meiner Fingerspitze zu spüren."
                        },
                        isOptimal: false,
                        category: { en: "Blind Insertion Without Finger Contact", de: "Blindes Einführen ohne Fingerkontakt" },
                        riskText: {
                            en: "Advancing without direct fingertip-to-drain contact frequently tunnels the drain into subcutaneous or intermuscular tissue, causing subcutaneous emphysema and failure to decompress a tension pneumothorax.",
                            de: "Ein Vorschieben ohne direkten Spitze-zu-Finger-Kontakt tunnelt die Drainage häufig subkutan oder intermuskulär, was zu Hautemphysem und fehlender Entlastung bis hin zum Spannungspneumothorax führt."
                        },
                        fixText: {
                            en: "Pull the clamped drain back slightly, keep your non-dominant index finger at the inner pleural opening, and advance the forceps until you clearly feel the 1 cm soft drain tip press against your fingertip before rotating or unclamping.",
                            de: "Ziehen Sie die gefasste Drainage etwas zurück, belassen Sie den nicht-dominanten Zeigefinger an der inneren Pleuraöffnung und schieben Sie die Kornzange vor, bis Sie die 1 cm überstehende weiche Drainagespitze deutlich an Ihrer Fingerspitze spüren, bevor Sie drehen oder öffnen."
                        }
                    },
                    {
                        text: {
                            en: "Pulled my finger completely out of the incision to make room for the forceps and tube.",
                            de: "Meinen Finger vollständig aus der Inzision gezogen, um Platz für Kornzange und Schlauch zu schaffen."
                        },
                        isOptimal: false,
                        category: { en: "Missing Finger Guidewire", de: "Fehlender Leitfinger" },
                        riskText: {
                            en: "Removing your guiding finger eliminates your tactile guidewire into the pleural cavity, making blind forceps insertion highly prone to extrapleural tunneling or visceral organ perforation.",
                            de: "Das Entfernen des führenden Fingers nimmt Ihnen die taktile Leitstruktur in die Pleurahöhle, sodass ein blindes Einführen der Kornzange ein hohes Risiko für extrapleurale Tunnelung oder Organperforationen birgt."
                        },
                        fixText: {
                            en: "Withdraw the tube, tap 'Roll Back to Step 7' to re-insert and park your intrapleural index finger at the inner pleural opening, and then guide the 1 cm protruding drain tip directly onto your fingertip.",
                            de: "Ziehen Sie den Schlauch zurück, tippen Sie auf „Zurück zu Schritt 7“, um Ihren intrapleuralen Zeigefinger wieder an der inneren Pleuraöffnung zu positionieren, und führen Sie anschließend die 1 cm überstehende Drainagespitze direkt an Ihre Fingerspitze."
                        }
                    }
                ]
            },
            {
                id: "Q8.2",
                label: {
                    en: "Q8.2: Directional Alignment & Unclamping",
                    de: "Q8.2: Richtungsausrichtung & Öffnen der Kornzange"
                },
                questionText: {
                    en: "How did you align the tube and when did you open the dressing forceps?",
                    de: "Wie haben Sie die Drainage ausgerichtet und wann haben Sie die Kornzange geöffnet?"
                },
                gateBadge: {
                    en: "STEP-BACK ROLLBACK / RE-CLAMP GATE",
                    de: "Rückschritt / Erneutes Fassen erforderlich"
                },
                options: [
                    {
                        text: {
                            en: "Kept the drain tip on my finger, rotated the forceps to aim ventro-cranially (for pneumothorax) or dorso-caudally/dorso-cranially (for hemothorax), and only then opened the forceps.",
                            de: "Die Drainagespitze am Finger belassen, die Kornzange nach ventro-kranial (bei Pneumothorax) bzw. dorso-kaudal/dorso-kranial (bei Hämatothorax) gedreht und erst dann geöffnet."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Opened the forceps as soon as the tip entered the skin incision, before rotating into the target anatomical direction.",
                            de: "Die Kornzange sofort nach dem Eintritt der Spitze in den Hautschnitt geöffnet, noch bevor sie in die anatomische Zielrichtung gedreht wurde."
                        },
                        isOptimal: false,
                        category: { en: "Premature Forceps Release", de: "Vorzeitiges Öffnen der Kornzange" },
                        riskText: {
                            en: "Releasing the drain before crossing the pleural opening and aligning its trajectory leaves the flexible tube unguided inside the chest wall, causing subcutaneous tunneling, coiling, or ineffective drainage.",
                            de: "Das Loslassen der Drainage vor dem Passieren der Pleuraöffnung und vor der Richtungsausrichtung lässt den flexiblen Schlauch ungeführt in der Thoraxwand zurück und verursacht subkutane Tunnelung, Aufrollen oder fehlende Drainagenfunktion."
                        },
                        fixText: {
                            en: "Withdraw the tube, re-clamp the forceps firmly 1 cm behind the tip, guide the tip back onto your parked intrapleural fingertip (tap 'Roll Back to Step 7' if you lost finger position), rotate into alignment, and only then open the forceps.",
                            de: "Ziehen Sie die Drainage zurück, spannen Sie die Kornzange erneut fest 1 cm hinter der Spitze ein, führen Sie die Spitze wieder an Ihre geparkte intrapleurale Fingerspitze (tippen Sie auf „Zurück zu Schritt 7“, falls die Fingerposition verloren ging), drehen Sie in die Zielrichtung und öffnen Sie erst dann die Kornzange."
                        }
                    },
                    {
                        text: {
                            en: "Aimed the tube straight medially toward the mediastinum/heart, or aimed opposite to the clinical indication.",
                            de: "Die Drainage direkt nach medial in Richtung Mediastinum/Herz oder entgegen der klinischen Indikation ausgerichtet."
                        },
                        isOptimal: false,
                        category: { en: "Malaligned Trajectory Error", de: "Fehlerhafte Zielrichtung" },
                        riskText: {
                            en: "Aiming directly medially risks cardiac, pericardial, or great-vessel injury, while aiming opposite the clinical indication prevents effective evacuation of air (ventro-cranial) or blood (dorso-caudal/dorso-cranial).",
                            de: "Eine strikt mediale Ausrichtung gefährdet Herz, Perikard und große Gefäße; eine der Indikation entgegengesetzte Ausrichtung verhindert die effektive Entlastung von Luft (ventro-kranial) oder Blut (dorso-kaudal/dorso-kranial)."
                        },
                        fixText: {
                            en: "If the forceps are still clamped, keep the drain tip on your fingertip and rotate the forceps ventro-cranially (pneumothorax) or dorso-caudally/dorso-cranially (hemothorax) before unclamping; if already unclamped, withdraw the tube, re-clamp 1 cm behind the tip, and repeat alignment over your guiding finger.",
                            de: "Falls die Kornzange noch geschlossen ist, halten Sie die Drainagespitze an Ihrer Fingerspitze und drehen Sie die Kornzange vor dem Öffnen nach ventro-kranial (Pneumothorax) oder nach dorso-kaudal/dorso-kranial (Hämatothorax); falls bereits geöffnet, ziehen Sie den Schlauch zurück, spannen Sie 1 cm hinter der Spitze neu ein und wiederholen Sie die Ausrichtung über Ihren Leitfinger."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 9,
        shortTitle: {
            en: "Forceps Removal & Advancing to Target Depth",
            de: "Kornzange entfernen & Drainage bis zur Zieltiefe vorschieben"
        },
        actionPrompt: {
            en: "Pull out the opened forceps and set them aside without grasping tissue. Keeping your index finger in place as a guiding rail, advance the drainage tube smoothly over your finger to the estimated length mark.",
            de: "Ziehen Sie die geöffnete Kornzange heraus und legen Sie sie ab, ohne Gewebe zu fassen. Belassen Sie Ihren Zeigefinger als Leitschiene in Position und schieben Sie den Drainageschlauch kontrolliert über den Finger bis zur geschätzten Längenmarkierung vor."
        },
        compactBullets: {
            en: [
                "1. Withdraw OPENED forceps carefully (do not pinch tissue)",
                "2. Advance drain over guiding finger to estimated length",
                "3. Verify last side hole lies completely inside chest cavity"
            ],
            de: [
                "1. Geöffnete Kornzange vorsichtig herausziehen (kein Gewebe fassen)",
                "2. Drainage über den Leitfinger bis zur geschätzten Länge vorschieben",
                "3. Sicherstellen, dass das letzte Seitenloch vollständig intrathorakal liegt"
            ]
        },
        criticalCue: {
            en: "Read the centimeter markings on the tube and ensure all side holes lie completely intrathoracically.",
            de: "Lesen Sie die Zentimetermarkierungen auf dem Schlauch ab und stellen Sie sicher, dass alle Seitenlöcher vollständig intrathorakal zu liegen kommen."
        },
        demoFocus: {
            en: "Withdrawing open Kornzange safely, manually advancing the tube over the stationary guiding finger, and checking centimeter markings so the last side hole clears the chest wall.",
            de: "Geöffnete Kornzange sicher herausziehen, Drainage über den stationären Leitfinger vorschieben und Zentimetermarkierungen (letztes Seitenloch intrathorakal) prüfen."
        },
        videoDescription: {
            en: "Show the opened Kornzange being withdrawn carefully without pinching tissue and set aside, followed by manually advancing the chest tube smoothly over the stationary guiding index finger while checking the centimeter markings so that the last side hole (sentinel eye) clears the chest wall completely into the thoracic cavity.",
            de: "Zeigt das vorsichtige Herausziehen und Ablegen der geöffneten Kornzange, ohne Gewebe zu fassen, gefolgt vom kontrollierten manuellen Vorschieben der Thoraxdrainage über den stationären Leitfinger unter Beobachtung der Zentimetermarkierungen, bis das letzte Seitenloch (Sentinel-Öffnung) die Thoraxwand vollständig in die Thoraxhöhle passiert hat."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q9.1",
                label: {
                    en: "Q9.1: Open Forceps Withdrawal & Feeding",
                    de: "Q9.1: Herausziehen der geöffneten Kornzange & Vorschieben"
                },
                questionText: {
                    en: "How did you remove the forceps and advance the chest tube?",
                    de: "Wie haben Sie die Kornzange entfernt und die Thoraxdrainage vorgeschoben?"
                },
                gateBadge: {
                    en: "REVERSIBLE KINEMATIC FIX",
                    de: "Reversible kinematische Korrektur"
                },
                options: [
                    {
                        text: {
                            en: "Withdrew the forceps in the opened position without pinching tissue, and fed the drain smoothly over my stationary intrapleural index finger to the target depth.",
                            de: "Die Kornzange in geöffnetem Zustand herausgezogen, ohne Gewebe zu fassen, und die Drainage kontrolliert über den stationären intrapleuralen Zeigefinger bis zur Zieltiefe vorgeschoben."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Re-closed the forceps jaws while pulling them out, or snagged subcutaneous tissue.",
                            de: "Die Branchen der Kornzange beim Herausziehen wieder geschlossen oder subkutanes Gewebe mitgefasst."
                        },
                        isOptimal: false,
                        category: { en: "Tissue Pinching During Withdrawal", de: "Einklemmen von Gewebe beim Herausziehen" },
                        riskText: {
                            en: "Closing the forceps during exit pinches and tears intercostal tissue or vessels, causing bleeding and potentially dragging the chest tube out of position.",
                            de: "Das Schließen der Kornzange beim Zurückziehen klemmt und zerreißt Interkostalgewebe oder -gefäße, verursacht Blutungen und kann die Thoraxdrainage aus ihrer Position ziehen."
                        },
                        fixText: {
                            en: "Open the forceps jaws completely to release any snagged tissue, withdraw them smoothly while open, and confirm with your guiding finger that the tube remains aligned in the pleura before advancing it to depth.",
                            de: "Öffnen Sie die Branchen der Kornzange vollständig, um eingeklemmtes Gewebe freizugeben, ziehen Sie sie im geöffneten Zustand ruhig heraus und bestätigen Sie mit Ihrem Leitfinger, dass die Drainage korrekt in der Pleura liegt, bevor Sie sie auf Zieltiefe vorschieben."
                        }
                    },
                    {
                        text: {
                            en: "Felt strong mechanical resistance or kinking inside the cavity but continued pushing the tube forward.",
                            de: "Einen deutlichen mechanischen Widerstand oder ein Abknicken in der Höhle gespürt, den Schlauch aber dennoch weiter vorgeschoben."
                        },
                        isOptimal: false,
                        category: { en: "Forced Advancement Against Resistance", de: "Gewaltsames Vorschieben gegen Widerstand" },
                        riskText: {
                            en: "Pushing a chest tube against firm resistance risks kinking the lumen (blocking drainage), entering an interlobar fissure, or perforating the lung parenchyma, heart, diaphragm, or great vessels.",
                            de: "Das Vorschieben einer Thoraxdrainage gegen festen Widerstand riskiert ein Abknicken des Lumens (Funktionsverlust), das Eindringen in einen Interlobärspalt oder die Perforation von Lungenparenchym, Herz, Zwerchfell oder großen Gefäßen."
                        },
                        fixText: {
                            en: "Stop pushing immediately, pull the tube back a few centimeters until resistance clears, confirm smooth intrapleural passage along your guiding finger, gently adjust the angle, and advance smoothly without force.",
                            de: "Stoppen Sie das Vorschieben sofort, ziehen Sie den Schlauch einige Zentimeter zurück, bis der Widerstand nachlässt, überprüfen Sie das freie intrapleurale Gleiten entlang Ihres Leitfingers, passen Sie den Winkel sanft an und schieben Sie ohne Kraftaufwand vor."
                        }
                    }
                ]
            },
            {
                id: "Q9.2",
                label: {
                    en: "Q9.2: Sentinel Side-Hole Depth Check",
                    de: "Q9.2: Tiefenkontrolle des letzten Seitenlochs (Sentinel-Öffnung)"
                },
                questionText: {
                    en: "Look at the centimeter markings on the chest tube at the skin level: where is the last side hole (sentinel eye)?",
                    de: "Betrachten Sie die Zentimetermarkierungen der Thoraxdrainage auf Hautniveau: Wo befindet sich das letzte Seitenloch (Sentinel-Öffnung)?"
                },
                gateBadge: {
                    en: "HARD BLOCK: SENTINEL SIDE-HOLE DEPTH",
                    de: "Harte Sperre: Tiefenkontrolle letztes Seitenloch"
                },
                options: [
                    {
                        text: {
                            en: "The tube is at the pre-estimated depth mark, and all side holes lie completely inside the thoracic cavity.",
                            de: "Die Drainage befindet sich an der vorab geschätzten Tiefenmarkierung, und alle Seitenlöcher liegen vollständig innerhalb der Thoraxhöhle."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "The last side hole is still visible outside the skin or sits within the dissected chest wall tract.",
                            de: "Das letzte Seitenloch ist noch außerhalb der Haut sichtbar oder liegt im präparierten Thoraxwandkanal."
                        },
                        isOptimal: false,
                        category: { en: "Shallow Insertion — Side Hole Exposed", de: "Zu flache Einlage - Seitenloch liegt frei" },
                        riskText: {
                            en: "Leaving a side hole outside the pleural cavity draws room air into the thorax (open pneumothorax) or vents pleural air into the chest wall (subcutaneous emphysema), causing persistent air leaks and drainage failure.",
                            de: "Ein außerhalb der Pleurahöhle gelegenes Seitenloch saugt Raumluft in den Thorax (offener Pneumothorax) oder leitet Pleuraluft in die Thoraxwand (Hautemphysem), was zu persistierenden Luftlecks und Drainagenversagen führt."
                        },
                        fixText: {
                            en: "Keeping your guiding finger in place, gently advance the chest tube further into the pleural cavity until the skin-level centimeter mark matches your pre-estimated depth and all side holes sit completely intrathoracically.",
                            de: "Belassen Sie Ihren Leitfinger in Position und schieben Sie die Thoraxdrainage vorsichtig weiter in die Pleurahöhle vor, bis die Zentimetermarkierung auf Hautniveau Ihrer vorab geschätzten Tiefe entspricht und alle Seitenlöcher vollständig intrathorakal liegen."
                        }
                    },
                    {
                        text: {
                            en: "The tube was pushed in as far as it would go, well past the estimated patient depth mark.",
                            de: "Der Schlauch wurde bis zum Anschlag deutlich über die geschätzte patientenabhängige Tiefenmarkierung hinaus vorgeschoben."
                        },
                        isOptimal: false,
                        category: { en: "Excessive Insertion Depth Error", de: "Fehler: Zu tiefe Einlage" },
                        riskText: {
                            en: "Over-insertion causes the tube to abut the mediastinum or pleural apex, leading to kinking, severe positional pain, arrhythmias, or erosion/perforation of intrathoracic organs.",
                            de: "Eine zu tiefe Einlage lässt die Drainage am Mediastinum oder an der Lungenspitze anstoßen und führt zu Abknicken, starken lageabhängigen Schmerzen, Herzrhythmusstörungen oder Erosion/Perforation intrathorakaler Organe."
                        },
                        fixText: {
                            en: "Gently pull the chest tube back over your guiding finger to your pre-estimated centimeter mark at skin level while verifying that the last side hole remains completely inside the thoracic cavity.",
                            de: "Ziehen Sie die Thoraxdrainage vorsichtig über Ihren Leitfinger bis zur vorab geschätzten Zentimetermarkierung auf Hautniveau zurück und vergewissern Sie sich dabei, dass das letzte Seitenloch vollständig intrathorakal verbleibt."
                        }
                    }
                ]
            }
        ]
    },
    {
        stepNumber: 10,
        shortTitle: {
            en: "Functional Check & Finger Withdrawal",
            de: "Funktionskontrolle & Zurückziehen des Fingers"
        },
        actionPrompt: {
            en: "Verify respiratory fogging of the inserted drain (or blood outflow). Pull out your guiding index finger next to the drain without displacing it (stabilizing the drain with your dominant hand). Keep the drain clamped or attach a Heimlich valve (during spontaneous breathing).",
            de: "Überprüfen Sie das atemsynchrone Beschlagen der eingelegten Drainage (oder den Blutabfluss). Ziehen Sie Ihren Leitfinger neben der Drainage heraus, ohne diese zu dislozieren (Stabilisierung der Drainage mit der dominanten Hand). Halten Sie die Drainage abgeklemmt oder schließen Sie ein Heimlichventil an (bei Spontanatmung)."
        },
        compactBullets: {
            en: [
                "1. Check tube for respiratory fogging / fluid outflow",
                "2. Stabilize drain with dominant hand while sliding finger out",
                "3. Clamp drain or attach Heimlich valve immediately"
            ],
            de: [
                "1. Schlauch auf atemsynchrones Beschlagen / Flüssigkeitsabfluss prüfen",
                "2. Drainage mit dominanter Hand stabilisieren, während der Finger herausgezogen wird",
                "3. Drainage sofort abklemmen oder Heimlichventil anbringen"
            ]
        },
        criticalCue: {
            en: "Absence of fogging indicates kinking or extrapleural misplacement. Prevent air entry via an open drain during spontaneous breathing.",
            de: "Ausbleibendes Beschlagen spricht für ein Abknicken oder eine extrapleurale Fehllage. Verhindern Sie bei Spontanatmung den Lufteintritt über eine offene Drainage."
        },
        demoFocus: {
            en: "Observing condensation fogging inside the drain, two-handed stabilization while withdrawing the index finger, and immediate clamping / Heimlich valve placement.",
            de: "Atemsynchrones Beschlagen im Schlauch prüfen, Drainage beim Herausziehen des Leitfingers beidhändig stabilisieren und sofort abklemmen bzw. Heimlichventil aufsetzen."
        },
        videoDescription: {
            en: "Show visible respiratory condensation (fogging) pulsing inside the clear lumen of the chest tube (or fluid/blood outflow), two-handed stabilization holding the tube securely against the chest wall with the dominant hand while sliding the guiding index finger out next to it, and immediate clamping of the distal drain end or attachment of a Heimlich valve.",
            de: "Zeigt sichtbares atemsynchrones Beschlagen (Kondensation) im klaren Lumen des Drainageschlauchs (oder Flüssigkeits-/Blutabfluss), die beidhändige Stabilisierung, bei der die dominante Hand die Drainage sicher an der Thoraxwand fixiert, während der Leitfinger daneben herausgezogen wird, sowie das sofortige Abklemmen des distalen Drainageendes oder das Aufsetzen eines Heimlichventils."
        },
        rollbackTarget: null,
        questions: [
            {
                id: "Q10.1",
                label: {
                    en: "Q10.1: Intrapleural Functional Check",
                    de: "Q10.1: Intrapleurale Funktionskontrolle"
                },
                questionText: {
                    en: "Before removing your finger, what functional signs did you verify in the tube?",
                    de: "Welche Funktionszeichen haben Sie an der Drainage überprüft, bevor Sie Ihren Finger herausgezogen haben?"
                },
                gateBadge: {
                    en: "HARD BLOCK: FUNCTIONAL VERIFICATION",
                    de: "Harte Sperre: Funktionsprüfung"
                },
                options: [
                    {
                        text: {
                            en: "Observed respiratory condensation (fogging) inside the clear tube lumen and/or expected fluid/blood outflow, while my finger confirmed smooth intrathoracic entry.",
                            de: "Atemkondensation (Beschlagen) im klaren Schlauchlumen und/oder erwarteten Flüssigkeits-/Blutabfluss beobachtet, während mein Finger das glatte intrathorakale Eintreten bestätigte."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Did not check for fogging/outflow, or noticed no signs of intrapleural function.",
                            de: "Nicht auf Beschlagen/Abfluss geachtet oder keine Zeichen einer intrapleuralen Funktion festgestellt."
                        },
                        isOptimal: false,
                        category: { en: "Missing Functional Signs Overlooked", de: "Fehlende Funktionszeichen übersehen" },
                        riskText: {
                            en: "Skipping the functional check—or ignoring absent respiratory condensation or outflow—leaves an extrapleural, kinked, or obstructed drain undetected, risking failed decompression and clinical deterioration.",
                            de: "Das Unterlassen der Funktionskontrolle - oder das Ignorieren fehlender Atemkondensation bzw. fehlenden Abflusses - lässt eine extrapleurale, abgeknickte oder verlegte Drainage unentdeckt und riskiert eine ausbleibende Entlastung sowie eine klinische Verschlechterung."
                        },
                        fixText: {
                            en: "Before removing your finger, palpate along the tube through the pleural perforation to rule out kinking or extrapleural looping, check the clear lumen for respiratory fogging or fluid/blood outflow, and reposition if needed.",
                            de: "Tasten Sie vor dem Entfernen Ihres Fingers entlang des Schlauchs durch die Pleuraperforation, um ein Abknicken oder eine extrapleurale Schlingenbildung auszuschließen, prüfen Sie das klare Lumen auf Beschlagen oder Flüssigkeits-/Blutabfluss und korrigieren Sie bei Bedarf die Lage."
                        }
                    }
                ]
            },
            {
                id: "Q10.2",
                label: {
                    en: "Q10.2: Finger Withdrawal & Air-Entry Prevention",
                    de: "Q10.2: Herausziehen des Fingers & Verhindern von Lufteintritt"
                },
                questionText: {
                    en: "How did you withdraw your guiding finger and secure the open end of the drain?",
                    de: "Wie haben Sie Ihren Leitfinger herausgezogen und das offene Ende der Drainage gesichert?"
                },
                gateBadge: {
                    en: "HARD BLOCK: AIR-ENTRY & DISLOCATION CHECK",
                    de: "Harte Sperre: Prüfung auf Lufteintritt & Dislokation"
                },
                options: [
                    {
                        text: {
                            en: "Stabilized the tube against the chest wall with my dominant hand while sliding my finger out next to it, and immediately clamped the drain / attached a Heimlich valve.",
                            de: "Die Drainage mit der dominanten Hand an der Thoraxwand stabilisiert, während der Finger daneben herausgezogen wurde, und die Drainage sofort abgeklemmt bzw. ein Heimlichventil angeschlossen."
                        },
                        isOptimal: true,
                        category: { en: "Optimal State", de: "Optimaler Zustand" }
                    },
                    {
                        text: {
                            en: "Pulled my guiding finger out without holding the tube down, causing the drain to slip outward by several centimeters.",
                            de: "Den Leitfinger herausgezogen, ohne den Schlauch festzuhalten, wodurch die Drainage mehrere Zentimeter herausgerutscht ist."
                        },
                        isOptimal: false,
                        category: { en: "Tube Dislocation During Finger Withdrawal", de: "Dislokation der Drainage beim Herausziehen des Fingers" },
                        riskText: {
                            en: "Outward slippage can pull the sentinel side hole into the chest wall or outside the skin, causing air leaks, subcutaneous emphysema, and loss of effective pleural drainage.",
                            de: "Ein Herausrutschen kann das letzte Seitenloch (Sentinel-Öffnung) in die Thoraxwand oder vor das Hautniveau ziehen und Luftlecks, Hautemphysem sowie den Verlust einer wirksamen Pleuradrainage verursachen."
                        },
                        fixText: {
                            en: "Check the skin-level centimeter mark immediately to confirm all side holes are still intrathoracic (note: in real clinical care, never blindly re-advance a contaminated external segment—re-verify target depth on the simulator), stabilize the tube firmly against the chest wall, and clamp the drain or attach a Heimlich valve.",
                            de: "Prüfen Sie sofort die Zentimetermarkierung auf Hautniveau, um sicherzustellen, dass alle Seitenlöcher noch intrathorakal liegen (Hinweis: Im realen klinischen Einsatz darf ein kontaminierter äußerer Schlauchabschnitt niemals blind nachgeschoben werden - verifizieren Sie am Simulator die Zieltiefe erneut), stabilisieren Sie den Schlauch fest an der Thoraxwand und klemmen Sie die Drainage ab oder bringen Sie ein Heimlichventil an."
                        }
                    },
                    {
                        text: {
                            en: "Withdrew my finger cleanly, but left the end of the chest tube unclamped and open to room air in a spontaneously breathing patient.",
                            de: "Den Finger sauber herausgezogen, das Ende der Thoraxdrainage bei einem spontan atmenden Patienten jedoch unabgeklemmt und offen zur Raumluft gelassen."
                        },
                        isOptimal: false,
                        category: { en: "Unclamped Drain — Open Pneumothorax Hazard", de: "Unabgeklemmte Drainage - Gefahr eines offenen Pneumothorax" },
                        riskText: {
                            en: "An unclamped drain open to room air during spontaneous breathing draws air directly into the pleural cavity on inspiration, rapidly worsening a pneumothorax or triggering a tension pneumothorax.",
                            de: "Eine bei Spontanatmung offene, unabgeklemmte Drainage saugt bei der Inspiration direkt Luft in die Pleurahöhle ein, was einen Pneumothorax rasch verschlechtert oder einen Spannungspneumothorax auslösen kann."
                        },
                        fixText: {
                            en: "Immediately clamp the distal end of the chest tube or attach a Heimlich valve (or water-seal drainage system) while keeping the tube stabilized at its verified depth mark.",
                            de: "Klemmen Sie das distale Ende der Thoraxdrainage sofort ab oder schließen Sie ein Heimlichventil (oder ein Wasserschloss-Drainagesystem) an, während Sie den Schlauch stabil an der verifizierten Tiefenmarkierung halten."
                        }
                    }
                ]
            }
        ]
    }
];

/* =========================================================================
    3. APPLICATION STATE & LOCALIZATION HELPERS
    ========================================================================= */
const appState = {
    lang: "de",                   // "en" | "de"
    currentStepIndex: 0,          // 0..9
    currentState: "A",            // "A" (Prompt), "B" (Video), "C" (Quiz), "D" (Remediation), "DONE" (Session Summary)
    currentQuestionIndex: 0,      // 0 or 1 within current step
    textMode: "COMPACT",          // Persistent user preference from top-right toggle: "FULL" or "COMPACT"
    temporaryFullStepIndex: null, // Step index with temporary full-text expansion from compact checklist tap
    frameMode: "BEZEL",           // "BEZEL" (1024x768) or "FILL"
    isIpadMode: false,
    // Track verification status per question ID: 'PENDING' | 'VERIFIED' | 'FAILED'
    questionStatus: {},
    // Store shuffled option indices per question ID so language switching preserves exact screen order
    shuffledOptionIndices: {},
    // Store index references for State D so language switching re-renders active remediation live
    lastErrorRef: null,
    // Simulated Video Player State
    video: {
        isPlaying: false,
        currentTime: 0,
        duration: 15.0,
        rafId: null,
        lastTick: null
    },
    // Telemetry log array
    telemetry: [],
    sessionStartTime: Date.now()
};

/* Localized lookup helpers */
function ui() {
    return UI_STRINGS[appState.lang];
}

function loc(entry) {
    if (entry && typeof entry === "object" && ("en" in entry || "de" in entry)) {
        return entry[appState.lang] !== undefined ? entry[appState.lang] : entry.en;
    }
    return entry;
}

function toggleLanguage() {
    appState.lang = appState.lang === "en" ? "de" : "en";
    document.documentElement.lang = appState.lang;
    logEvent("TOGGLE_LANGUAGE", `Switched language to ${appState.lang.toUpperCase()}`);
    renderStaticChrome();
    renderCurrentState();
}

function renderStaticChrome() {
    const s = ui();
    document.title = s.pageTitle;
    document.getElementById("researcherBadge").textContent = s.researcherBadge;
    document.getElementById("btnToggleFrame").textContent = appState.frameMode === "BEZEL" ? s.frameBezel : s.frameFill;
    document.getElementById("labelJump").textContent = s.jumpLabel;

    const resetBtn = document.getElementById("btnResetSessionBar");
    resetBtn.textContent = s.resetSessionBar;
    resetBtn.title = s.resetSessionTitle;

    document.getElementById("labelExportCsvBar").textContent = s.exportCsvBar;
    document.getElementById("btnViewLogBar").textContent = s.viewLogBar;

    const hideBtn = document.getElementById("btnHideBar");
    hideBtn.textContent = s.hideBar;
    hideBtn.title = s.hideBarTitle;

    document.getElementById("btnRestoreResearcherBar").textContent = s.restoreBar;

    const textModeBtn = document.getElementById("btnTextModeToggle");
    textModeBtn.title = s.textModeTitle;
    document.getElementById("labelTextModePrefix").textContent = s.textModePrefix;
    document.getElementById("labelTextMode").textContent = appState.textMode === "FULL" ? s.textModeFull : s.textModeCompact;

    // Update language toggle visual pills
    document.getElementById("btnLangToggle").title = s.langToggleTitle;
    const enPill = document.getElementById("langPillEn");
    const dePill = document.getElementById("langPillDe");
    if (appState.lang === "en") {
        enPill.className = "px-1.5 py-0.5 bg-[#111] text-[#f6f6f2] font-extrabold";
        dePill.className = "px-1.5 py-0.5 text-[#111] font-bold";
    } else {
        enPill.className = "px-1.5 py-0.5 text-[#111] font-bold";
        dePill.className = "px-1.5 py-0.5 bg-[#111] text-[#f6f6f2] font-extrabold";
    }

    // Repopulate step jump dropdown in active language while preserving selection
    populateResearcherDropdown();
    document.getElementById("stepJumpSelect").value = String(appState.currentStepIndex);

    // Update telemetry ticker if still empty
    if (appState.telemetry.length === 0) {
        document.getElementById("telemetryLastEvent").textContent = s.logReady;
    }

    // Telemetry Modal static text
    document.getElementById("modalTitle").textContent = s.modalTitle;
    document.getElementById("modalSubtitle").textContent = s.modalSubtitle;
    document.getElementById("btnModalClose").textContent = s.modalClose;
    document.getElementById("copyFeedbackMsg").textContent = s.copyReady;
    document.getElementById("btnCopyCsv").textContent = s.copyCsvBtn;
    document.getElementById("btnDownloadCsv").textContent = s.downloadCsvModalBtn;
}

/* Initialize Question Statuses */
function initVerificationState() {
    STEPS_DATA.forEach(step => {
        step.questions.forEach(q => {
            appState.questionStatus[q.id] = "PENDING";
            shuffleOptionsForQuestion(q);
        });
    });
}

/* Fisher-Yates Shuffle for Quiz Option Indices */
function shuffleOptionsForQuestion(questionObj) {
    const indices = questionObj.options.map((_, idx) => idx);
    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    appState.shuffledOptionIndices[questionObj.id] = indices;
}

/* Check if all sub-questions in a given step index are VERIFIED */
function isStepFullyVerified(stepIdx) {
    const step = STEPS_DATA[stepIdx];
    return step.questions.every(q => appState.questionStatus[q.id] === "VERIFIED");
}

/* Find first unverified question index in current step (or 0 if all verified) */
function getFirstUnverifiedQuestionIndex(stepIdx) {
    const step = STEPS_DATA[stepIdx];
    const idx = step.questions.findIndex(q => appState.questionStatus[q.id] !== "VERIFIED");
    return idx === -1 ? 0 : idx;
}

/* =========================================================================
    4. TELEMETRY LOGGING ENGINE
    ========================================================================= */
function logEvent(eventType, details = "") {
    const now = Date.now();
    const elapsedSec = ((now - appState.sessionStartTime) / 1000).toFixed(2);
    const isoTime = new Date(now).toISOString();
    const stepNum = appState.currentState === "DONE" ? "DONE" : (STEPS_DATA[appState.currentStepIndex]?.stepNumber || "DONE");
    const qId = appState.currentState === "DONE" ? "-" : (STEPS_DATA[appState.currentStepIndex]?.questions[appState.currentQuestionIndex]?.id || "-");

    const entry = {
        index: appState.telemetry.length + 1,
        timestampISO: isoTime,
        elapsedSeconds: elapsedSec,
        step: stepNum,
        state: appState.currentState,
        questionId: qId,
        textMode: appState.textMode,
        language: appState.lang.toUpperCase(),
        eventType: eventType,
        details: String(details).replace(/"/g, "'")
    };

    appState.telemetry.push(entry);

    const countEl = document.getElementById("telemetryCount");
    const lastEl = document.getElementById("telemetryLastEvent");
    if (countEl) countEl.textContent = appState.telemetry.length;
    if (lastEl) lastEl.textContent = `[+${elapsedSec}s] S${stepNum}/${appState.currentState} (${entry.language}): ${eventType}`;
}

function generateCSVString() {
    const headers = ["Event_Index", "Timestamp_ISO", "Elapsed_Sec", "Step", "UI_State", "Question_ID", "Text_Density_Mode", "Language", "Event_Type", "Details"];
    const rows = appState.telemetry.map(e => [
        e.index,
        `"${e.timestampISO}"`,
        e.elapsedSeconds,
        e.step,
        `"${e.state}"`,
        `"${e.questionId}"`,
        `"${e.textMode}"`,
        `"${e.language}"`,
        `"${e.eventType}"`,
        `"${e.details}"`
    ].join(","));
    return [headers.join(","), ...rows].join("\n");
}

function exportTelemetryCSV() {
    logEvent("EXPORT_CSV", `Exported ${appState.telemetry.length} events`);
    const csvContent = generateCSVString();
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `bulau_xr_wireframe_telemetry_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function openTelemetryModal() {
    logEvent("OPEN_TELEMETRY_MODAL", "Researcher viewed telemetry log");
    const textarea = document.getElementById("telemetryCsvTextarea");
    textarea.value = generateCSVString();
    document.getElementById("telemetryModal").classList.remove("hidden");
}

function closeTelemetryModal() {
    document.getElementById("telemetryModal").classList.add("hidden");
}

function copyTelemetryToClipboard() {
    const textarea = document.getElementById("telemetryCsvTextarea");
    textarea.select();
    document.execCommand("copy");
    const msg = document.getElementById("copyFeedbackMsg");
    msg.textContent = ui().copySuccess;
    setTimeout(() => { msg.textContent = ui().copyReady; }, 2500);
}

/* =========================================================================
    5. RESEARCHER UTILITY BAR CONTROLS
    ========================================================================= */
function populateResearcherDropdown() {
    const select = document.getElementById("stepJumpSelect");
    const prefix = ui().stepPrefix;
    select.innerHTML = STEPS_DATA.map((s, idx) =>
        `<option value="${idx}">${prefix} ${s.stepNumber}: ${loc(s.shortTitle)}</option>`
    ).join("");
}

function researcherJumpToStep(stepIdxStr) {
    stopVideoLoop();
    const idx = parseInt(stepIdxStr, 10);
    appState.currentStepIndex = idx;
    appState.currentState = "A";
    appState.temporaryFullStepIndex = null;
    appState.currentQuestionIndex = getFirstUnverifiedQuestionIndex(idx);
    logEvent("RESEARCHER_JUMP_STEP", `Jumped to Step ${idx + 1}`);
    renderCurrentState();
}

function toggleFrameMode() {
    const vp = document.getElementById("ipadViewport");
    const btn = document.getElementById("btnToggleFrame");
    const container = document.getElementById("ipadScreenContainer");

    if (appState.frameMode === "BEZEL") {
        appState.frameMode = "FILL";
        vp.classList.remove("viewport-bezel-mode");
        vp.classList.add("viewport-fill-mode");
        container.classList.remove("lg:p-2");
        btn.textContent = ui().frameFill;
    } else {
        appState.frameMode = "BEZEL";
        vp.classList.remove("viewport-fill-mode");
        vp.classList.add("viewport-bezel-mode");
        container.classList.add("lg:p-2");
        btn.textContent = ui().frameBezel;
    }
    logEvent("TOGGLE_FRAME_MODE", `Frame mode set to ${appState.frameMode}`);
}

function toggleResearcherBar(show) {
    const bar = document.getElementById("researcherBar");
    const restoreBtn = document.getElementById("btnRestoreResearcherBar");
    const vp = document.getElementById("ipadViewport");
    if (show) {
        bar.classList.remove("hidden");
        restoreBtn.classList.add("hidden");
        vp.classList.remove("devtools-hidden-bar");
    } else {
        bar.classList.add("hidden");
        restoreBtn.classList.remove("hidden");
        vp.classList.add("devtools-hidden-bar");
    }
}

function detectIpadLikeDevice() {
    const ua = navigator.userAgent || "";
    const uaDataPlatform = navigator.userAgentData?.platform || "";
    const platform = navigator.platform || "";
    const touchPoints = navigator.maxTouchPoints || 0;
    const coarseTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const inTabletWidthBand = Math.min(window.innerWidth, window.innerHeight) >= 744 && Math.max(window.innerWidth, window.innerHeight) <= 1366;

    const isiPadUA = /iPad/i.test(ua);
    const isiPadOSDesktopUA = (/Macintosh/i.test(ua) || /Mac/i.test(platform) || /macOS/i.test(uaDataPlatform)) && touchPoints > 1;

    return (isiPadUA || isiPadOSDesktopUA) && coarseTouch && inTabletWidthBand;
}

function applyIpadDefaults() {
    document.body.classList.add("ipad-mode");

    const vp = document.getElementById("ipadViewport");
    const btn = document.getElementById("btnToggleFrame");
    const container = document.getElementById("ipadScreenContainer");
    appState.frameMode = "FILL";
    vp.classList.remove("viewport-bezel-mode");
    vp.classList.add("viewport-fill-mode");
    container.classList.remove("lg:p-2");
    btn.textContent = ui().frameFill;

    toggleResearcherBar(false);
    logEvent("AUTO_IPAD_MODE", "Applied iPad defaults: full viewport and hidden researcher bar");
}

function resetEntireSession() {
    stopVideoLoop();
    appState.currentStepIndex = 0;
    appState.currentState = "A";
    appState.currentQuestionIndex = 0;
    appState.lastErrorRef = null;
    appState.temporaryFullStepIndex = null;
    initVerificationState();
    logEvent("SESSION_RESET", "Reset all steps to PENDING and returned to Step 1");
    renderCurrentState();
}

function toggleTextDensity() {
    appState.textMode = appState.textMode === "FULL" ? "COMPACT" : "FULL";
    if (appState.textMode === "FULL") {
        appState.temporaryFullStepIndex = null;
    }
    document.getElementById("labelTextMode").textContent = appState.textMode === "FULL" ? ui().textModeFull : ui().textModeCompact;
    logEvent("TOGGLE_TEXT_DENSITY", `Switched instruction density to ${appState.textMode}`);
    renderCurrentState();
}

function isFullTextVisibleForCurrentStep() {
    return appState.textMode === "FULL" || appState.temporaryFullStepIndex === appState.currentStepIndex;
}

function expandCompactToFullForCurrentStep() {
    if (appState.textMode === "FULL") return;
    appState.temporaryFullStepIndex = appState.currentStepIndex;
    logEvent("TEMP_EXPAND_FULL_TEXT", `Temporarily expanded Step ${appState.currentStepIndex + 1} from compact to full text`);
    renderCurrentState();
}

function collapseFullToCompactForCurrentStep() {
    if (appState.textMode === "FULL") {
        appState.textMode = "COMPACT";
        document.getElementById("labelTextMode").textContent = ui().textModeCompact;
    }
    appState.temporaryFullStepIndex = null;
    logEvent("TEMP_COLLAPSE_TO_COMPACT", `Collapsed Step ${appState.currentStepIndex + 1} full text to compact list`);
    renderCurrentState();
}

/* =========================================================================
    6. STATE MACHINE NAVIGATION HANDLERS
    ========================================================================= */
function goToStateA() {
    stopVideoLoop();
    appState.currentState = "A";
    logEvent("NAV_STATE_A", `Viewing Action Prompt (Step ${appState.currentStepIndex + 1})`);
    renderCurrentState();
}

function goToStateB() {
    appState.currentState = "B";
    appState.video.currentTime = 0;
    appState.video.isPlaying = true;
    logEvent("NAV_STATE_B_VIDEO", `Opened Demo Video for Step ${appState.currentStepIndex + 1}`);
    renderCurrentState();
    startVideoLoop();
}

function goToStateC(questionIdx = null) {
    stopVideoLoop();
    appState.currentState = "C";
    if (questionIdx !== null) {
        appState.currentQuestionIndex = questionIdx;
    } else {
        appState.currentQuestionIndex = getFirstUnverifiedQuestionIndex(appState.currentStepIndex);
    }
    const qObj = STEPS_DATA[appState.currentStepIndex].questions[appState.currentQuestionIndex];
    logEvent("NAV_STATE_C_QUIZ", `Opened Self-Check ${qObj.id}`);
    renderCurrentState();
}

function handleQuizOptionSelect(displayedPosition) {
    const step = STEPS_DATA[appState.currentStepIndex];
    const qObj = step.questions[appState.currentQuestionIndex];
    const shuffledIndices = appState.shuffledOptionIndices[qObj.id];
    const origOptionIndex = shuffledIndices[displayedPosition];
    const chosenOpt = qObj.options[origOptionIndex];

    if (chosenOpt.isOptimal) {
        appState.questionStatus[qObj.id] = "VERIFIED";
        logEvent("QUIZ_PASS_OPTIMAL", `${qObj.id} Verified Optimal: ${chosenOpt.text.en.substring(0, 48)}...`);
        renderCurrentState();
    } else {
        appState.questionStatus[qObj.id] = "FAILED";
        appState.lastErrorRef = {
            stepIndex: appState.currentStepIndex,
            questionIndex: appState.currentQuestionIndex,
            optionIndex: origOptionIndex
        };
        appState.currentState = "D";
        logEvent("QUIZ_FAIL_REMEDIATION", `${qObj.id} Deviation [${chosenOpt.category.en}]: ${chosenOpt.text.en.substring(0, 48)}...`);
        renderCurrentState();
    }
}

function retryFailedQuestion() {
    const step = STEPS_DATA[appState.currentStepIndex];
    const qObj = step.questions[appState.currentQuestionIndex];
    shuffleOptionsForQuestion(qObj);
    appState.currentState = "C";
    logEvent("REMEDIATION_RETRY_QUIZ", `Fixed on trainer & retrying ${qObj.id}`);
    renderCurrentState();
}

function executeRollbackToStep(targetStepNumber) {
    stopVideoLoop();
    const targetIdx = targetStepNumber - 1;
    for (let i = targetIdx; i <= appState.currentStepIndex; i++) {
        STEPS_DATA[i].questions.forEach(q => {
            appState.questionStatus[q.id] = "PENDING";
            shuffleOptionsForQuestion(q);
        });
    }
    appState.currentStepIndex = targetIdx;
    appState.currentQuestionIndex = 0;
    appState.currentState = "A";
    appState.lastErrorRef = null;
    appState.temporaryFullStepIndex = null;
    logEvent("SIMULATOR_TRACT_ROLLBACK", `Rolled back to Step ${targetStepNumber} to re-establish pleural tract`);
    renderCurrentState();
}

function advanceToNextStep() {
    stopVideoLoop();
    if (!isStepFullyVerified(appState.currentStepIndex)) {
        const unverifiedIdx = getFirstUnverifiedQuestionIndex(appState.currentStepIndex);
        goToStateC(unverifiedIdx);
        return;
    }

    if (appState.currentStepIndex < STEPS_DATA.length - 1) {
        appState.currentStepIndex++;
        appState.currentQuestionIndex = 0;
        appState.currentState = "A";
        if (appState.textMode === "COMPACT") {
            appState.temporaryFullStepIndex = null;
        }
        logEvent("ADVANCE_NEXT_STEP", `Advanced to Step ${appState.currentStepIndex + 1}`);
        renderCurrentState();
    } else {
        appState.currentState = "DONE";
        logEvent("PROCEDURE_COMPLETE", "All 10 steps verified optimal");
        renderCurrentState();
    }
}

/* =========================================================================
    7. HEADER & PROGRESS BAR RENDERER
    ========================================================================= */
function renderHeaderAndProgress() {
    const s = ui();
    const step = STEPS_DATA[appState.currentStepIndex];
    document.getElementById("stepJumpSelect").value = String(appState.currentStepIndex);

    if (appState.currentState === "DONE") {
        document.getElementById("headerStepBadge").textContent = s.completedBadge;
        document.getElementById("headerStepTitle").textContent = s.completedTitle;
        document.getElementById("headerStatePill").textContent = s.sessionSummaryPill;
    } else {
        document.getElementById("headerStepBadge").textContent = s.stepOfBadge(step.stepNumber);
        document.getElementById("headerStepTitle").textContent = loc(step.shortTitle);

        const qId = step.questions[appState.currentQuestionIndex].id;
        const stateLabels = {
            "A": s.statePills.A,
            "B": s.statePills.B,
            "C": s.statePills.C(qId),
            "D": s.statePills.D(qId)
        };
        document.getElementById("headerStatePill").textContent = stateLabels[appState.currentState] || "";
    }

    const barContainer = document.getElementById("stepProgressBar");
    barContainer.innerHTML = STEPS_DATA.map((st, idx) => {
        const verified = isStepFullyVerified(idx);
        const hasFail = st.questions.some(q => appState.questionStatus[q.id] === "FAILED");
        const isCurrent = idx === appState.currentStepIndex && appState.currentState !== "DONE";

        let bgClass = "bg-white text-[#111]";
        let statusSymbol = "";
        if (verified) {
            bgClass = "bg-[#111111] text-[#f6f6f2]";
            statusSymbol = "OK";
        } else if (hasFail) {
            bgClass = "bg-hatched text-[#111] font-extrabold";
            statusSymbol = "!";
        }

        const ringClass = isCurrent ? "ring-2 ring-offset-1 ring-[#111] font-extrabold" : "opacity-80";

        return `
        <button onclick="researcherJumpToStep(${idx})" 
                class="h-6 border-2 border-[#111] font-mono-wire text-[11px] flex items-center justify-center gap-0.5 transition ${bgClass} ${ringClass}"
                title="${s.stepPrefix} ${st.stepNumber}: ${loc(st.shortTitle)}">
        <span>${st.stepNumber}</span><span>${statusSymbol}</span>
        </button>
    `;
    }).join("");
}

/* =========================================================================
    8. MAIN STAGE & BOTTOM BAR RENDERER (4 CORE STATES + SUMMARY)
    ========================================================================= */
function renderCurrentState() {
    renderHeaderAndProgress();
    const stage = document.getElementById("mainStage");
    const footer = document.getElementById("bottomActionBar");
    const step = STEPS_DATA[appState.currentStepIndex];

    if (appState.currentState === "A") {
        renderStateA(stage, footer, step);
    } else if (appState.currentState === "B") {
        renderStateB(stage, footer, step);
    } else if (appState.currentState === "C") {
        renderStateC(stage, footer, step);
    } else if (appState.currentState === "D") {
        renderStateD(stage, footer, step);
    } else if (appState.currentState === "DONE") {
        renderStateDone(stage, footer);
    }
}

/* -------------------------------------------------------------------------
    STATE A: ACTION PROMPT VIEW (Supports FULL vs COMPACT Glanceable Mode)
    ------------------------------------------------------------------------- */
function renderStateA(stage, footer, step) {
    const s = ui();
    const allVerified = isStepFullyVerified(appState.currentStepIndex);

    const subChecksHtml = step.questions.map((q) => {
        const st = appState.questionStatus[q.id];
        let badgeStyle = "bg-white text-[#111]";
        let icon = s.statusPending;
        if (st === "VERIFIED") {
            badgeStyle = "bg-[#111] text-[#f6f6f2]";
            icon = s.statusVerified;
        } else if (st === "FAILED") {
            badgeStyle = "bg-hatched text-[#111] font-extrabold";
            icon = s.statusNeedsFix;
        }
        return `
        <div class="px-3 py-1.5 border-2 border-[#111] font-mono-wire text-xs font-bold flex items-center gap-2 ${badgeStyle}">
        <span>${loc(q.label)}</span>
        <span>${icon}</span>
        </div>
    `;
    }).join("");

    let instructionContentHtml = "";
    if (isFullTextVisibleForCurrentStep()) {
        const showCollapseControl = appState.temporaryFullStepIndex === appState.currentStepIndex || appState.textMode === "FULL";
        instructionContentHtml = `
        <div class="wire-box p-5 md:p-6 flex flex-col gap-4">
        <div class="flex items-center justify-between border-b-2 border-[#111] pb-2">
            <span class="font-mono-wire text-xs font-extrabold uppercase tracking-wider bg-[#111] text-[#f6f6f2] px-2 py-0.5">
            ${s.fullPromptHeader}
            </span>
            <div class="flex items-center gap-2">
            <span class="font-mono-wire text-xs text-[#4a4a46]">${s.stepOfText(step.stepNumber)}</span>
            ${showCollapseControl ? `
                <button onclick="collapseFullToCompactForCurrentStep()" class="wire-btn-sm px-2.5 py-1 text-[11px] font-mono-wire font-bold" title="${s.compactListBtnTitle}">
                ${s.compactListBtn}
                </button>
            ` : ""}
            </div>
        </div>
        <p class="text-xl md:text-2xl font-bold leading-snug text-[#111]">
            ${loc(step.actionPrompt)}
        </p>
        </div>
    `;
    } else {
        instructionContentHtml = `
        <div onclick="expandCompactToFullForCurrentStep()" class="wire-box p-5 md:p-6 flex flex-col gap-3 text-left cursor-pointer" role="button" aria-label="${s.compactPromptAria}">
        <div class="flex items-center justify-between border-b-2 border-[#111] pb-2">
            <span class="font-mono-wire text-xs font-extrabold uppercase tracking-wider bg-hatched px-2 py-0.5 border border-[#111]">
            ${s.compactPromptHeader}
            </span>
            <span class="font-mono-wire text-xs text-[#4a4a46]">${s.handsBusyTag}</span>
        </div>
        <ul class="flex flex-col gap-2.5 text-xl md:text-2xl font-extrabold text-[#111]">
            ${loc(step.compactBullets).map(b => `<li class="bg-[#eaeae4] border-l-4 border-[#111] px-3 py-2">${b}</li>`).join("")}
        </ul>
        </div>
    `;
    }

    stage.innerHTML = `
    <div class="flex flex-col gap-4 my-auto">
        <!-- Critical Perception / Safety Cue Callout Box -->
        <div class="wire-dashed p-4 md:p-5 flex flex-col gap-1.5">
        <div class="flex items-center gap-2">
            <span class="font-mono-wire text-xs font-extrabold uppercase px-2 py-0.5 border border-[#111] bg-white">
            ${s.criticalCueHeader}
            </span>
        </div>
        <p class="text-base md:text-lg font-bold text-[#111] leading-snug pt-1">
            ${loc(step.criticalCue)}
        </p>
        </div>

        ${instructionContentHtml}

        <!-- Verification Gate Status Strip -->
        <div class="wire-box-flat p-3 bg-[#eaeae4] flex flex-wrap items-center justify-between gap-2">
        <span class="font-mono-wire text-xs font-bold uppercase">
            ${s.verificationGateHeader(step.stepNumber)}
        </span>
        <div class="flex flex-wrap items-center gap-2">
            ${subChecksHtml}
        </div>
        </div>
    </div>
    `;

    footer.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        <button onclick="goToStateB()" class="wire-btn px-5 py-3 text-lg md:text-xl gap-3">
        <span class="font-mono-wire text-[11px] bg-[#111] text-[#f6f6f2] w-12 h-10 flex items-center justify-center shrink-0">${s.badgePlay}</span>
        <div class="flex flex-col">
            <span class="font-extrabold">${s.watchDemoBtn}</span>
            <span class="font-mono-wire text-xs font-normal opacity-80">${s.watchDemoSub}</span>
        </div>
        </button>

        ${allVerified ? `
        <button onclick="advanceToNextStep()" class="wire-btn wire-btn-primary px-5 py-3 text-lg md:text-xl gap-3">
            <span class="font-mono-wire text-[11px] bg-[#f6f6f2] text-[#111] w-14 h-10 flex items-center justify-center shrink-0">${s.badgeNext}</span>
            <div class="flex flex-col">
            <span class="font-extrabold">${appState.currentStepIndex < 9 ? s.proceedToStep(step.stepNumber + 1) : s.completeProcedureBtn}</span>
            <span class="font-mono-wire text-xs font-normal opacity-85">${s.allChecksVerifiedSub(step.stepNumber)}</span>
            </div>
        </button>
        ` : `
        <button onclick="goToStateC()" class="wire-btn wire-btn-primary px-5 py-3 text-lg md:text-xl gap-3">
            <span class="font-mono-wire text-[11px] bg-[#f6f6f2] text-[#111] w-14 h-10 flex items-center justify-center shrink-0">${s.badgeCheck}</span>
            <div class="flex flex-col">
            <span class="font-extrabold">${s.taskPerformedBtn}</span>
            <span class="font-mono-wire text-xs font-normal opacity-85">${s.answerChecksSub(step.questions.length)}</span>
            </div>
        </button>
        `}
    </div>
    `;
}

/* -------------------------------------------------------------------------
    STATE B: INSTRUCTIONAL DEMO VIDEO PLAYER VIEW (Split-Attention Protected)
    ------------------------------------------------------------------------- */
function renderStateB(stage, footer, step) {
    const s = ui();
    const curSec = Math.floor(appState.video.currentTime).toString().padStart(2, "0");

    stage.innerHTML = `
    <div class="flex flex-col gap-3 h-full justify-between">
        <!-- 1-Line Split-Attention Header (Full Prompt Hidden During Video) -->
        <div class="wire-box-flat bg-[#111] text-[#f6f6f2] px-4 py-2 flex items-center justify-between gap-2">
        <span class="font-mono-wire text-xs md:text-sm font-bold uppercase tracking-wide truncate">
            ${s.demoVideoBanner(step.stepNumber, loc(step.shortTitle))}
        </span>
        <span class="font-mono-wire text-[11px] bg-[#f6f6f2] text-[#111] px-2 py-0.5 font-bold shrink-0">
            ${s.splitAttentionTag}
        </span>
        </div>

        <!-- Simulated Interactive Wireframe Video Viewport (HTML5 Canvas) -->
        <div class="wire-box flex-1 relative bg-white flex flex-col justify-between overflow-hidden min-h-[260px]">
        <canvas id="demoVideoCanvas" class="w-full h-full block"></canvas>

        <!-- Overlaid Demo Focus Caption Banner at Bottom of Video Canvas -->
        <div class="bg-[#f6f6f2]/95 border-t-2 border-[#111] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-10">
            <div id="demoFocusText" class="font-bold text-[#111] whitespace-nowrap overflow-hidden text-ellipsis" style="font-size: 11px; line-height: 1.2;">
            <span class="font-mono-wire uppercase bg-hatched px-1.5 py-0.5 border border-[#111] mr-1.5">${s.demoFocusTag}</span>
            ${loc(step.demoFocus)}
            </div>
            <div id="videoTimecodeBadge" class="font-mono-wire text-sm font-extrabold bg-[#111] text-[#f6f6f2] px-2.5 py-1 shrink-0 self-end sm:self-center">
            00:${curSec} / 00:15
            </div>
        </div>
        </div>

        <!-- Interactive Timeline Scrubber Bar -->
        <div class="wire-box-flat bg-[#eaeae4] px-4 py-2.5 flex items-center gap-3">
        <span class="font-mono-wire text-xs font-bold uppercase shrink-0">${s.scrubLabel}</span>
        <input id="videoScrubberInput" type="range" min="0" max="15" step="0.1" value="${appState.video.currentTime}" 
                oninput="scrubVideoTo(this.value)" class="wire-scrubber" />
        </div>
    </div>
    `;

    footer.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
        <button onclick="toggleVideoPlayPause()" class="wire-btn px-4 py-2 text-base md:text-lg gap-2 justify-center">
        <span id="btnPlayPauseIcon" class="font-mono-wire text-xs font-extrabold">${appState.video.isPlaying ? s.badgePause : s.badgePlay}</span>
        <span id="btnPlayPauseLabel">${appState.video.isPlaying ? s.labelPause : s.labelPlay}</span>
        </button>

        <button onclick="skipVideoBackward5s()" class="wire-btn px-4 py-2 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs font-extrabold">${s.badgeBack}</span>
        <span>-5s</span>
        </button>

        <button onclick="rewatchVideoFromStart()" class="wire-btn px-4 py-2 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs font-extrabold">${s.badgeRestart}</span>
        <span>${s.labelRewatch}</span>
        </button>

        <button onclick="goToStateA()" class="wire-btn wire-btn-primary px-4 py-2 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs font-extrabold">${s.badgeExit}</span>
        <span>${s.labelBackToTask}</span>
        </button>
    </div>
    `;

    setTimeout(() => {
        resizeAndDrawVideoCanvas();
        fitDemoFocusTextToSingleLine();
    }, 20);
}

/* -------------------------------------------------------------------------
    STATE C: SEQUENTIAL MULTI-QUESTION VERIFICATION QUIZ VIEW
    ------------------------------------------------------------------------- */
function renderStateC(stage, footer, step) {
    const s = ui();
    const qIdx = appState.currentQuestionIndex;
    const qObj = step.questions[qIdx];
    const qStatus = appState.questionStatus[qObj.id];
    const shuffledIndices = appState.shuffledOptionIndices[qObj.id];
    const stepFullyVerified = isStepFullyVerified(appState.currentStepIndex);

    const questionTabsHtml = step.questions.map((q, idx) => {
        const st = appState.questionStatus[q.id];
        const isActive = idx === qIdx;
        let stateTag = s.tabPending;
        if (st === "VERIFIED") stateTag = s.tabVerified;
        if (st === "FAILED") stateTag = s.tabFailed;

        return `
        <button onclick="goToStateC(${idx})" 
                class="px-3 py-1.5 border-2 border-[#111] font-mono-wire text-xs font-bold transition ${isActive ? 'bg-[#111] text-[#f6f6f2]' : 'bg-white text-[#111] opacity-80'}">
        ${loc(q.label)} ${stateTag}
        </button>
    `;
    }).join("");

    const optionLetters = ["A", "B", "C", "D"];
    const optionsCardsHtml = shuffledIndices.map((origIdx, dispIdx) => {
        const opt = qObj.options[origIdx];
        const isVerifiedOptimalCard = qStatus === "VERIFIED" && opt.isOptimal;
        const cardStyle = isVerifiedOptimalCard
            ? "bg-[#111111] text-[#f6f6f2] ring-2 ring-offset-2 ring-[#111]"
            : "bg-[#f6f6f2] text-[#111111]";

        return `
        <button onclick="handleQuizOptionSelect(${dispIdx})" 
                class="wire-btn w-full p-3.5 md:p-4 gap-3.5 justify-start ${cardStyle}">
        <span class="font-mono-wire text-lg font-extrabold border-2 border-current w-9 h-9 flex items-center justify-center shrink-0">
            ${isVerifiedOptimalCard ? "OK" : optionLetters[dispIdx]}
        </span>
        <span class="text-base md:text-lg font-bold leading-snug text-left flex-1">
            ${loc(opt.text)}
        </span>
        </button>
    `;
    }).join("");

    stage.innerHTML = `
    <div class="flex flex-col gap-3.5 my-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111] pb-2">
        <div class="flex items-center gap-2">
            <span class="font-mono-wire text-xs font-extrabold uppercase bg-hatched px-2.5 py-1 border-2 border-[#111]">
            ${s.selfCheckCounter(qIdx + 1, step.questions.length)}
            </span>
            <span class="font-mono-wire text-xs text-[#4a4a46] hidden sm:inline">
            ${s.inspectTrainerHint}
            </span>
        </div>
        <div class="flex items-center gap-2">
            ${questionTabsHtml}
        </div>
        </div>

        <div class="wire-box p-4 bg-white">
        <h2 class="text-xl md:text-2xl font-extrabold text-[#111] leading-snug">
            ${loc(qObj.questionText)}
        </h2>
        </div>

        ${qStatus === "VERIFIED" ? `
        <div class="wire-box-flat bg-[#111] text-[#f6f6f2] px-4 py-2.5 flex items-center justify-between">
            <span class="font-mono-wire text-sm font-extrabold uppercase">
            ${s.verifiedBanner(qObj.id)}
            </span>
            <span class="font-mono-wire text-xs opacity-80">${s.gateUnlocked}</span>
        </div>
        ` : ""}

        <div class="flex flex-col gap-2.5">
        ${optionsCardsHtml}
        </div>
    </div>
    `;

    let rightCtaHtml = "";
    if (stepFullyVerified) {
        const nextLabel = appState.currentStepIndex < 9
            ? s.proceedToStepFull(step.stepNumber + 1, loc(STEPS_DATA[appState.currentStepIndex + 1].shortTitle))
            : s.completeAndSummary;
        rightCtaHtml = `
        <button onclick="advanceToNextStep()" class="wire-btn wire-btn-primary px-5 py-3 text-base md:text-lg gap-3 justify-center">
        <span class="font-mono-wire text-xl font-extrabold">→</span>
        <span class="font-extrabold truncate">${nextLabel}</span>
        </button>
    `;
    } else if (qStatus === "VERIFIED" && step.questions.length > 1) {
        const nextUnverifiedIdx = getFirstUnverifiedQuestionIndex(appState.currentStepIndex);
        rightCtaHtml = `
        <button onclick="goToStateC(${nextUnverifiedIdx})" class="wire-btn wire-btn-primary px-5 py-3 text-base md:text-lg gap-3 justify-center">
        <span class="font-mono-wire text-xl font-extrabold">→</span>
        <span class="font-extrabold">${s.continueToQuestion(loc(step.questions[nextUnverifiedIdx].label))}</span>
        </button>
    `;
    } else {
        rightCtaHtml = `
        <div class="wire-box-flat bg-[#dddcd4] px-4 py-3 flex items-center justify-center font-mono-wire text-xs md:text-sm font-bold text-[#4a4a46] min-h-[68px] text-center">
        ${s.lockedQuizPrompt}
        </div>
    `;
    }

    footer.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
        <button onclick="goToStateA()" class="wire-btn px-4 py-3 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs">${s.badgeBack}</span>
        <span>${s.backToStepInstructions(step.stepNumber)}</span>
        </button>
        ${rightCtaHtml}
    </div>
    `;
}

/* -------------------------------------------------------------------------
    STATE D: REMEDIATION & SIMULATOR RECOVERY LOOP VIEW
    ------------------------------------------------------------------------- */
function renderStateD(stage, footer, step) {
    const s = ui();
    const ref = appState.lastErrorRef;
    if (!ref) {
        goToStateC();
        return;
    }

    const errStep = STEPS_DATA[ref.stepIndex];
    const errQ = errStep.questions[ref.questionIndex];
    const errOpt = errQ.options[ref.optionIndex];
    const gateBadgeText = loc(errOpt.gateBadge || errQ.gateBadge);
    const riskText = loc(errOpt.riskText || errQ.riskText || "");
    const fixText = loc(errOpt.fixText || errQ.fixText || "");
    const rollbackTarget = errOpt.rollbackTarget !== undefined ? errOpt.rollbackTarget : errStep.rollbackTarget;

    const qIdx = appState.currentQuestionIndex;
    const hasSecondQuestion = step.questions.length > 1;
    const otherQuestionIdx = qIdx === 0 ? 1 : 0;
    const otherQuestionId = hasSecondQuestion ? step.questions[otherQuestionIdx].id : null;
    const otherQuestionPending = otherQuestionId && appState.questionStatus[otherQuestionId] !== "VERIFIED";

    stage.innerHTML = `
    <div class="flex flex-col gap-3.5 my-auto">
        <div class="wire-box bg-[#111111] text-[#f6f6f2] p-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2.5">
            <span class="font-mono-wire text-xs font-extrabold bg-[#f6f6f2] text-[#111] px-2.5 py-1">${s.badgeAlert}</span>
            <div>
            <h2 class="text-lg md:text-xl font-extrabold uppercase tracking-tight">
                ${s.deviationDetected(loc(errQ.label))}
            </h2>
            <p class="font-mono-wire text-xs text-[#ccc]">
                ${s.deviationCategoryPrefix} ${loc(errOpt.category)}
            </p>
            </div>
        </div>
        <span class="font-mono-wire text-xs font-extrabold uppercase px-2.5 py-1 bg-[#f6f6f2] text-[#111] border border-white">
            ${gateBadgeText}
        </span>
        </div>

        <div class="wire-box-flat bg-white p-3.5 border-l-8 border-[#111]">
        <div class="font-mono-wire text-xs font-extrabold uppercase text-[#4a4a46] mb-1">
            ${s.reportedStateHeader}
        </div>
        <p class="text-base font-bold text-[#111]">
            "${loc(errOpt.text)}"
        </p>
        </div>

        <div class="wire-dashed p-4 flex flex-col gap-1">
        <div class="font-mono-wire text-xs font-extrabold uppercase">
            ${s.clinicalRiskHeader}
        </div>
        <p class="text-base md:text-lg font-bold text-[#111] leading-snug">
            ${riskText}
        </p>
        </div>

        <div class="wire-box p-4 bg-[#f6f6f2] flex flex-col gap-1.5">
        <div class="flex items-center justify-between">
            <span class="font-mono-wire text-xs font-extrabold uppercase bg-[#111] text-[#f6f6f2] px-2 py-0.5">
            ${s.physicalFixHeader}
            </span>
            <span class="font-mono-wire text-xs font-bold">${s.stepGateLocked(step.stepNumber)}</span>
        </div>
        <p class="text-lg md:text-xl font-extrabold text-[#111] leading-snug pt-1">
            ${fixText}
        </p>
        </div>
    </div>
    `;

    const buttons = [];

    buttons.push(`
    <button onclick="goToStateA()" class="wire-btn px-3.5 py-2 text-sm md:text-base gap-2 justify-center">
        <span class="font-mono-wire text-xs">${s.badgeReview}</span>
        <span>${s.reviewInstructionsBtn}</span>
    </button>
    `);

    buttons.push(`
    <button onclick="goToStateB()" class="wire-btn px-3.5 py-2 text-sm md:text-base gap-2 justify-center">
        <span class="font-mono-wire text-xs">${s.badgePlay}</span>
        <span>${s.watchDemoShortBtn}</span>
    </button>
    `);

    if (rollbackTarget) {
        buttons.push(`
        <button onclick="executeRollbackToStep(${rollbackTarget})" class="wire-btn bg-hatched px-3.5 py-2 text-sm md:text-base gap-2 justify-center">
        <span class="font-mono-wire text-xs font-extrabold">${s.badgeRollback}</span>
        <span>${s.rollbackToStepBtn(rollbackTarget)}</span>
        </button>
    `);
    } else if (otherQuestionPending) {
        buttons.push(`
        <button onclick="goToStateC(${otherQuestionIdx})" class="wire-btn bg-hatched px-3.5 py-2 text-sm md:text-base gap-2 justify-center">
        <span class="font-mono-wire text-xs font-extrabold">${s.badgeNext}</span>
        <span>${s.checkOtherQuestionBtn(step.questions[otherQuestionIdx].id)}</span>
        </button>
    `);
    }

    buttons.push(`
    <button onclick="retryFailedQuestion()" class="wire-btn wire-btn-primary px-4 py-2 text-sm md:text-base gap-2 justify-center">
        <span class="font-mono-wire text-xs font-extrabold">${s.badgeRetry}</span>
        <span>${s.fixedOnTrainerBtn}</span>
    </button>
    `);

    const gridColsClass = buttons.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-3";
    footer.innerHTML = `
    <div class="grid ${gridColsClass} gap-3 w-full">
        ${buttons.join("")}
    </div>
    `;
}

/* -------------------------------------------------------------------------
    STATE DONE: PROCEDURE COMPLETE & TELEMETRY SUMMARY
    ------------------------------------------------------------------------- */
function renderStateDone(stage, footer) {
    const s = ui();
    const totalEvents = appState.telemetry.length;
    const videoViews = appState.telemetry.filter(e => e.eventType === "NAV_STATE_B_VIDEO").length;
    const quizFails = appState.telemetry.filter(e => e.eventType === "QUIZ_FAIL_REMEDIATION").length;
    const textToggles = appState.telemetry.filter(e => e.eventType === "TOGGLE_TEXT_DENSITY").length;
    const rollbacks = appState.telemetry.filter(e => e.eventType === "SIMULATOR_TRACT_ROLLBACK").length;

    stage.innerHTML = `
    <div class="flex flex-col gap-4 my-auto">
        <div class="wire-box p-6 bg-white flex flex-col gap-3">
        <div class="flex items-center justify-between border-b-2 border-[#111] pb-2 gap-2">
            <span class="font-mono-wire text-xs font-extrabold uppercase bg-[#111] text-[#f6f6f2] px-2.5 py-1">
            ${s.doneBanner}
            </span>
            <span class="font-mono-wire text-xs font-bold shrink-0">${s.doneSubTag}</span>
        </div>
        <h2 class="text-2xl font-extrabold text-[#111]">
            ${s.doneHeading}
        </h2>
        <p class="text-base text-[#333] font-medium">
            ${s.doneDescription}
        </p>

        <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
            <div class="wire-box-flat p-3 bg-[#f6f6f2]">
            <div class="font-mono-wire text-xs text-[#4a4a46]">${s.metricTotalEvents}</div>
            <div class="font-mono-wire text-2xl font-extrabold">${totalEvents}</div>
            </div>
            <div class="wire-box-flat p-3 bg-[#f6f6f2]">
            <div class="font-mono-wire text-xs text-[#4a4a46]">${s.metricDemoVideos}</div>
            <div class="font-mono-wire text-2xl font-extrabold">${videoViews}</div>
            </div>
            <div class="wire-box-flat p-3 bg-[#f6f6f2]">
            <div class="font-mono-wire text-xs text-[#4a4a46]">${s.metricDeviations}</div>
            <div class="font-mono-wire text-2xl font-extrabold">${quizFails}</div>
            </div>
            <div class="wire-box-flat p-3 bg-[#f6f6f2]">
            <div class="font-mono-wire text-xs text-[#4a4a46]">${s.metricTextToggles}</div>
            <div class="font-mono-wire text-2xl font-extrabold">${textToggles}</div>
            </div>
            <div class="wire-box-flat p-3 bg-[#f6f6f2]">
            <div class="font-mono-wire text-xs text-[#4a4a46]">${s.metricRollbacks}</div>
            <div class="font-mono-wire text-2xl font-extrabold">${rollbacks}</div>
            </div>
        </div>
        </div>
    </div>
    `;

    footer.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
        <button onclick="openTelemetryModal()" class="wire-btn px-5 py-3 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs">${s.badgeLog}</span>
        <span>${s.inspectCsvBtn}</span>
        </button>
        <button onclick="exportTelemetryCSV()" class="wire-btn wire-btn-primary px-5 py-3 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs">${s.badgeSave}</span>
        <span>${s.downloadCsvBtn}</span>
        </button>
        <button onclick="resetEntireSession()" class="wire-btn px-5 py-3 text-base md:text-lg gap-2 justify-center">
        <span class="font-mono-wire text-xs">${s.badgeReset}</span>
        <span>${s.newParticipantBtn}</span>
        </button>
    </div>
    `;
}

/* =========================================================================
    9. SIMULATED LO-FI WIREFRAME VIDEO PLAYER & SCHEMATIC CANVAS ANIMATOR
    ========================================================================= */
function startVideoLoop() {
    const shouldPlayOnStart = appState.video.isPlaying;
    stopVideoLoop();
    appState.video.isPlaying = shouldPlayOnStart;
    appState.video.lastTick = performance.now();
    function tick(now) {
        if (appState.currentState !== "B") return;
        const dt = (now - appState.video.lastTick) / 1000;
        appState.video.lastTick = now;

        if (appState.video.isPlaying) {
            appState.video.currentTime += dt;
            if (appState.video.currentTime >= appState.video.duration) {
                appState.video.currentTime = appState.video.duration;
                appState.video.isPlaying = false;
                updateVideoControlsUI();
            }
            updateVideoScrubberUI();
        }
        drawWireframeVideoSchematic();
        appState.video.rafId = requestAnimationFrame(tick);
    }
    appState.video.rafId = requestAnimationFrame(tick);
}

function stopVideoLoop() {
    if (appState.video.rafId) {
        cancelAnimationFrame(appState.video.rafId);
        appState.video.rafId = null;
    }
    appState.video.isPlaying = false;
}

function toggleVideoPlayPause() {
    if (appState.video.currentTime >= appState.video.duration) {
        appState.video.currentTime = 0;
    }
    appState.video.isPlaying = !appState.video.isPlaying;
    logEvent(appState.video.isPlaying ? "VIDEO_PLAY" : "VIDEO_PAUSE", `Timecode ${appState.video.currentTime.toFixed(1)}s`);
    updateVideoControlsUI();
}

function skipVideoBackward5s() {
    appState.video.currentTime = Math.max(0, appState.video.currentTime - 5);
    logEvent("VIDEO_SKIP_BACK_5S", `New timecode ${appState.video.currentTime.toFixed(1)}s`);
    updateVideoScrubberUI();
    drawWireframeVideoSchematic();
}

function rewatchVideoFromStart() {
    appState.video.currentTime = 0;
    appState.video.isPlaying = true;
    logEvent("VIDEO_REWATCH", "Restarted demo video from 00:00");
    updateVideoControlsUI();
    updateVideoScrubberUI();
}

function scrubVideoTo(val) {
    appState.video.currentTime = parseFloat(val);
    logEvent("VIDEO_SCRUB", `Scrubbed to ${appState.video.currentTime.toFixed(1)}s`);
    updateVideoScrubberUI();
    drawWireframeVideoSchematic();
}

function updateVideoControlsUI() {
    const s = ui();
    const iconEl = document.getElementById("btnPlayPauseIcon");
    const labelEl = document.getElementById("btnPlayPauseLabel");
    if (iconEl) iconEl.textContent = appState.video.isPlaying ? s.badgePause : s.badgePlay;
    if (labelEl) labelEl.textContent = appState.video.isPlaying ? s.labelPause : s.labelPlay;
}

function fitDemoFocusTextToSingleLine() {
    const el = document.getElementById("demoFocusText");
    if (!el) return;

    let sizePx = 11;
    el.style.fontSize = `${sizePx}px`;
    el.style.whiteSpace = "nowrap";

    while (sizePx > 8 && el.scrollWidth > el.clientWidth) {
        sizePx -= 0.5;
        el.style.fontSize = `${sizePx}px`;
    }
}

function updateVideoScrubberUI() {
    const scrubber = document.getElementById("videoScrubberInput");
    if (scrubber) scrubber.value = appState.video.currentTime;
    const badge = document.getElementById("videoTimecodeBadge");
    if (badge) {
        const cur = Math.floor(appState.video.currentTime).toString().padStart(2, "0");
        badge.textContent = `00:${cur} / 00:15`;
    }
}

function resizeAndDrawVideoCanvas() {
    const canvas = document.getElementById("demoVideoCanvas");
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = Math.max(200, rect.height - 46);
    drawWireframeVideoSchematic();
}

/* Renders a distinct localized lo-fi procedural schematic animation for each of the 10 steps */
function drawWireframeVideoSchematic() {
    const canvas = document.getElementById("demoVideoCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const c = ui().canvas;
    const w = canvas.width;
    const h = canvas.height;
    const t = appState.video.currentTime / appState.video.duration;
    const stepNum = appState.currentStepIndex + 1;

    ctx.clearRect(0, 0, w, h);

    // Background blueprint grid
    ctx.strokeStyle = "#e2e2dc";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 24) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Top-left wireframe camera HUD tag
    ctx.textAlign = "left";
    ctx.fillStyle = "#111111";
    ctx.font = "bold 12px monospace";
    ctx.fillText(c.hudTag(stepNum), 16, 24);

    const cx = w / 2;
    const cy = h / 2;

    ctx.save();
    ctx.strokeStyle = "#111111";
    ctx.fillStyle = "#111111";
    ctx.lineWidth = 2.5;
    ctx.font = "bold 11px monospace";

    function drawRibsAndPleura() {
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(cx - 180, cy + 28);
        ctx.lineTo(cx + 180, cy + 28);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.textAlign = "right";
        ctx.fillText(c.parietalPleura, cx + 180, cy + 44);

        // Rib 4 (Overlying rib with neurovascular bundle on inferior groove)
        ctx.fillStyle = "#dcdcd4";
        ctx.beginPath();
        ctx.ellipse(cx - 85, cy - 10, 32, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#111";
        ctx.textAlign = "center";
        ctx.fillText(c.rib4, cx - 85, cy - 6);
        ctx.beginPath();
        ctx.arc(cx - 85, cy + 12, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(c.nvBundle, cx - 85, cy + 24);

        // Rib 5 (Target upper edge)
        ctx.fillStyle = "#dcdcd4";
        ctx.beginPath();
        ctx.ellipse(cx + 65, cy - 10, 34, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#111";
        ctx.fillText(c.rib5Upper, cx + 65, cy - 38);
    }

    if (stepNum === 1) {
        const tubeY = cy - 10;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(cx - 140, tubeY - 12, 240, 24);
        ctx.strokeRect(cx - 140, tubeY - 12, 240, 24);
        ctx.fillStyle = "#111";
        ctx.fillRect(cx - 115, tubeY - 5, 12, 10);
        ctx.fillRect(cx - 80, tubeY - 5, 12, 10);

        const trocarOffset = Math.min(1, t * 2) * 140;
        ctx.save();
        ctx.globalAlpha = Math.max(0.15, 1 - t * 1.4);
        ctx.fillStyle = "#555";
        ctx.fillRect(cx - 120 + trocarOffset, tubeY - 4, 230, 8);
        ctx.textAlign = "center";
        ctx.fillText(c.s1Trocar, cx + 60, tubeY - 24);
        ctx.restore();

        const clampProgress = Math.max(0, Math.min(1, (t - 0.35) / 0.5));
        const clampY = tubeY + 65 - clampProgress * 55;
        ctx.strokeStyle = "#111";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 118, clampY);
        ctx.lineTo(cx - 118, clampY - 22);
        ctx.moveTo(cx - 110, clampY);
        ctx.lineTo(cx - 110, clampY - 22);
        ctx.stroke();

        ctx.fillStyle = "#111";
        ctx.textAlign = "right";
        ctx.fillText(c.s1Tip, cx - 148, tubeY + 4);
        ctx.textAlign = "center";
        ctx.fillText(c.s1Clamp, cx, tubeY + 76);
    } else if (stepNum === 2) {
        ctx.strokeRect(cx - 150, cy - 65, 300, 130);
        ctx.beginPath();
        ctx.moveTo(cx - 60, cy - 65);
        ctx.lineTo(cx - 110, cy + 65);
        ctx.moveTo(cx - 60, cy - 65);
        ctx.lineTo(cx + 70, cy + 65);
        ctx.stroke();
        ctx.textAlign = "left";
        ctx.fillText(c.s2Pec, cx - 142, cy - 45);
        ctx.textAlign = "right";
        ctx.fillText(c.s2Lat, cx + 142, cy - 45);
        ctx.textAlign = "center";
        ctx.fillText(c.s2Ics, cx, cy + 55);

        const incLen = Math.min(1, t * 1.3) * 90;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 50, cy + 10);
        ctx.lineTo(cx - 50 + incLen, cy - 8);
        ctx.stroke();
        ctx.fillText(c.s2Incision, cx, cy - 20);
    } else if (stepNum === 3) {
        drawRibsAndPleura();
        const glideT = Math.min(1, t * 1.25);
        const tipX = cx + 65 - glideT * 28;
        const tipY = cy - 12 - glideT * 14;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + 120, cy - 75);
        ctx.quadraticCurveTo(tipX + 20, tipY + 15, tipX, tipY);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillText(c.s3Caption, cx, cy - 60);
    } else if (stepNum === 4) {
        drawRibsAndPleura();
        const depthT = Math.min(1, t * 1.3);
        const tipY = cy - 18 + depthT * 56;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + 35, cy - 75);
        ctx.lineTo(cx + 25, tipY);
        ctx.stroke();

        ctx.fillStyle = "#111";
        ctx.fillRect(cx - 32, cy - 45, 114, 15);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText(c.s4Guard, cx + 25, cy - 34);
        ctx.fillStyle = "#111";
        if (depthT >= 0.85) {
            ctx.fillText(c.s4Lor, cx - 75, cy + 58);
        }
    } else if (stepNum === 5) {
        drawRibsAndPleura();
        const spread = Math.min(1, t * 1.3) * 26;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 65);
        ctx.lineTo(cx - spread, cy + 45);
        ctx.moveTo(cx, cy - 65);
        ctx.lineTo(cx + spread, cy + 45);
        ctx.stroke();
        ctx.textAlign = "center";
        ctx.fillText(c.s5Caption, cx, cy - 70);
    } else if (stepNum === 6) {
        drawRibsAndPleura();
        const swapT = Math.min(1, t * 1.2);
        const scisY = cy + 35 - swapT * 75;
        ctx.strokeRect(cx - 28, scisY - 30, 22, 40);
        ctx.textAlign = "right";
        ctx.fillText(c.s6ScisOut, cx - 36, cy - 48);
        const fingY = cy - 50 + swapT * 90;
        ctx.fillStyle = "#dcdcd4";
        ctx.fillRect(cx + 4, fingY - 45, 22, 65);
        ctx.strokeRect(cx + 4, fingY - 45, 22, 65);
        ctx.fillStyle = "#111";
        ctx.textAlign = "left";
        ctx.fillText(c.s6FingerIn, cx + 34, cy - 48);
    } else if (stepNum === 7) {
        drawRibsAndPleura();
        const angle = t * Math.PI * 2;
        ctx.fillStyle = "#dcdcd4";
        ctx.fillRect(cx - 10, cy - 45, 22, 85);
        ctx.strokeRect(cx - 10, cy - 45, 22, 85);
        ctx.beginPath();
        ctx.arc(cx, cy + 45, 36, 0, angle);
        ctx.stroke();
        ctx.fillStyle = "#111";
        ctx.textAlign = "center";
        ctx.fillText(c.s7Caption, cx, cy - 60);
    } else if (stepNum === 8) {
        drawRibsAndPleura();
        ctx.fillStyle = "#dcdcd4";
        ctx.fillRect(cx - 25, cy - 25, 20, 62);
        ctx.strokeRect(cx - 25, cy - 25, 20, 62);
        const advanceT = Math.min(1, t * 1.5);
        const drainX = cx + 80 - advanceT * 75;
        ctx.fillStyle = "#fff";
        ctx.fillRect(drainX, cy + 12, 95, 16);
        ctx.strokeRect(drainX, cy + 12, 95, 16);
        ctx.fillStyle = "#111";
        ctx.textAlign = "center";
        ctx.fillText(c.s8Caption, cx, cy - 60);
    } else if (stepNum === 9) {
        drawRibsAndPleura();
        const adv = Math.min(1, t * 1.3) * 95;
        ctx.fillStyle = "#fff";
        ctx.fillRect(cx - 20 - adv, cy + 32, 180, 16);
        ctx.strokeRect(cx - 20 - adv, cy + 32, 180, 16);
        ctx.fillStyle = "#111";
        ctx.fillRect(cx + 85 - adv, cy + 36, 10, 8);
        ctx.textAlign = "center";
        ctx.fillText(c.s9Caption, cx, cy - 60);
    } else if (stepNum === 10) {
        drawRibsAndPleura();
        ctx.fillStyle = "#fff";
        ctx.fillRect(cx - 90, cy - 20, 180, 18);
        ctx.strokeRect(cx - 90, cy - 20, 180, 18);
        ctx.fillStyle = "#bbb";
        const fogW = (Math.sin(t * 14) + 1) * 35 + 20;
        ctx.fillRect(cx - 40, cy - 16, fogW, 10);
        ctx.fillStyle = "#111";
        ctx.fillRect(cx + 65, cy - 32, 12, 42);
        ctx.textAlign = "center";
        ctx.fillText(c.s10Caption, cx, cy - 60);
    }

    ctx.restore();
}

/* Handle Window Resize for Video Canvas */
window.addEventListener("resize", () => {
    if (appState.currentState === "B") {
        resizeAndDrawVideoCanvas();
        fitDemoFocusTextToSingleLine();
    }
});

/* =========================================================================
    10. BOOTSTRAP PROTOTYPE ON WINDOW LOAD
    ========================================================================= */
window.onload = function () {
    initVerificationState();
    renderStaticChrome();

    appState.isIpadMode = detectIpadLikeDevice();
    if (appState.isIpadMode) {
        applyIpadDefaults();
    }

    logEvent("SESSION_START", "Loaded Bülau Chest Tube 10-Step Lo-Fi Spatial UI Prototype (Bilingual EN/DE)");
    renderCurrentState();
};