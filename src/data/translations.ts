export type Language = 'en' | 'id';

export interface UiTranslations {
  pageTitle: string;
  nav: {
    home: string;
    admin: string;
    jkn: string;
    safety: string;
    videos: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchUserLabel: string;
  };
  login: {
    kicker: string;
    welcomeTitle: string;
    welcomeDesc: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    invalidName: string;
    invalidEmail: string;
    footerNote: string;
  };
  languageSwitch: {
    label: string;
    english: string;
    indonesian: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    startBtn: string;
    watchBtn: string;
    mascotAlt: string;
    mascotName: string;
    mascotRole: string;
    learnMore: string;
  };
  admin: {
    kicker: string;
    title: string;
    subtitle: string;
    tabListLabel: string;
    stepOf: string;
    typicalTime: string;
    helpfulToPrepare: string;
    previous: string;
    next: string;
    mascotTipTitle: string;
    mascotAlt: string;
  };
  jkn: {
    kicker: string;
    title: string;
    subtitle: string;
    checklistTitle: string;
    checklistProgress: string;
    checklistHint: string;
    readyBanner: string;
    pendingBanner: string;
    requiredLabel: string;
    optionalLabel: string;
    faqTitle: string;
    faqSubtitle: string;
  };
  safety: {
    kicker: string;
    title: string;
    subtitle: string;
    openCard: string;
    modalKicker: string;
    closeModalLabel: string;
    doTitle: string;
    avoidTitle: string;
    mascotTipTitle: string;
    mascotAlt: string;
    prevTopic: string;
    nextTopic: string;
  };
  videos: {
    kicker: string;
    title: string;
    subtitle: string;
    autoplayOn: string;
    autoplayOff: string;
    upNextIn: string;
    cancel: string;
    playNow: string;
    playOverlayLabel: string;
    seekLabel: string;
    play: string;
    pause: string;
    next: string;
    restartLabel: string;
    captions: string;
    toggleCaptionsLabel: string;
    enableAudioLabel: string;
    muteAudioLabel: string;
    speedLabel: string;
    speedAriaLabel: string;
    nowPlaying: string;
    episodeLabel: string;
    playlistTitle: string;
    videoCountSuffix: string;
    progressTipPrefix: string;
    progressTipSuffix: string;
    addVideoBtn: string;
    addFormTitle: string;
    videoTitleLabel: string;
    videoTitlePlaceholder: string;
    youtubeUrlLabel: string;
    youtubeUrlPlaceholder: string;
    categoryLabel: string;
    categoryPlaceholder: string;
    saveVideoBtn: string;
    cancelAddBtn: string;
    invalidYoutubeUrl: string;
    missingTitle: string;
    customBadge: string;
    removeCustomLabel: string;
    youtubeSourceLabel: string;
    editVideoLabel: string;
    replaceFormTitle: string;
    videoUrlOrYoutubeLabel: string;
    videoUrlOrYoutubePlaceholder: string;
    uploadFileLabel: string;
    saveReplaceBtn: string;
    resetPlaylistBtn: string;
    localVideoLabel: string;
    invalidMediaSource: string;
    videoTitleEnLabel: string;
    videoTitleIdLabel: string;
    videoUrlEnLabel: string;
    videoUrlIdLabel: string;
    dualLangHint: string;
    verifyAdminBtn: string;
    adminUnlockedBadge: string;
    savingVideoBtn: string;
    saveError: string;
  };
  subscribe: {
    title: string;
    subtitle: string;
    inputLabel: string;
    placeholder: string;
    button: string;
    sendingButton: string;
    emptyError: string;
    submitError: string;
    successTitle: string;
    successDesc: string;
    closeButton: string;
    teamInboxButton: string;
    sendingAs: string;
    switchUserBtn: string;
  };
  inbox: {
    title: string;
    subtitle: string;
    closeLabel: string;
    signInTitle: string;
    signInDesc: string;
    signInBtn: string;
    signOutBtn: string;
    unauthorizedTitle: string;
    unauthorizedDesc: string;
    filterAll: string;
    filterNew: string;
    filterReviewed: string;
    statusNew: string;
    statusReviewed: string;
    markReviewed: string;
    deleteItem: string;
    emptyList: string;
    loadingList: string;
    authError: string;
    popupBlockedError: string;
    switchGoogleBtn: string;
    permissionError: string;
    permissionErrorWithEmail: string;
    anonymousSender: string;
    suggestionsTab: string;
    sessionsTab: string;
    sessionsSubtitle: string;
    unauthorizedDomainError: string;
    unauthorizedEmailError: string;
    popupClosedError: string;
    redirectFallbackBtn: string;
    verifyingBtn: string;
  };
  sessionsMonitor: {
    onlineNowCount: string;
    totalCount: string;
    suspiciousCount: string;
    filterAll: string;
    filterOnline: string;
    filterSuspicious: string;
    searchPlaceholder: string;
    statusOnline: string;
    statusIdle: string;
    statusSignedOut: string;
    verifiedAdminTag: string;
    flagUnverifiedAdminEmail: string;
    flagMultiDevice: string;
    flagNameMismatch: string;
    flagRapidLogins: string;
    loggedInLabel: string;
    lastActiveLabel: string;
    justNow: string;
    minutesAgo: string;
    hoursAgo: string;
    endSessionBtn: string;
    deleteLogBtn: string;
    loadingSessions: string;
    emptySessions: string;
    permissionError: string;
    currentDeviceTag: string;
  };
  footer: {
    description: string;
    deskTitle: string;
    address: string;
    hoursLine1: string;
    hoursLine2: string;
    mascotAlt: string;
    goodbyeNote: string;
    copyright: string;
    linkAdmin: string;
    linkJkn: string;
    linkSafety: string;
    backToTop: string;
    youtubeLabel: string;
    instagramLabel: string;
    emailLabel: string;
  };
  progress: {
    label: string;
    completedLabel: string;
    readTag: string;
    unreadHint: string;
    countLabel: string;
    resetLabel: string;
  };
  profile: {
    buttonLabel: string;
    title: string;
    overallProgress: string;
    allComplete: string;
    moduleBreakdownTitle: string;
    switchAccountBtn: string;
    closeLabel: string;
    adminBadge: string;
    verifyAdminBtn: string;
    exitAdminBtn: string;
    adminAuthError: string;
    openMonitorBtn: string;
  };
  mascotFallbackRole: string;
}

