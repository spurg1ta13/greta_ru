import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "el";

const STORAGE_KEY = "greta-lang";

export const dictionaries = {
  en: {
    langLabel: "EN",
    langSwitchTo: "Ελληνικά",
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      gretaAi: "Greta AI",
      contact: "Contact",
    },
    hero: {
      badge: "Thessaloniki, Greece · Open to work",
      kicker: "Product thinking. Builder energy. QA precision.",
      visualCaption: "Human creativity. AI-powered execution.",
      pauseBackground: "Pause background",
      playBackground: "Play background",
      international: "International projects · Europe / USA / New Zealand",
      workflow: ["Define", "Build", "Test", "Launch"],
      titleA: "ISTQB QA Specialist ",
      titleB: "& AI Product Builder",
      tagline: "Building production-ready websites & AI tools in 48 hours.",
      ctaChat: "Chat with Greta AI",
      ctaProjects: "View Projects",
      stats: [
        { k: "8+ yrs", v: "IT & QA experience" },
        { k: "ISTQB", v: "Certified Tester (CTFL)" },
      ],
    },
    about: {
      eyebrow: "01 / About",
      heading: "Your idea. Built with purpose. Tested for real life.",
      lead: "I’m Greta — an ISTQB-certified QA specialist and AI product builder based in Thessaloniki, Greece. With 8+ years across IT project management, software testing and product delivery, I work on international projects with cross-functional teams and B2B clients across Europe, the USA and New Zealand — connecting business needs with the details that make a website or application reliable.",
      approach: "From clear requirements to a live product, I bring building and quality assurance together: React and TypeScript development, cross-device testing, accessibility, technical SEO and privacy-conscious user flows. My work spans SaaS, ERP, CRM and e-commerce — and live websites and tools I’ve built, tested and launched independently.",
      highlights: ["8+ years across product delivery & QA", "ISTQB Certified Tester", "Live products built & tested independently"],
      globalReach: "Worked with cross-functional teams & B2B clients across the USA, UK, Spain, Latvia, Lithuania, Norway & New Zealand.",
      credentials: {
        heading: "Certifications & Education",
        items: [
          "Cyber Hygiene at Work — National Cyber Security Center (2025)",
          "ISTQB Certified Tester (CTFL) — Oct 2023",
          "The Knowledge Academy — ISTQB Software Testing Foundation Level Course (Oct 2023)",
          "Udemy — Manual QA Software Testing (Mar 2022)",
          "Vilnius University — Bachelor's in Business Administration (2011-2016)",
        ],
      },
      steps: [
        {
          period: "2016 — 2018",
          role: "IT Project Manager",
          org: "SJ Digital · Capital Realty (Lithuania)",
          points: [
            "Ran agile delivery for .NET, PHP and Ruby teams — standups, sprint planning, timelines.",
            "Owned client relations with B2B stakeholders in the USA, UK, Spain, New Zealand, Latvia, Lithuania and Norway.",
            "Stayed hands-on with manual QA for every release before it reached the client.",
          ],
        },
        {
          period: "2021 — 2026",
          role: "QA Product Engineer · ISTQB Certified",
          org: "Sonaro UAB · Zebracloud AB (remote)",
          points: [
            "End-to-end manual, functional and regression suites across Windows, macOS and iOS via BrowserStack.",
            "Full defect lifecycle in Jira with high-detail reports that cut developer resolution time.",
            "Refined system logic with developers and product owners, removing requirement ambiguity before sprint planning.",
          ],
        },
        {
          period: "2024 — now",
          role: "AI Product Builder / Full-Stack Developer",
          org: "Independent · Lovable, Vercel, TypeScript",
          points: [
            "Prototypes and ships working apps with Lovable, React, TypeScript, Tailwind and Supabase — ideas become testable in hours, not weeks.",
            "Security and compliance built in: row-level security, role-based access, reCAPTCHA v3, GDPR consent flows, WCAG accessibility.",
            "Live products shipped solo, plus a secure client-document vault in production with TOTP MFA and activity logs.",
          ],
        },
      ],
    },

    projects: {
      eyebrow: "02 / Projects",
      heading: "Shipped, tested, live.",
      lead: "Products designed, built, QA-cycled across devices and deployed independently.",
      loadMore: "Load more",
      summaries: [
        "Multilingual (EL/EN/RU) service and lead platform with a dynamic pricing calculator, modal lead funnels and automated email delivery.",
        "Bilingual (NO/EN) veterinary clinic website in Norway with online appointment booking, a full services catalogue, a blog and local business SEO.",
        "Bilingual (EN/EL) residential development site near Thessaloniki: four home models with transparent pricing and plot sizes, construction specifications, an FAQ, a local SEO blog and a consent-checked enquiry form.",
        "Live secure client-document vault with TOTP multi-factor authentication, role-based access, row-level security, an in-app document viewer without downloads, soft delete with restore and a full activity log.",
        "Bilingual EN/EL studio platform with an embedded Gemini AI assistant, RLS-protected lead capture, role-based admin portal, reCAPTCHA v3 and llms.txt.",
        "Bilingual beauty studio site with 100/100 desktop Lighthouse scores, WebP mobile images and a keyboard-accessible gallery.",
      ],
    },
    skills: {
      eyebrow: "03 / Skills",
      heading: "The toolkit.",
      groups: ["Building with AI", "QA & Testing", "Product & Delivery", "Web Quality & Systems"],
      items: [
        ["Lovable", "Prompt Engineering", "React", "TypeScript", "Tailwind CSS", "Supabase (Postgres, Auth, RLS)", "Edge Functions", "Gemini API", "GitHub", "Vercel", "DNS & Env Config"],
        [
          "ISTQB Certified",
          "Test Strategy",
          "Test Case Design",
          "E2E & Functional",
          "Regression Testing",
          "Smoke Testing",
          "Exploratory Testing",
          "UAT",
          "Mobile & Cross-browser",
          "Cross-Platform Testing (iOS, macOS, Windows)",
          "Defect Lifecycle",
          "BrowserStack",
        ],
        ["Requirements Analysis", "Agile / Scrum", "Kanban", "Sprint Planning", "Stakeholder Management", "Jira", "Confluence", "Trello"],
        ["Accessibility (WCAG)", "Lighthouse Performance", "Technical SEO", "i18n", "GDPR Consent Flows", "SaaS", "ERP", "CRM", "E-commerce"],
      ],
    },

    chat: {
      eyebrow: "04 / Greta AI",
      heading: "Ask Greta AI",
      lead: "Her virtual career assistant — trained only on Greta's background, skills and projects.",
      empty:
        "Hi, I'm Greta AI. Ask me anything about Greta's QA experience, certifications or the products she has shipped.",
      suggestions: [
        "What does Greta's ISTQB certification cover?",
        "How did she move from QA into AI building?",
        "Which testing tools does she use?",
        "How can Greta turn my idea into a custom application?",
        "Can Greta build a CRM system tailored to my business?",
        "Can Greta create secure document storage with controlled access?",
        "Can Greta build a professional website to showcase my business?",
      ],
      placeholder: "Ask about Greta's QA experience, ISTQB or her AI projects...",
      thinking: "Thinking...",
      error: "Greta AI is unavailable right now. Please try again in a moment.",
    },
    contact: {
      eyebrow: "05 / Contact",
      heading: "Let's build something that ships clean.",
      lead: "Open to custom product development. Let's turn your idea into a production-ready application.",
      consentPre: "I agree to the",
      consentPrivacy: "Privacy Policy",
      consentAnd: "and the",
      consentTerms: "Terms of Service",


      phone: "Call",
      phoneNumber: "+30 697 583 5277",
      downloadCv: "Download my CV here!",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      message: "Message",
      messagePlaceholder: "Drop Greta a message",
      send: "Send message",
      sending: "Sending...",
      success: "Thanks! Your message reached Greta's inbox.",
      failure: "Message could not be sent. Please email greta@gretagreta.eu instead.",
      errors: {
        name: "Please add your name",
        nameLong: "Name is too long",
        email: "Enter a valid email address",
        message: "Please write at least 10 characters",
        messageLong: "Message is too long",
        consent: "Please accept the Privacy Policy and Terms of Service",
      },
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      cookieText:
        "We use essential storage to run this site. With your consent we also record anonymous visit statistics (country only, never your IP) and enable the Greta AI assistant.",
      cookieCheckbox: "I agree to the processing of my data as described in the",
      cookieSave: "Save choice",
      cookieAccept: "Accept",
      cookieDecline: "Decline",
    },
    legal: {
      back: "← Back to portfolio",
      updated: "Last updated: 5 August 2026",
      privacyTitle: "Privacy Policy",
      privacy: [
        {
          h: "Who runs this site",
          p: "This personal portfolio is maintained by Greta (Thessaloniki, Greece). For any privacy question, write to greta@gretagreta.eu.",
        },
        {
          h: "What is collected",
          list: [
            "Contact form: the name, email address, enquiry type (project or offer) and message you submit. These are stored securely in the site database so Greta can reply to you.",
            "Greta AI chat: the questions you type and the assistant's replies are sent to an AI model provider and are also stored in the site database, together with the language you used and a random conversation identifier.",
            "Approximate location: when you chat with Greta AI, only the approximate location derived from your IP address (country, and where available city and region) is recorded with the conversation — your IP address itself is never stored. Your country is also used to decide whether the site is shown in Greek or English.",
            "Technical storage: your language preference is saved in your browser.",
          ],
        },
        {
          h: "How it is used",
          p: "Contact details are used only to respond to your enquiry. Chat transcripts and their approximate location are used only to understand how the assistant is used, to improve its answers and to prevent abuse. None of this data is sold, rented or used for marketing lists.",
        },
        {
          h: "Retention and access",
          p: "Contact messages and chat transcripts are kept for as long as needed to handle the conversation and improve the assistant, and are deleted on request. They are visible only to Greta through a private, password-protected owner dashboard; visitors cannot read this data.",
        },
        {
          h: "Your rights",
          p: "Under the GDPR you may request access to, correction of, or deletion of the personal data you submitted, including chat transcripts and the location data stored with them. You can erase it yourself at any time with the “Delete my data” link at the bottom of the homepage: everything linked to your browser (chat transcripts, contact messages, visit and download statistics and consent records) is deleted immediately. You can also email the address above, quoting the email you used; erasure requests are completed within one month as required by Article 17 GDPR.",
        },
        {
          h: "Cookies",
          p: "This site does not use advertising or tracking cookies. Only technical storage needed to display the page is used.",
        },
      ],
      termsTitle: "Terms & Conditions",
      terms: [
        {
          h: "1. Purpose of this site",
          p: "This website presents the professional background, skills and projects of Greta. It is informational and does not constitute a service offer or contract.",
        },
        {
          h: "2. Greta AI assistant",
          p: 'The "Greta AI" assistant is an automated tool that answers questions about Greta\'s career only. Its answers are generated by an AI model and may contain inaccuracies; they are not binding statements. Do not submit confidential or personal information through the chat.',
        },
        {
          h: "3. Intellectual property",
          p: "The content, design, text and images on this site belong to Greta unless stated otherwise. Reuse without written permission is not allowed. Third-party project links remain the property of their respective owners.",
        },
        {
          h: "4. External links",
          p: "Links to external sites (GitHub, LinkedIn, client projects) are provided for convenience. No responsibility is taken for their content or availability.",
        },
        {
          h: "5. Acceptable use",
          p: "You agree not to misuse the contact form or chat for spam, abusive content, automated scraping, or attempts to disrupt the service.",
        },
        {
          h: "6. Liability",
          p: 'The site is provided "as is" without warranties. Greta is not liable for any damage arising from its use.',
        },
        { h: "7. Governing law", p: "These terms are governed by the laws of Greece." },
      ],
    },
  },
  el: {
    langLabel: "EL",
    langSwitchTo: "English",
    nav: {
      about: "Προφίλ",
      projects: "Έργα",
      skills: "Δεξιότητες",
      gretaAi: "Greta AI",
      contact: "Επικοινωνία",
    },
    hero: {
      badge: "Θεσσαλονίκη, Ελλάδα · Διαθέσιμη για εργασία",
      kicker: "Σκέψη προϊόντος. Δημιουργική ενέργεια. Ακρίβεια QA.",
      visualCaption: "Ανθρώπινη δημιουργικότητα. Υλοποίηση με AI.",
      pauseBackground: "Παύση φόντου",
      playBackground: "Αναπαραγωγή φόντου",
      international: "Διεθνή έργα · Ευρώπη / ΗΠΑ / Νέα Ζηλανδία",
      workflow: ["Σχεδιασμός", "Ανάπτυξη", "Έλεγχος", "Κυκλοφορία"],
      titleA: "Ειδικός QA με πιστοποίηση ISTQB ",
      titleB: "& AI Product Builder",
      tagline: "Κατασκευάζω έτοιμες για παραγωγή ιστοσελίδες & εργαλεία AI σε 48 ώρες.",
      ctaChat: "Μίλησε με το Greta AI",
      ctaProjects: "Δες τα Έργα",
      stats: [
        { k: "8+ έτη", v: "Εμπειρία σε IT & QA" },
        { k: "ISTQB", v: "Πιστοποιημένη Tester (CTFL)" },
      ],
    },
    about: {
      eyebrow: "01 / Προφίλ",
      heading:
        "Η ιδέα σου. Με ουσιαστική υλοποίηση. Δοκιμασμένη στην πράξη.",
      lead: "Είμαι η Greta — ειδικός στη διασφάλιση ποιότητας λογισμικού με πιστοποίηση ISTQB και δημιουργός ψηφιακών προϊόντων με εργαλεία AI, με έδρα τη Θεσσαλονίκη. Με πάνω από 8 χρόνια εμπειρίας στη διαχείριση έργων IT, στον έλεγχο λογισμικού και στην παράδοση προϊόντων, εργάζομαι σε διεθνή έργα με διαλειτουργικές ομάδες και B2B πελάτες στην Ευρώπη, στις ΗΠΑ και στη Νέα Ζηλανδία — συνδέοντας τις ανάγκες της επιχείρησης με τις λεπτομέρειες που κάνουν μια ιστοσελίδα ή εφαρμογή αξιόπιστη.",
      approach: "Από τις σαφείς απαιτήσεις μέχρι ένα προϊόν σε λειτουργία, συνδυάζω την ανάπτυξη με τη διασφάλιση ποιότητας: React και TypeScript, έλεγχο σε διαφορετικές συσκευές, προσβασιμότητα, τεχνικό SEO και ροές χρήσης με σεβασμό στην ιδιωτικότητα. Η εμπειρία μου καλύπτει SaaS, ERP, CRM και ηλεκτρονικό εμπόριο, καθώς και ιστοσελίδες και εργαλεία που έχω υλοποιήσει, ελέγξει και θέσει σε λειτουργία ανεξάρτητα.",
      highlights: ["8+ χρόνια στην παράδοση προϊόντων και στο QA", "Πιστοποίηση ISTQB Certified Tester", "Προϊόντα σε λειτουργία με ανεξάρτητη υλοποίηση και έλεγχο"],
      globalReach: "Συνεργάστηκε με διαλειτουργικές ομάδες και B2B πελάτες στις ΗΠΑ, ΗΒ, Ισπανία, Λετονία, Λιθουανία, Νορβηγία και Νέα Ζηλανδία.",
      credentials: {
        heading: "Πιστοποιήσεις & Εκπαίδευση",
        items: [
          "Cyber Hygiene at Work — Εθνικό Κέντρο Κυβερνοασφάλειας (2025)",
          "ISTQB Certified Tester (CTFL) — Οκτ 2023",
          "The Knowledge Academy — ISTQB Software Testing Foundation Level Course (Οκτ 2023)",
          "Udemy — Manual QA Software Testing (Μάρ 2022)",
          "Πανεπιστήμιο Βίλνιους — Πτυχίο στη Διοίκηση Επιχειρήσεων (2011-2016)",
        ],
      },
      steps: [
        {
          period: "2016 — 2018",
          role: "Διευθύντρια Έργων IT",
          org: "SJ Digital · Capital Realty (Λιθουανία)",
          points: [
            "Διαχείριση agile παράδοσης για ομάδες .NET, PHP και Ruby — standups, σχεδιασμός sprint, χρονοδιαγράμματα.",
            "Υπεύθυνη επικοινωνίας με B2B πελάτες σε ΗΠΑ, Ηνωμένο Βασίλειο, Ισπανία, Νέα Ζηλανδία, Λετονία, Λιθουανία και Νορβηγία.",
            "Ενεργή συμμετοχή σε manual QA για κάθε έκδοση πριν φτάσει στον πελάτη.",
          ],
        },
        {
          period: "2021 — 2026",
          role: "QA Product Engineer · Πιστοποίηση ISTQB",
          org: "Sonaro UAB · Zebracloud AB (εξ αποστάσεως)",
          points: [
            "Πλήρη σενάρια manual, λειτουργικού και regression ελέγχου σε Windows, macOS και iOS μέσω BrowserStack.",
            "Πλήρης κύκλος ζωής σφαλμάτων στο Jira, με αναλυτικές αναφορές που μείωσαν τον χρόνο επίλυσης των developers.",
            "Βελτίωση της λογικής του συστήματος μαζί με developers και product owners, εξαλείφοντας ασάφειες στις απαιτήσεις πριν τον σχεδιασμό sprint.",
          ],
        },
        {
          period: "2024 — σήμερα",
          role: "AI Product Builder / Full-Stack Developer",
          org: "Ανεξάρτητα · Lovable, Vercel, TypeScript",
          points: [
            "Δημιουργεί και κυκλοφορεί λειτουργικές εφαρμογές με Lovable, React, TypeScript, Tailwind και Supabase — οι ιδέες γίνονται δοκιμάσιμες σε ώρες, όχι εβδομάδες.",
            "Ενσωματωμένη ασφάλεια και συμμόρφωση: row-level security, πρόσβαση βάσει ρόλων, reCAPTCHA v3, ροές συγκατάθεσης GDPR, προσβασιμότητα WCAG.",
            "Live προϊόντα υλοποιημένα solo, καθώς και ένα ασφαλές αποθετήριο εγγράφων πελατών σε παραγωγή με TOTP MFA και αρχείο δραστηριότητας.",
          ],
        },
      ],
    },

    projects: {
      eyebrow: "02 / Έργα",
      heading: "Υλοποιημένα, ελεγμένα, live.",
      lead: "Προϊόντα σχεδιασμένα, υλοποιημένα, ελεγμένα σε διαφορετικές συσκευές και δημοσιευμένα ανεξάρτητα.",
      loadMore: "Δες περισσότερα",
      summaries: [
        "Πολύγλωσση (EL/EN/RU) πλατφόρμα υπηρεσιών με δυναμικό υπολογιστή τιμών, φόρμες αιτημάτων σε modal και αυτόματη αποστολή email.",
        "Δίγλωσση (NO/EN) ιστοσελίδα κτηνιατρικής κλινικής στη Νορβηγία με online κράτηση ραντεβού, πλήρη κατάλογο υπηρεσιών, blog και τοπικό SEO για επιχειρήσεις.",
        "Δίγλωσση (EN/EL) ιστοσελίδα κατοικιών κοντά στη Θεσσαλονίκη: τέσσερα μοντέλα κατοικιών με διαφανείς τιμές και εμβαδά οικοπέδων, τεχνικές προδιαγραφές, FAQ, blog τοπικού SEO και φόρμα επικοινωνίας με συγκατάθεση.",
        "Ζωντανό, παραγωγικό σύστημα ασφαλούς αποθήκευσης εγγράφων πελατών με έλεγχο ταυτότητας TOTP δύο παραγόντων, πρόσβαση βάσει ρόλων, ασφάλεια σε επίπεδο γραμμών (RLS), προβολή εγγράφων εντός εφαρμογής χωρίς δυνατότητα λήψης, soft delete με επαναφορά και πλήρες ιστορικό ενεργειών.",
        "Δίγλωσση (EN/EL) πλατφόρμα studio με ενσωματωμένο βοηθό AI Gemini, προστατευμένη με RLS συλλογή αιτημάτων, πύλη διαχείρισης βάσει ρόλων, reCAPTCHA v3 και llms.txt.",
        "Δίγλωσση ιστοσελίδα στούντιο ομορφιάς με βαθμολογία 100/100 στο Lighthouse (desktop), εικόνες WebP για κινητά και γκαλερί προσβάσιμη από πληκτρολόγιο.",
      ],
    },
    skills: {
      eyebrow: "03 / Δεξιότητες",
      heading: "Τα εργαλεία μου.",
      groups: ["Δημιουργία με AI", "QA & Έλεγχος λογισμικού", "Προϊόν & Παράδοση", "Ποιότητα Web & Συστήματα"],
      items: [
        ["Lovable", "Prompt Engineering", "React", "TypeScript", "Tailwind CSS", "Supabase (Postgres, Auth, RLS)", "Edge Functions", "Gemini API", "GitHub", "Vercel", "Ρυθμίσεις DNS & Env"],
        [
          "Πιστοποίηση ISTQB",
          "Στρατηγική Ελέγχου",
          "Σχεδιασμός Test Cases",
          "E2E & Λειτουργικός έλεγχος",
          "Regression Testing",
          "Smoke Testing",
          "Διερευνητικός έλεγχος",
          "UAT",
          "Mobile & Cross-browser",
          "Cross-Platform Testing (iOS, macOS, Windows)",
          "Κύκλος ζωής σφαλμάτων",
          "BrowserStack",
        ],
        ["Ανάλυση Απαιτήσεων", "Agile / Scrum", "Kanban", "Σχεδιασμός Sprint", "Διαχείριση ενδιαφερομένων", "Jira", "Confluence", "Trello"],
        ["Προσβασιμότητα (WCAG)", "Απόδοση Lighthouse", "Τεχνικό SEO", "i18n", "Ροές συγκατάθεσης GDPR", "SaaS", "ERP", "CRM", "E-commerce"],
      ],
    },

    chat: {
      eyebrow: "04 / Greta AI",
      heading: "Ρώτησε το Greta AI",
      lead: "Ο εικονικός βοηθός καριέρας της — εκπαιδευμένος αποκλειστικά στο προφίλ, τις δεξιότητες και τα έργα της Greta.",
      empty:
        "Γεια, είμαι το Greta AI. Ρώτησέ με ό,τι θέλεις για την εμπειρία της Greta στο QA, τις πιστοποιήσεις της ή τα προϊόντα που έχει υλοποιήσει.",
      suggestions: [
        "Τι καλύπτει η πιστοποίηση ISTQB της Greta;",
        "Πώς πέρασε από το QA στη δημιουργία προϊόντων με AI;",
        "Ποια εργαλεία ελέγχου χρησιμοποιεί;",
        "Πώς μπορεί η Greta να μετατρέψει την ιδέα μου σε μια εφαρμογή κατά παραγγελία;",
        "Μπορεί η Greta να αναπτύξει ένα σύστημα CRM προσαρμοσμένο στην επιχείρησή μου;",
        "Μπορεί η Greta να δημιουργήσει έναν ασφαλή χώρο αποθήκευσης εγγράφων με ελεγχόμενη πρόσβαση;",
        "Μπορεί η Greta να δημιουργήσει μια επαγγελματική ιστοσελίδα για την προβολή της επιχείρησής μου;",
      ],
      placeholder: "Ρώτησε για την εμπειρία της στο QA, το ISTQB ή τα έργα AI...",
      thinking: "Σκέφτομαι...",
      error: "Το Greta AI δεν είναι διαθέσιμο αυτή τη στιγμή. Δοκίμασε ξανά σε λίγο.",
    },
    contact: {
      eyebrow: "05 / Επικοινωνία",
      heading: "Ας φτιάξουμε κάτι που κυκλοφορεί χωρίς σφάλματα.",
      lead: "Ανοιχτή σε ανάπτυξη προϊόντων κατά παραγγελία. Ας μετατρέψουμε την ιδέα σου σε μια εφαρμογή έτοιμη για παραγωγή.",
      consentPre: "Συμφωνώ με την",
      consentPrivacy: "Πολιτική Απορρήτου",
      consentAnd: "και τους",
      consentTerms: "Όρους Χρήσης",


      phone: "Κλήση",
      phoneNumber: "+30 697 583 5277",
      downloadCv: "Κατέβασε το βιογραφικό μου εδώ!",
      name: "Όνομα",
      namePlaceholder: "Το όνομά σου",
      email: "Email",
      emailPlaceholder: "you@company.com",
      message: "Μήνυμα",
      messagePlaceholder: "Στείλε μήνυμα στη Greta",
      send: "Αποστολή μηνύματος",
      sending: "Αποστολή...",
      success: "Ευχαριστώ! Το μήνυμά σου έφτασε στη Greta.",
      failure: "Το μήνυμα δεν στάλθηκε. Στείλε email στο greta@gretagreta.eu.",
      errors: {
        name: "Συμπλήρωσε το όνομά σου",
        nameLong: "Το όνομα είναι πολύ μεγάλο",
        email: "Δώσε μια έγκυρη διεύθυνση email",
        message: "Γράψε τουλάχιστον 10 χαρακτήρες",
        messageLong: "Το μήνυμα είναι πολύ μεγάλο",
        consent: "Αποδέξου την Πολιτική Απορρήτου και τους Όρους Χρήσης",
      },
      rights: "Με επιφύλαξη παντός δικαιώματος.",
      privacy: "Πολιτική Απορρήτου",
      terms: "Όροι Χρήσης",
      cookieText:
        "Χρησιμοποιούμε απαραίτητη αποθήκευση για τη λειτουργία του ιστότοπου. Με τη συγκατάθεσή σας καταγράφουμε επίσης ανώνυμα στατιστικά επισκέψεων (μόνο χώρα, ποτέ IP) και ενεργοποιούμε τον βοηθό Greta AI.",
      cookieCheckbox: "Συμφωνώ με την επεξεργασία των δεδομένων μου όπως περιγράφεται στην",
      cookieSave: "Αποθήκευση επιλογής",
      cookieAccept: "Αποδοχή",
      cookieDecline: "Απόρριψη",
    },
    legal: {
      back: "← Επιστροφή στο portfolio",
      updated: "Τελευταία ενημέρωση: 5 Αυγούστου 2026",
      privacyTitle: "Πολιτική Απορρήτου",
      privacy: [
        {
          h: "Ποιος διαχειρίζεται τον ιστότοπο",
          p: "Αυτό το προσωπικό portfolio διατηρείται από την Greta (Θεσσαλονίκη, Ελλάδα). Για οποιοδήποτε ζήτημα απορρήτου, γράψε στο greta@gretagreta.eu.",
        },
        {
          h: "Ποια δεδομένα συλλέγονται",
          list: [
            "Φόρμα επικοινωνίας: το όνομα, η διεύθυνση email, ο τύπος αιτήματος (έργο ή προσφορά) και το μήνυμα που υποβάλλεις. Αποθηκεύονται με ασφάλεια στη βάση δεδομένων του ιστότοπου ώστε να μπορεί η Greta να σου απαντήσει.",
            "Συνομιλία Greta AI: οι ερωτήσεις που πληκτρολογείς και οι απαντήσεις του βοηθού αποστέλλονται σε πάροχο μοντέλου AI και αποθηκεύονται επίσης στη βάση δεδομένων του ιστότοπου, μαζί με τη γλώσσα που χρησιμοποίησες και ένα τυχαίο αναγνωριστικό συνομιλίας.",
            "Κατά προσέγγιση τοποθεσία: όταν συνομιλείς με τη Greta AI, καταγράφεται μόνο η κατά προσέγγιση τοποθεσία που προκύπτει από τη διεύθυνση IP σου (χώρα και, όπου είναι διαθέσιμα, πόλη και περιοχή) — η ίδια η διεύθυνση IP δεν αποθηκεύεται ποτέ. Η χώρα σου χρησιμοποιείται επίσης για να εμφανιστεί ο ιστότοπος στα ελληνικά ή στα αγγλικά.",
            "Τεχνική αποθήκευση: η προτίμηση γλώσσας αποθηκεύεται στον browser σου.",
          ],
        },
        {
          h: "Πώς χρησιμοποιούνται",
          p: "Τα στοιχεία επικοινωνίας χρησιμοποιούνται αποκλειστικά για την απάντηση στο αίτημά σου. Τα αρχεία συνομιλιών και η κατά προσέγγιση τοποθεσία χρησιμοποιούνται μόνο για την κατανόηση της χρήσης του βοηθού, τη βελτίωση των απαντήσεων και την αποτροπή κατάχρησης. Κανένα από αυτά τα δεδομένα δεν πωλείται, δεν ενοικιάζεται και δεν χρησιμοποιείται σε λίστες μάρκετινγκ.",
        },
        {
          h: "Διατήρηση και πρόσβαση",
          p: "Τα μηνύματα επικοινωνίας και τα αρχεία συνομιλιών διατηρούνται όσο χρειάζεται για τη διεκπεραίωση της επικοινωνίας και τη βελτίωση του βοηθού και διαγράφονται κατόπιν αιτήματος. Είναι ορατά μόνο στη Greta μέσω ιδιωτικού πίνακα διαχείρισης με κωδικό· οι επισκέπτες δεν έχουν πρόσβαση σε αυτά τα δεδομένα.",
        },
        {
          h: "Τα δικαιώματά σου",
          p: "Σύμφωνα με τον GDPR μπορείς να ζητήσεις πρόσβαση, διόρθωση ή διαγραφή των προσωπικών δεδομένων που υπέβαλες, συμπεριλαμβανομένων των αρχείων συνομιλίας και των δεδομένων τοποθεσίας που αποθηκεύονται μαζί τους. Μπορείς να τα διαγράψεις μόνος/η σου ανά πάσα στιγμή με τον σύνδεσμο «Διαγραφή των δεδομένων μου» στο κάτω μέρος της αρχικής σελίδας: ό,τι συνδέεται με τον browser σου (συνομιλίες, μηνύματα επικοινωνίας, στατιστικά επισκέψεων και λήψεων και αρχεία συγκατάθεσης) διαγράφεται αμέσως. Μπορείς επίσης να στείλεις email στην παραπάνω διεύθυνση αναφέροντας το email που χρησιμοποίησες· τα αιτήματα διαγραφής ολοκληρώνονται εντός ενός μηνός, όπως ορίζει το άρθρο 17 του GDPR.",
        },
        {
          h: "Cookies",
          p: "Ο ιστότοπος δεν χρησιμοποιεί cookies διαφήμισης ή παρακολούθησης. Χρησιμοποιείται μόνο η τεχνικά απαραίτητη αποθήκευση για την εμφάνιση της σελίδας.",
        },
      ],
      termsTitle: "Όροι Χρήσης",
      terms: [
        {
          h: "1. Σκοπός του ιστότοπου",
          p: "Ο ιστότοπος παρουσιάζει το επαγγελματικό προφίλ, τις δεξιότητες και τα έργα της Greta. Έχει ενημερωτικό χαρακτήρα και δεν αποτελεί προσφορά υπηρεσιών ή σύμβαση.",
        },
        {
          h: "2. Ο βοηθός Greta AI",
          p: "Ο βοηθός «Greta AI» είναι αυτοματοποιημένο εργαλείο που απαντά αποκλειστικά σε ερωτήσεις για την καριέρα της Greta. Οι απαντήσεις παράγονται από μοντέλο AI και ενδέχεται να περιέχουν ανακρίβειες· δεν αποτελούν δεσμευτικές δηλώσεις. Μην υποβάλλεις εμπιστευτικές ή προσωπικές πληροφορίες μέσω της συνομιλίας.",
        },
        {
          h: "3. Πνευματική ιδιοκτησία",
          p: "Το περιεχόμενο, ο σχεδιασμός, τα κείμενα και οι εικόνες του ιστότοπου ανήκουν στην Greta, εκτός αν αναφέρεται διαφορετικά. Η επαναχρησιμοποίηση χωρίς γραπτή άδεια δεν επιτρέπεται. Οι σύνδεσμοι έργων τρίτων παραμένουν ιδιοκτησία των αντίστοιχων κατόχων τους.",
        },
        {
          h: "4. Εξωτερικοί σύνδεσμοι",
          p: "Οι σύνδεσμοι προς εξωτερικούς ιστότοπους (GitHub, LinkedIn, έργα πελατών) παρέχονται για διευκόλυνση. Δεν αναλαμβάνεται ευθύνη για το περιεχόμενο ή τη διαθεσιμότητά τους.",
        },
        {
          h: "5. Αποδεκτή χρήση",
          p: "Συμφωνείς να μην κάνεις κατάχρηση της φόρμας επικοινωνίας ή της συνομιλίας για spam, υβριστικό περιεχόμενο, αυτοματοποιημένη συλλογή δεδομένων ή απόπειρες διατάραξης της υπηρεσίας.",
        },
        {
          h: "6. Ευθύνη",
          p: "Ο ιστότοπος παρέχεται «ως έχει», χωρίς εγγυήσεις. Η Greta δεν φέρει ευθύνη για οποιαδήποτε ζημία προκύψει από τη χρήση του.",
        },
        {
          h: "7. Εφαρμοστέο δίκαιο",
          p: "Οι παρόντες όροι διέπονται από το ελληνικό δίκαιο.",
        },
      ],
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)["en"];

type LanguageContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "el" || stored === "en") {
      setLanguageState(stored);
      return;
    }

    let cancelled = false;
    // No saved preference: pick language from the visitor's country (Greece -> Greek).
    void fetch("/api/public/geo")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { language?: string } | null) => {
        if (cancelled) return;
        if (data?.language === "el" || data?.language === "en") {
          setLanguageState(data.language);
          return;
        }
        if (navigator.language?.toLowerCase().startsWith("el")) setLanguageState("el");
      })
      .catch(() => {
        if (!cancelled && navigator.language?.toLowerCase().startsWith("el")) {
          setLanguageState("el");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);


  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage: (lang) => {
        setLanguageState(lang);
        window.localStorage.setItem(STORAGE_KEY, lang);
      },
      t: dictionaries[language] as unknown as Dictionary,
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