export const UI_TRANSLATIONS: Record<Language, UiTranslations> = {
  en: {
    pageTitle: 'Care-Toon: Your Friendly Guide to Puskesmas Services',
    nav: {
      home: 'Home',
      admin: 'Administration Flow',
      jkn: 'JKN Registration',
      safety: 'Safety (K3)',
      videos: 'Videos',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchUserLabel: 'Signed in as {name} — click to switch user',
    },
    login: {
      kicker: 'Care-Toon · Visitor Check-In',
      welcomeTitle: 'Welcome to Care-Toon',
      welcomeDesc:
        'Learn Puskesmas administration, JKN registration, and K3 safety in one friendly guide.',
      formTitle: 'Enter Your Name & Email',
      formSubtitle:
        'Please introduce yourself before entering so any feedback you send includes your name.',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g., Siti Rahmawati',
      emailLabel: 'Email Address',
      emailPlaceholder: 'e.g., siti@example.com',
      submitBtn: 'Enter Website',
      invalidName: 'Please enter your name.',
      invalidEmail: 'Please enter a valid email address.',
      footerNote: 'Care-Toon · MedRec Project Team',
    },
    languageSwitch: {
      label: 'Language',
      english: 'English',
      indonesian: 'Bahasa Indonesia',
    },
    hero: {
      kicker: 'Indonesian Public Health Center Guide · PMIK Care Companion',
      headline: 'Care-Toon: Your Friendly Guide to Puskesmas Services',
      subtitle:
        'Visiting a local health center should feel simple, calm, and welcoming. Follow our cheerful registration officer through every step—from taking a queue number and verifying JKN coverage to staying safe inside the clinic.',
      startBtn: 'Start Learning',
      watchBtn: 'Watch Videos',
      mascotAlt:
        'Friendly Care-Toon PMIK registration officer with short brown hair, blue eyes, white collar, blue uniform with white cross emblem, and green PMIK lanyard badge waving cheerfully at the Puskesmas front desk',
      mascotName: 'PMIK Officer · Care-Toon Front Desk',
      mascotRole: 'Medical Records & Patient Guide',
      learnMore: 'Learn more',
    },
    admin: {
      kicker: 'Step-by-Step Patient Journey · 7 Easy Stops',
      title: 'Puskesmas Administration Flow',
      subtitle:
        'Click any stop along the timeline below to see what happens at each counter and read a helpful tip from our PMIK officer.',
      tabListLabel: 'Puskesmas administration steps',
      stepOf: 'Step {current} of {total}',
      typicalTime: 'Typical time: {time}',
      helpfulToPrepare: 'Helpful to prepare:',
      previous: 'Previous',
      next: 'Next Step',
      mascotTipTitle: 'PMIK Front-Desk Tip',
      mascotAlt: 'Care-Toon PMIK mascot holding a yellow clipboard and pointing to helpful advice',
    },
    jkn: {
      kicker: 'National Health Insurance Guide · BPJS Kesehatan',
      title: 'JKN Registration Flow',
      subtitle:
        'Using your JKN / BPJS Kesehatan membership at a Puskesmas takes just five quick steps. Verify your documents below before visiting the desk.',
      checklistTitle: 'Documents You Need',
      checklistProgress: '{done} / {total} checked',
      checklistHint: 'Tap each item as you pack your folder to verify readiness for registration.',
      readyBanner: 'Core ID and JKN documents are checked — you are ready for the desk!',
      pendingBanner: 'Check off both required ID and JKN items before heading to the counter.',
      requiredLabel: 'Required',
      optionalLabel: 'Optional / If needed',
      faqTitle: 'JKN & BPJS Frequently Asked Questions',
      faqSubtitle:
        'Quick answers about Faskes Tingkat 1 rules, Mobile JKN cards, and hospital referrals.',
    },
    safety: {
      kicker: 'Occupational Health & Safety · Click Any Icon',
      title: 'K3 Safety Guidelines',
      subtitle:
        'Safe habits protect every patient, visitor, and healthcare worker inside the clinic. Click any safety topic below to open our illustrated safety card.',
      openCard: 'Open safety card →',
      modalKicker: 'K3 Safety Guideline',
      closeModalLabel: 'Close safety guideline card',
      doTitle: 'Recommended Habits',
      avoidTitle: 'Please Avoid',
      mascotTipTitle: 'PMIK Safety Tip',
      mascotAlt: 'Care-Toon PMIK mascot giving an encouraging thumbs-up for K3 safety',
      prevTopic: 'Previous Topic',
      nextTopic: 'Next Topic',
    },
    videos: {
      kicker: 'Animated Video Guides · 7-Part Playlist',
      title: 'Watch & Learn with Care-Toon',
      subtitle:
        'Watch our short cartoon explainers on clinic registration, JKN, safety, and patient etiquette. Videos advance automatically to the next episode.',
      autoplayOn: 'Autoplay Next: On',
      autoplayOff: 'Autoplay Next: Off',
      upNextIn: 'Up Next in {sec}s',
      cancel: 'Cancel',
      playNow: 'Play Now',
      playOverlayLabel: 'Play current explainer video',
      seekLabel: 'Seek video timeline',
      play: 'Play',
      pause: 'Pause',
      next: 'Next',
      restartLabel: 'Restart video',
      captions: 'Captions',
      toggleCaptionsLabel: 'Toggle captions',
      enableAudioLabel: 'Unmute video sound',
      muteAudioLabel: 'Mute video sound',
      speedLabel: 'Speed',
      speedAriaLabel: 'Playback speed',
      nowPlaying: 'Now Playing',
      episodeLabel: 'Episode {current} of {total}',
      playlistTitle: 'Video Playlist',
      videoCountSuffix: 'videos',
      progressTipPrefix: 'Tip: Progress',
      progressTipSuffix:
        '% complete — click any thumbnail to switch episodes or let Autoplay Next advance automatically.',
      addVideoBtn: 'Add YouTube Video',
      addFormTitle: 'Add Your Own YouTube Video',
      videoTitleLabel: 'Video Title',
      videoTitlePlaceholder: 'e.g., How to Use Mobile JKN at Our Puskesmas',
      youtubeUrlLabel: 'YouTube Link or Video ID',
      youtubeUrlPlaceholder: 'https://www.youtube.com/watch?v=... or https://youtu.be/...',
      categoryLabel: 'Category (Optional)',
      categoryPlaceholder: 'e.g., My Clinic Video',
      saveVideoBtn: 'Add to Playlist',
      cancelAddBtn: 'Cancel',
      invalidYoutubeUrl: 'Please enter a valid YouTube URL (youtube.com or youtu.be) or 11-character ID.',
      missingTitle: 'Please enter a title for your video.',
      customBadge: 'Custom Video',
      removeCustomLabel: 'Remove custom video',
      youtubeSourceLabel: 'YouTube Player',
      editVideoLabel: 'Replace with your video',
      replaceFormTitle: 'Replace Playlist Video',
      videoUrlOrYoutubeLabel: 'YouTube Link or MP4 Video URL',
      videoUrlOrYoutubePlaceholder: 'https://www.youtube.com/watch?v=... or /videos/my-video.mp4',
      uploadFileLabel: 'Or choose a video file from your device',
      saveReplaceBtn: 'Save Video',
      resetPlaylistBtn: 'Reset',
      localVideoLabel: 'Your Video Player',
      invalidMediaSource: 'Enter at least one valid YouTube link, MP4/WebM URL, or pick a video file.',
      videoTitleEnLabel: 'Title (English)',
      videoTitleIdLabel: 'Title (Indonesian)',
      videoUrlEnLabel: 'English Video Link (YouTube / MP4)',
      videoUrlIdLabel: 'Indonesian Video Link (YouTube / MP4)',
      dualLangHint: 'Switches automatically when visitors change the website language.',
      verifyAdminBtn: 'Verify Admin',
      adminUnlockedBadge: 'Admin Edit Mode',
      savingVideoBtn: 'Saving...',
      saveError: 'Could not save playlist changes. Make sure you are signed in with an authorized team Google account.',
    },
    subscribe: {
      title: 'Help Us Improve',
      subtitle:
        'Have an experience or idea for better digital service development? Write your feedback below.',
      inputLabel: 'Suggestion or feedback',
      placeholder: 'Write your suggestion or idea here....',
      button: 'Send Feedback',
      sendingButton: 'Sending...',
      emptyError: 'Please write your suggestion or idea before sending.',
      submitError: 'Unable to send your feedback right now. Please try again.',
      successTitle: 'Feedback Sent Successfully!',
      successDesc:
        'Thank you for helping us grow. Our team will review your feedback for the next update.',
      closeButton: 'Close',
      teamInboxButton: 'Team Inbox',
      sendingAs: 'Sending as {name} ({email})',
      switchUserBtn: 'Change',
    },
    inbox: {
      title: 'Visitor Suggestion Inbox',
      subtitle: 'Feedback sent through the Suggestion Box is stored live in the online database.',
      closeLabel: 'Close team inbox',
      signInTitle: 'Sign In with Team Account',
      signInDesc: 'Only authorized team Google accounts can read visitor suggestions.',
      signInBtn: 'Sign in with Google',
      signOutBtn: 'Sign out',
      unauthorizedTitle: 'Access Restricted',
      unauthorizedDesc:
        'The account {email} does not have permission to view suggestions. Please switch to an authorized team account.',
      filterAll: 'All',
      filterNew: 'New',
      filterReviewed: 'Reviewed',
      statusNew: 'New',
      statusReviewed: 'Reviewed',
      markReviewed: 'Mark Reviewed',
      deleteItem: 'Delete',
      emptyList: 'No suggestions found in this category yet.',
      loadingList: 'Loading suggestions...',
      authError: 'Sign-in could not be completed. Please allow popups and try again.',
      popupBlockedError: 'Browser blocked the Google sign-in popup. Allow popups for this site and try again.',
      switchGoogleBtn: 'Switch Google Account',
      permissionError: 'Firestore denied permission to read suggestions for this account. Try switching to an authorized Google account.',
      permissionErrorWithEmail: 'Permission denied for Google account ({email}). Switch to an authorized team account or check Firestore rules.',
      anonymousSender: 'Visitor (name not recorded)',
      suggestionsTab: 'Suggestions',
      sessionsTab: 'Active Logins',
      sessionsSubtitle: 'Monitor who is currently signed in to Care-Toon and review suspicious login activity.',
      unauthorizedDomainError: 'Domain "{host}" is not yet listed in Firebase Authentication Authorized Domains. Add this domain in Firebase Console → Authentication → Settings → Authorized domains.',
      unauthorizedEmailError: 'Google account ({email}) is not registered as an admin. Use your personal UGM or MedRec account.',
      popupClosedError: 'Google sign-in window closed before finishing. Try again or use Full-Page Sign-In.',
      redirectFallbackBtn: 'Try Full-Page Sign-In',
      verifyingBtn: 'Verifying...',
    },
    sessionsMonitor: {
      onlineNowCount: 'Online Now',
      totalCount: 'Recorded Sessions',
      suspiciousCount: 'Needs Attention',
      filterAll: 'All',
      filterOnline: 'Online',
      filterSuspicious: 'Suspicious',
      searchPlaceholder: 'Search name, email, or device...',
      statusOnline: 'Online Now',
      statusIdle: 'Idle',
      statusSignedOut: 'Signed Out',
      verifiedAdminTag: 'Verified Admin',
      flagUnverifiedAdminEmail: 'Admin email entered without Google verification',
      flagMultiDevice: 'Active on {count} devices/tabs at once',
      flagNameMismatch: 'Different names used with this email',
      flagRapidLogins: 'Repeated logins detected within 1 hour',
      loggedInLabel: 'Signed in',
      lastActiveLabel: 'Last active',
      justNow: 'Just now',
      minutesAgo: '{n}m ago',
      hoursAgo: '{n}h ago',
      endSessionBtn: 'Mark Signed Out',
      deleteLogBtn: 'Delete Log',
      loadingSessions: 'Loading active logins...',
      emptySessions: 'No login sessions match this filter.',
      permissionError: 'Firestore denied permission to view login sessions. Switch to an authorized admin Google account.',
      currentDeviceTag: 'This device',
    },
    footer: {
      description:
        'An illustrated community health education project helping families navigate Indonesian Puskesmas services with confidence and clarity.',
      deskTitle: 'Information Desk',
      address: 'Jl. Kesehatan Masyarakat No. 12, Kecamatan Harapan Sehat, Indonesia',
      hoursLine1: 'Mon – Thu: 07:30 – 14:30 WIB',
      hoursLine2: 'Fri – Sat: 07:30 – 12:00 WIB · UGD 24 Hours',
      mascotAlt: 'Care-Toon PMIK mascot waving goodbye warmly',
      goodbyeNote: 'Stay healthy and see you!',
      copyright: '© {year} Care-Toon Public Health Guide. All rights reserved.',
      linkAdmin: 'Administration',
      linkJkn: 'JKN Guide',
      linkSafety: 'K3 Safety',
      backToTop: 'Back to top',
      youtubeLabel: 'Watch Care-Toon educational videos',
      instagramLabel: 'Care-Toon Instagram page',
      emailLabel: 'Send email to MedRec Project Team',
    },
    progress: {
      label: 'Reading Progress',
      completedLabel: 'All material read',
      readTag: 'Read',
      unreadHint: 'Tap to mark as read',
      countLabel: '{done}/{total} read',
      resetLabel: 'Reset reading progress',
    },
    profile: {
      buttonLabel: 'Open user profile and learning progress for {name}',
      title: 'Visitor Profile',
      overallProgress: 'Overall Reading Progress',
      allComplete: 'All materials completed',
      moduleBreakdownTitle: 'Module Progress',
      switchAccountBtn: 'Switch Name / Email',
      closeLabel: 'Close profile menu',
      adminBadge: 'Admin Mode Active',
      verifyAdminBtn: 'Verify Admin (Google)',
      exitAdminBtn: 'Exit Admin Mode',
      adminAuthError: 'Google verification failed or account is not authorized.',
      openMonitorBtn: 'Monitor Active Logins',
    },
    mascotFallbackRole: 'Care-Toon PMIK Officer',
  },
  id: {
    pageTitle: 'Care-Toon: Panduan Ramah Layanan Puskesmas',
    nav: {
      home: 'Beranda',
      admin: 'Alur Administrasi',
      jkn: 'Pendaftaran JKN',
      safety: 'Keselamatan (K3)',
      videos: 'Video',
      contact: 'Kontak',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      switchUserLabel: 'Masuk sebagai {name} — klik untuk ganti akun',
    },
    login: {
      kicker: 'Care-Toon · Masuk Pengunjung',
      welcomeTitle: 'Selamat Datang di Care-Toon',
      welcomeDesc:
        'Pelajari alur administrasi Puskesmas, pendaftaran JKN, dan keselamatan K3 dengan mudah dan ramah.',
      formTitle: 'Masukkan Nama & Email Kamu',
      formSubtitle:
        'Isi nama dan email sebelum masuk ke website agar kesan atau pesan yang kamu kirim terlihat pengirimnya.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Contoh: Siti Rahmawati',
      emailLabel: 'Alamat Email',
      emailPlaceholder: 'Contoh: siti@example.com',
      submitBtn: 'Masuk ke Website',
      invalidName: 'Mohon masukkan nama lengkap kamu.',
      invalidEmail: 'Mohon masukkan alamat email yang valid.',
      footerNote: 'Care-Toon · MedRec Project Team',
    },
    languageSwitch: {
      label: 'Bahasa',
      english: 'English',
      indonesian: 'Bahasa Indonesia',
    },
    hero: {
      kicker: 'Panduan Pusat Kesehatan Masyarakat · Sahabat Layanan PMIK',
      headline: 'Care-Toon: Panduan Ramah Layanan Puskesmas',
      subtitle:
        'Berkunjung ke Puskesmas kini terasa mudah, tenang, dan ramah. Ikuti petugas pendaftaran kami di setiap langkah—mulai dari mengambil nomor antrean, verifikasi kepesertaan JKN, hingga menjaga keselamatan selama di klinik.',
      startBtn: 'Mulai Belajar',
      watchBtn: 'Tonton Video',
      mascotAlt:
        'Maskot petugas PMIK Care-Toon berambut cokelat pendek, mata biru, kerah putih, seragam biru dengan palang putih, dan kalung kartu PMIK melambai ramah di meja pendaftaran Puskesmas',
      mascotName: 'Petugas PMIK · Meja Pendaftaran Care-Toon',
      mascotRole: 'Rekam Medis & Informasi Kesehatan',
      learnMore: 'Pelajari lebih lanjut',
    },
    admin: {
      kicker: 'Perjalanan Pasien Langkah demi Langkah · 7 Tahap Mudah',
      title: 'Alur Administrasi Puskesmas',
      subtitle:
        'Klik setiap tahap pada linimasa di bawah untuk melihat proses di masing-masing loket dan membaca tips ramah dari petugas PMIK kami.',
      tabListLabel: 'Tahapan administrasi Puskesmas',
      stepOf: 'Langkah {current} dari {total}',
      typicalTime: 'Perkiraan waktu: {time}',
      helpfulToPrepare: 'Perlu disiapkan:',
      previous: 'Sebelumnya',
      next: 'Langkah Berikutnya',
      mascotTipTitle: 'Tips Loket Petugas PMIK',
      mascotAlt: 'Maskot PMIK Care-Toon memegang papan klip kuning sambil menunjuk panduan',
    },
    jkn: {
      kicker: 'Panduan Jaminan Kesehatan Nasional · BPJS Kesehatan',
      title: 'Alur Pendaftaran JKN',
      subtitle:
        'Menggunakan kepesertaan JKN / BPJS Kesehatan di Puskesmas cukup dengan lima langkah cepat. Periksa kelengkapan dokumenmu di bawah ini sebelum menuju loket.',
      checklistTitle: 'Dokumen yang Perlu Disiapkan',
      checklistProgress: '{done} / {total} dicentang',
      checklistHint:
        'Centang setiap dokumen saat menyiapkan map agar proses pendaftaran berjalan lebih cepat.',
      readyBanner: 'KTP dan kartu JKN wajib sudah siap — kamu siap menuju loket pendaftaran!',
      pendingBanner: 'Pastikan dokumen wajib KTP dan JKN sudah dicentang sebelum ke loket.',
      requiredLabel: 'Wajib',
      optionalLabel: 'Opsional / Bila perlu',
      faqTitle: 'Pertanyaan Umum JKN & BPJS',
      faqSubtitle:
        'Jawaban singkat seputar aturan Faskes Tingkat 1, kartu Mobile JKN, dan rujukan rumah sakit.',
    },
    safety: {
      kicker: 'Kesehatan & Keselamatan Kerja · Klik Ikon',
      title: 'Panduan Keselamatan K3',
      subtitle:
        'Kebiasaan aman melindungi setiap pasien, pengunjung, dan tenaga kesehatan di Puskesmas. Klik topik keselamatan di bawah untuk membuka kartu panduan bergambar.',
      openCard: 'Buka kartu K3 →',
      modalKicker: 'Panduan Keselamatan K3',
      closeModalLabel: 'Tutup kartu panduan keselamatan',
      doTitle: 'Kebiasaan yang Dianjurkan',
      avoidTitle: 'Hal yang Perlu Dihindari',
      mascotTipTitle: 'Tips Keselamatan K3 PMIK',
      mascotAlt: 'Maskot PMIK Care-Toon mengacungkan jempol untuk keselamatan K3',
      prevTopic: 'Topik Sebelumnya',
      nextTopic: 'Topik Berikutnya',
    },
    videos: {
      kicker: 'Video Edukasi Animasi · Daftar Putar 7 Episode',
      title: 'Tonton & Belajar Bersama Care-Toon',
      subtitle:
        'Simak video animasi singkat tentang pendaftaran klinik, JKN, keselamatan K3, dan etika pasien. Video akan otomatis berlanjut ke episode berikutnya.',
      autoplayOn: 'Putar Otomatis: Aktif',
      autoplayOff: 'Putar Otomatis: Nonaktif',
      upNextIn: 'Berikutnya dalam {sec} dtk',
      cancel: 'Batal',
      playNow: 'Putar Sekarang',
      playOverlayLabel: 'Putar video edukasi saat ini',
      seekLabel: 'Geser lini waktu video',
      play: 'Putar',
      pause: 'Jeda',
      next: 'Berikutnya',
      restartLabel: 'Ulangi video dari awal',
      captions: 'Teks',
      toggleCaptionsLabel: 'Tampilkan atau sembunyikan teks',
      enableAudioLabel: 'Aktifkan suara video',
      muteAudioLabel: 'Mode senyap (bisukan suara)',
      speedLabel: 'Kecepatan',
      speedAriaLabel: 'Kecepatan putar video',
      nowPlaying: 'Sedang Diputar',
      episodeLabel: 'Episode {current} dari {total}',
      playlistTitle: 'Daftar Putar Video',
      videoCountSuffix: 'video',
      progressTipPrefix: 'Info: Progres',
      progressTipSuffix:
        '% selesai — klik gambar episode mana saja untuk berpindah atau biarkan Putar Otomatis melanjutkan.',
      addVideoBtn: 'Tambah Video YouTube',
      addFormTitle: 'Tambahkan Video YouTube Kamu Sendiri',
      videoTitleLabel: 'Judul Video',
      videoTitlePlaceholder: 'Contoh: Cara Daftar Antrean Mobile JKN di Puskesmas',
      youtubeUrlLabel: 'Link YouTube atau ID Video',
      youtubeUrlPlaceholder: 'https://www.youtube.com/watch?v=... atau https://youtu.be/...',
      categoryLabel: 'Kategori (Opsional)',
      categoryPlaceholder: 'Contoh: Video Buatan Sendiri',
      saveVideoBtn: 'Tambahkan ke Daftar',
      cancelAddBtn: 'Batal',
      invalidYoutubeUrl: 'Mohon masukkan link YouTube yang valid (youtube.com / youtu.be) atau ID 11 karakter.',
      missingTitle: 'Mohon isi judul video kamu.',
      customBadge: 'Video Kamu',
      removeCustomLabel: 'Hapus video tambahan',
      youtubeSourceLabel: 'Pemutar YouTube',
      editVideoLabel: 'Ganti dengan videomu',
      replaceFormTitle: 'Ganti Video di Daftar Putar',
      videoUrlOrYoutubeLabel: 'Link YouTube atau URL Video MP4',
      videoUrlOrYoutubePlaceholder: 'https://www.youtube.com/watch?v=... atau /videos/video.mp4',
      uploadFileLabel: 'Atau pilih file video dari perangkatmu',
      saveReplaceBtn: 'Simpan Video',
      resetPlaylistBtn: 'Reset',
      localVideoLabel: 'Pemutar Video Kamu',
      invalidMediaSource: 'Masukkan minimal satu link YouTube, URL MP4/WebM yang valid, atau pilih file video.',
      videoTitleEnLabel: 'Judul (Bahasa Inggris)',
      videoTitleIdLabel: 'Judul (Bahasa Indonesia)',
      videoUrlEnLabel: 'Link Video Versi Inggris (YouTube / MP4)',
      videoUrlIdLabel: 'Link Video Versi Indonesia (YouTube / MP4)',
      dualLangHint: 'Video otomatis berganti saat pengunjung mengubah bahasa website.',
      verifyAdminBtn: 'Verifikasi Admin',
      adminUnlockedBadge: 'Mode Edit Admin',
      savingVideoBtn: 'Menyimpan...',
      saveError: 'Gagal menyimpan perubahan video. Pastikan Anda masuk dengan akun Google admin yang berwenang.',
    },
    subscribe: {
      title: 'Bantu Kami jadi Lebih Baik',
      subtitle:
        'Punya pengalaman atau ide untuk pengembangan layanan digital yang lebih baik? Tulis masukan Kamu di bawah ini.',
      inputLabel: 'Saran atau masukan',
      placeholder: 'Tuliskan saran atau ide di sini....',
      button: 'Kirim Masukan',
      sendingButton: 'Mengirim...',
      emptyError: 'Mohon tuliskan saran atau ide terlebih dahulu sebelum mengirim.',
      submitError: 'Gagal mengirim masukan saat ini. Silakan coba beberapa saat lagi.',
      successTitle: 'Masukan Berhasil Terkirim!',
      successDesc:
        'Terima kasih sudah membantu kami berkembang. Tim kami akan meninjau masukan Kamu untuk pembaruan berikutnya.',
      closeButton: 'Tutup',
      teamInboxButton: 'Kotak Masuk Tim',
      sendingAs: 'Mengirim sebagai {name} ({email})',
      switchUserBtn: 'Ganti',
    },
    inbox: {
      title: 'Kotak Masuk Saran Pengunjung',
      subtitle:
        'Semua masukan yang dikirim melalui formulir kotak saran tersimpan otomatis di database online.',
      closeLabel: 'Tutup kotak masuk tim',
      signInTitle: 'Masuk dengan Akun Tim',
      signInDesc: 'Hanya akun Google tim yang berwenang yang dapat membaca daftar masukan pengunjung.',
      signInBtn: 'Masuk dengan Google',
      signOutBtn: 'Keluar',
      unauthorizedTitle: 'Akses Dibatasi',
      unauthorizedDesc:
        'Akun {email} belum memiliki izin untuk melihat daftar masukan. Silakan masuk dengan akun tim yang berwenang.',
      filterAll: 'Semua',
      filterNew: 'Baru',
      filterReviewed: 'Ditinjau',
      statusNew: 'Baru',
      statusReviewed: 'Ditinjau',
      markReviewed: 'Tandai Ditinjau',
      deleteItem: 'Hapus',
      emptyList: 'Belum ada masukan di kategori ini.',
      loadingList: 'Memuat daftar masukan...',
      authError: 'Proses masuk gagal atau dibatalkan. Pastikan popup diizinkan lalu coba lagi.',
      popupBlockedError: 'Popup login Google diblokir browser. Izinkan popup di situs ini lalu coba lagi.',
      switchGoogleBtn: 'Ganti Akun Google',
      permissionError: 'Izin membaca data kotak masuk ditolak oleh database untuk akun ini. Silakan ganti ke akun Google tim yang berwenang.',
      permissionErrorWithEmail: 'Izin database ditolak untuk akun Google ({email}). Pastikan memilih akun pribadi/MedRec terverifikasi dan aturan database terbaru sudah terpasang.',
      anonymousSender: 'Pengunjung (nama belum tercatat)',
      suggestionsTab: 'Kotak Saran',
      sessionsTab: 'Pengguna Login',
      sessionsSubtitle: 'Pantau siapa saja yang sedang login di Care-Toon dan deteksi aktivitas login mencurigakan.',
      unauthorizedDomainError: 'Domain situs ini ("{host}") belum terdaftar di Firebase Authentication → Authorized domains. Tambahkan domain ini di Firebase Console agar login Google di link deploy bisa berjalan.',
      unauthorizedEmailError: 'Akun Google yang dipilih ({email}) bukan akun admin terdaftar. Pilih akun pribadi UGM atau akun MedRec.',
      popupClosedError: 'Jendela login Google tertutup sebelum selesai atau diblokir browser. Coba klik sekali lagi atau gunakan Login Halaman Penuh.',
      redirectFallbackBtn: 'Login Halaman Penuh',
      verifyingBtn: 'Memverifikasi...',
    },
    sessionsMonitor: {
      onlineNowCount: 'Sedang Online',
      totalCount: 'Total Sesi',
      suspiciousCount: 'Mencurigakan',
      filterAll: 'Semua',
      filterOnline: 'Online',
      filterSuspicious: 'Mencurigakan',
      searchPlaceholder: 'Cari nama, email, atau perangkat...',
      statusOnline: 'Aktif Sekarang',
      statusIdle: 'Diam / Idle',
      statusSignedOut: 'Sudah Keluar',
      verifiedAdminTag: 'Admin Terverifikasi',
      flagUnverifiedAdminEmail: 'Email admin dipakai tanpa verifikasi Google (waspada penyamaran)',
      flagMultiDevice: 'Aktif bersamaan di {count} perangkat/tab',
      flagNameMismatch: 'Email ini dipakai dengan lebih dari satu nama berbeda',
      flagRapidLogins: 'Login berulang kali terdeteksi dalam 1 jam terakhir',
      loggedInLabel: 'Masuk',
      lastActiveLabel: 'Aktif terakhir',
      justNow: 'Baru saja',
      minutesAgo: '{n} mnt lalu',
      hoursAgo: '{n} jam lalu',
      endSessionBtn: 'Tandai Keluar',
      deleteLogBtn: 'Hapus Log',
      loadingSessions: 'Memuat daftar pengguna yang login...',
      emptySessions: 'Belum ada data login pada filter ini.',
      permissionError: 'Izin melihat daftar pengguna login ditolak. Silakan ganti ke akun Google admin (pribadi atau MedRec).',
      currentDeviceTag: 'Perangkat ini',
    },
    footer: {
      description:
        'Inisiatif edukasi kesehatan masyarakat bergaya kartun untuk membantu keluarga memahami layanan Puskesmas Indonesia dengan nyaman dan jelas.',
      deskTitle: 'Meja Informasi',
      address: 'Jl. Kesehatan Masyarakat No. 12, Kecamatan Harapan Sehat, Indonesia',
      hoursLine1: 'Senin – Kamis: 07.30 – 14.30 WIB',
      hoursLine2: 'Jumat – Sabtu: 07.30 – 12.00 WIB · UGD 24 Jam',
      mascotAlt: 'Maskot PMIK Care-Toon melambai perpisahan dengan hangat',
      goodbyeNote: 'Jaga kesehatan dan sampai jumpa!',
      copyright: '© {year} Care-Toon Panduan Kesehatan Masyarakat. Hak cipta dilindungi.',
      linkAdmin: 'Administrasi',
      linkJkn: 'Panduan JKN',
      linkSafety: 'Keselamatan K3',
      backToTop: 'Kembali ke atas',
      youtubeLabel: 'Tonton video edukasi Care-Toon',
      instagramLabel: 'Halaman Instagram Care-Toon',
      emailLabel: 'Kirim email ke MedRec Project Team',
    },
    progress: {
      label: 'Progres Membaca',
      completedLabel: 'Materi selesai dibaca',
      readTag: 'Sudah dibaca',
      unreadHint: 'Klik setelah membaca',
      countLabel: '{done}/{total} dibaca',
      resetLabel: 'Ulangi progres membaca',
    },
    profile: {
      buttonLabel: 'Buka profil pengguna dan progres belajar {name}',
      title: 'Profil Pengunjung',
      overallProgress: 'Total Progres Membaca',
      allComplete: 'Semua materi selesai dibaca',
      moduleBreakdownTitle: 'Progres per Materi',
      switchAccountBtn: 'Ganti Nama / Email',
      closeLabel: 'Tutup menu profil',
      adminBadge: 'Mode Admin Aktif',
      verifyAdminBtn: 'Verifikasi Admin (Google)',
      exitAdminBtn: 'Keluar Mode Admin',
      adminAuthError: 'Verifikasi Google gagal atau akun belum memiliki izin admin.',
      openMonitorBtn: 'Pantau Pengguna Login',
    },
    mascotFallbackRole: 'Petugas PMIK Care-Toon',
  },
};
