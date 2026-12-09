"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // Navigation
    nav: {
      welcome: 'Welcome',
      about: 'About',
      archive: 'Archive',
      clientAccess: 'Client',
      shop: 'Shop',
      contact: 'Contact',
      login: 'Login',
      register: 'Register',
      account: 'Account',
      logout: 'Logout'
    },
    
    // Welcome Page
    welcome: {
      title: 'ZAK Fine Art',
      subtitle: 'Contemporary Painting & Graphics',
      intro1: 'Welcome to ZAK Fine Art. For over a decade, the studio has dedicated itself to contemporary landscape painting and the realization of graphic works. The focus is on the visual exploration of natural spaces, specific light conditions, and structural reduction.',
      intro2: 'The portfolio includes both unique handcrafted oil originals and selected, high-quality editions.',
      viewGallery: 'About me',
      visitShop: 'Visit Shop',
      featured: 'Featured Artworks'
    },	
    
    // Shop
    shop: {
      title: 'Shop',
      subtitle: 'Purchase original artworks. Each painting is hand-signed and comes with a certificate of authenticity.',
      addToCart: 'Add to Cart',
      buyOn: 'Buy on {platform}',
      priceOnRequest: 'Price on request',
      inquire: 'Enquire',
      inquiryMessage: 'Hello Mr Zak,\n\nI am interested in the painting "{name}" ({size}). Could you tell me the price and shipping options?\n\n',
      notAvailable: 'Not Available',
      reserved: 'Reserved',
      sold: 'Sold',
      soldOut: 'Sold Out',
      all: 'All',
      originals: 'Originals',
      prints: 'Prints',
      offer: 'Offer',
      offerEndsIn: 'Offer ends in',
      onlyLeft: 'Only {n} left',
      onlyLeftOfEdition: 'Only {n} of {total} left'
    },

    // Cart
    cart: { 
      title: 'Shopping Cart', 
      empty: 'Your cart is empty', 
      continueShopping: 'Continue Shopping', 
      subtotal: 'Subtotal', 
      shipping: 'Free insured shipping in Germany and Europe', 
      checkout: 'Proceed to Checkout', 
      remove: 'Remove', 
      processing: 'Processing...' 
    },
    
    // Contact
    contact: { 
      title: 'Contact', 
      getInTouch: 'Get in Touch', 
      email: 'Email', 
      phone: 'Phone', 
      hours: 'Hours', 
      name: 'Name', 
      message: 'Message', 
      sendMessage: 'Send Message', 
      sending: 'Sending...', 
      success: 'Message sent successfully! We\'ll get back to you soon.', 
      yourName: 'Your name', 
      yourEmail: 'your@email.com', 
      yourMessage: 'Your message...' 
    },
    
    // Product Details
    product: { 
      size: 'Size', 
      medium: 'Medium', 
      year: 'Year', 
      category: 'Category', 
      readyToShip: 'Ready to ship in 2-3 business days', 
      insuredShipping: 'Insured shipping', 
      returnPolicy: '14-day return policy', 
      certificate: 'Certificate of authenticity included' 
    },
    
    // NEW: Product Modal
    productModal: {
      enlarge: 'Enlarge',
      available: 'In Stock',
      notAvailable: 'Not Available',
      sold: 'Sold',
      original: 'Original Artwork',
      inclVAT: 'incl. VAT plus shipping',
      insured: 'Insured',
      returns: 'Returns',
      certificate: 'Certificate',
      addToCart: 'Add to Cart',
      added: 'Added',
      technicalDetails: 'Technical Details',
      size: 'Size',
      technique: 'Technique',
      year: 'Year',
      category: 'Category',
      description: 'Description',
      shippingReturns: 'Shipping & Returns',
      certTitle: 'Certificate of Authenticity',
      certText: 'Each artwork comes with a signed certificate of authenticity confirming the origin and authenticity of the piece.',
      shippingTitle: 'Shipping',
      shippingText: 'We ship all artworks carefully packaged and fully insured. Delivery time is 2-3 business days within Germany.',
      shippingDetails: 'Free shipping over €500 | Insured up to €10,000',
      returnsTitle: 'Returns',
      returnsText: 'You have 30 days to examine the artwork. If you\'re not satisfied, you can return it free of charge.',
      paymentTitle: 'Payment Methods',
      paymentMethods: 'Credit Card • PayPal • Amazon Pay • Klarna • Google Pay • Apple Pay',
      freeShipping: 'Free Shipping',
      freeShippingDetail: 'over €500',
      insuredUp: 'Insured',
      insuredDetail: 'up to €10,000',
      originalWith: 'Original with',
      originalDetail: 'Certificate',
      daysReturn: '30 Days',
      returnDetail: 'Returns',
      closeUp: 'Close-up Detail'
    },

    // Product Reviews
    reviews: {
      title: 'Customer Reviews',
      noReviews: 'No reviews yet — be the first to share your thoughts.',
      basedOn: 'Based on {n} review(s)',
      writeReview: 'Write a Review',
      yourName: 'Your Name',
      yourRating: 'Your Rating',
      yourComment: 'Your Comment (optional)',
      submit: 'Submit Review',
      submitting: 'Submitting...',
      thankYou: 'Thank you! Your review will appear after it has been checked.',
      error: 'Something went wrong. Please try again.'
    },

    // Categories
    categories: { 
      all: 'All', 
      landscape: 'Landscape', 
      abstract: 'Abstract', 
      portrait: 'Portrait' 
    },
    
    // Authentication - Login
    auth: {
      login: {
        title: 'Welcome Back',
        subtitle: 'Sign in to your account',
        emailLabel: 'Email Address',
        passwordLabel: 'Password',
        emailPlaceholder: 'john@example.com',
        passwordPlaceholder: '••••••••',
        submitButton: 'Sign In',
        signingIn: 'Signing in...',
        noAccount: 'Don\'t have an account?',
        createOne: 'Create one',
        guestCheckout: 'No account needed to shop',
        continueAsGuest: 'Continue as Guest',
        backToShop: 'Back to Shop'
      },
      
      // Registration
      register: {
        title: 'Create Account',
        subtitle: 'Join ZAK Fine Art community',
        fullNameLabel: 'Full Name',
        fullNamePlaceholder: 'John Doe',
        emailLabel: 'Email Address',
        emailPlaceholder: 'john@example.com',
        passwordLabel: 'Password',
        passwordPlaceholder: '••••••••',
        confirmPasswordLabel: 'Confirm Password',
        passwordHint: 'At least 6 characters',
        submitButton: 'Create Account',
        creating: 'Creating account...',
        haveAccount: 'Already have an account?',
        signIn: 'Sign in',
        guestNote: 'No account needed? You can checkout as a guest anytime.',
        benefitsTitle: 'Benefits of creating an account:',
        benefits: {
          trackOrders: 'Track your orders',
          saveFavorites: 'Save your favorite artworks',
          earlyAccess: 'Early access to new collections',
          newsletter: 'Exclusive newsletter updates'
        },
        successTitle: 'Welcome to ZAK Fine Art!',
        successMessage: 'Your account has been created successfully.',
        redirecting: 'Redirecting to your account...'
      },
      
      // Account Page
      account: {
        title: 'Welcome back',
        subtitle: 'Manage your account and explore your art journey',
        profile: 'Profile',
        orders: 'Orders',
        favorites: 'Favorites',
        newsletter: 'Newsletter',
        signOut: 'Sign Out',
        accountInfo: 'Account Information',
        fullNameLabel: 'Full Name',
        emailLabel: 'Email Address',
        memberSince: 'Member Since',
        notSet: 'Not set',
        benefitsTitle: 'Your Membership Benefits',
        benefits: {
          earlyAccess: 'Early Access',
          earlyAccessDesc: 'First to see new collections',
          orderTracking: 'Order Tracking',
          orderTrackingDesc: 'Follow your purchases',
          newsletter: 'Exclusive Newsletter',
          newsletterDesc: 'Artist stories & updates',
          saveFavorites: 'Save Favorites',
          saveFavoritesDesc: 'Build your wishlist'
        },
        comingSoon: 'Coming Soon',
        comingSoonMessage: 'Order history, favorites management, and personalized recommendations are on the way!',
        soon: 'Soon',
        myFavorites: 'My Favorites',
        noFavorites: 'No Favorites',
        noFavoritesDesc: "You haven't added any artworks to your favorites yet.",
        discoverArtworks: 'Discover Artworks',
        noImage: 'No Image',
        viewArtwork: 'View',
        orderHistory: 'Order History',
        subscribeNow: 'Subscribe now →',
        deleteAccount: 'Delete Account',
        deleteAccountDesc: 'Permanently remove your account and all data',
        deleteConfirmTitle: 'Delete Account',
        deleteConfirmText: 'Are you sure you want to delete your account? This action cannot be undone. All your data, including favorites, will be permanently removed.',
        deleteConfirmOrders: 'Your orders will remain on record for tax purposes.',
        cancel: 'Cancel',
        deleting: 'Deleting...'
      },
      
      // ✅ NEU: E-Mail-Bestätigung
      verifyEmail: {
        title: 'Verify Your Email',
        subtitle: 'We have sent you an email',
        description: 'Please check your inbox and click on the confirmation link in the email.',
        nextSteps: 'Next Steps:',
        step1: 'Open your email inbox',
        step2: 'Find the email from ZAK Fine Art',
        step3: 'Click on the confirmation link',
        step4: 'You will be automatically redirected',
        noEmail: 'Didn\'t receive an email?',
        emailResent: 'Email has been sent again!',
        resending: 'Sending...',
        resendButton: 'Resend Email',
        checkSpam: 'Also check your spam folder',
        supportText: 'If you have problems, contact us at',
        backToLogin: 'Back to Login'
      },
      
      // Error Messages
      errors: {
        loginFailed: 'Login failed. Please check your credentials.',
        passwordMismatch: 'Passwords don\'t match',
        passwordTooShort: 'Password must be at least 6 characters',
        registrationFailed: 'Registration failed. Please try again.',
        emailNotConfirmed: 'Email not confirmed. Please check your inbox.',
        genericError: 'An error occurred. Please try again.',
        emailAlreadyExists: 'This email address is already registered. Please log in or reset your password.',
        invalidCredentials: 'Invalid credentials. Please check your email and password.',
        weakPassword: 'Password is too weak. Use at least 6 characters.',
        invalidEmail: 'Invalid email address.'
      }
    },
    
    // Content Pages (News, Stories, Press, Private)
    content: {
      news: {
        title: 'News',
        emoji: '📰',
        description: 'Latest updates and announcements'
      },
      stories: {
        title: 'Stories',
        emoji: '📖',
        description: 'Behind the scenes and artist stories'
      },
      press: {
        title: 'Press',
        emoji: '📢',
        description: 'Press releases and media coverage'
      },
      private: {
        title: 'Private',
        emoji: '🔒',
        description: 'Personal reflections and thoughts'
      },
      noArticles: 'No published articles yet.',
      readMore: 'Read more',
      backTo: 'Back to',
      moreFrom: 'More from',
      by: 'by'
    },
    
    // Common/Global
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
      update: 'Update',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      search: 'Search',
      filter: 'Filter',
      sortBy: 'Sort by',
      viewAll: 'View All',
      learnMore: 'Learn More',
      yes: 'Yes',
      no: 'No',
      confirm: 'Confirm'
    },
    // Newsletter Page
    newsletter: {
      title: 'Stay Inspired',
      subtitle: 'Exclusive benefits, trends, and news direct to your inbox.',
      whatToExpect: 'What to expect',
      catPaintings: 'New Collections & Paintings',
      catPaintingsDesc: 'First access to new artworks, limited editions, and exclusive previews.',
      catArtWingman: 'ArtWingman & AI Insights',
      catArtWingmanDesc: 'Behind the scenes of AI-powered art tools and creative tech.',
      joinList: 'Join the list',
      noSpam: 'No spam. Unsubscribe anytime.',
      emailPlaceholder: 'your@email.com',
      interestedIn: "I'm interested in",
      subscribe: 'Subscribe',
      subscribing: 'Subscribing...',
      success: 'Welcome aboard! Check your inbox.',
      alreadySubscribed: "You're already subscribed!",
      error: 'Something went wrong. Try again.',
      networkError: 'Network error. Please try again.',
      rateLimited: 'A confirmation email was already sent recently. Please check your inbox or try again in a few minutes.',
      notConfigured: 'Newsletter not available',
      backToShop: 'Back to Shop',
      backToHome: 'Back to homepage',
      consentPre: 'I would like to receive the newsletter and agree to the ',
      consentLink: 'privacy policy',
      consentPost: '. I can withdraw my consent at any time.',
      confirmPendingMessage: 'Almost there! Please check your inbox and confirm your subscription.',
      confirmedTitle: 'Subscription confirmed',
      confirmedMessage: "You're all set — welcome to the ZAK Fine Art newsletter. Please check your inbox for a welcome email.",
      confirmedInvalidTitle: 'Link expired',
      confirmedInvalidMessage: 'This confirmation link is invalid or has expired. Please sign up again.',
      confirmedErrorTitle: 'Something went wrong',
      confirmedErrorMessage: 'We could not confirm your subscription. Please try again later.',
      unsubscribedTitle: "You've been unsubscribed",
      unsubscribedMessage: "You won't receive the ZAK Fine Art newsletter anymore. You're welcome to sign up again anytime.",
      unsubscribedInvalidTitle: 'Link invalid',
      unsubscribedInvalidMessage: 'This unsubscribe link is invalid. Please contact us if you still want to be removed from the list.',
      unsubscribeConfirmTitle: 'Unsubscribe from the newsletter?',
      unsubscribeConfirmMessage: "We're sorry to see you go. Click the button below to confirm you no longer want to receive the ZAK Fine Art newsletter.",
      unsubscribeButton: 'Yes, unsubscribe',
      frequencyAndRetention: 'Sent approx. 1–2 times a month. Your data is stored until you unsubscribe.'
    },
    
    // Footer
    footer: { 
      about: 'Contemporary oil paintings by Manfred Zak. Original artwork, prints and commissions.', 
      customerService: 'Customer service',
      shipping: 'Shipping & delivery',
      returns: 'Returns & refunds',
      payment: 'Payment methods',
      faq: 'FAQ',
      legal: 'Legal',
      imprint: 'Imprint',
      privacy: 'Privacy policy',
      terms: 'Terms & conditions',
      widerruf: 'Right of withdrawal',
      cookies: 'Cookie policy',
      contactTitle: 'Contact',
      monFri: 'Mon-Fri: 10am-6pm', 
      rights: '© 2026 ZAK Fine Art. All rights reserved.'
    },

    // Footer Extension
    footerExtension: {
      service: 'Service',
      securePayment: 'Secure payment',
      reliableShipping: 'Reliable shipping',
      customerService: 'Customer service',
      contact: 'Contact',
      faq: 'Frequently Asked Questions',
      paymentDescription: 'All payments are processed securely through Stripe, a leading provider of encrypted payment infrastructure. Depending on your preference, you can pay by credit card, Apple Pay, PayPal, or Klarna — all handled within Stripe\'s secure checkout.',
      shippingDescription: 'We ship within Germany via DHL and Hermes, and internationally via UPS — every artwork carefully packaged and fully insured up to €10,000. Delivery takes 2-3 business days domestically. Free shipping on orders over €500.',
      returnLabel: 'Return Label',
      returnLabelText: '30 days to return an artwork, free of charge — just request your prepaid return label.',
      safe: 'Safe',
      ssl: 'SSL',
      safeShopping: 'Safe shopping',
      sslEncrypted: 'SSL encrypted'
    }
  },
  
  de: {
    // Navigation
    nav: {
      welcome: 'Willkommen',
      about: 'Vita',
      archive: 'Archiv',
      clientAccess: 'Kunden',
      shop: 'Shop',
      contact: 'Kontakt',
      login: 'Anmelden',
      register: 'Registrieren',
      account: 'Konto',
      logout: 'Abmelden'
    },
    
    // Welcome Page
    welcome: {
      title: 'ZAK Fine Art',
      subtitle: 'Zeitgenössische Malerei & Grafik',
      intro1: 'Willkommen bei ZAK Fine Art. Das Atelier widmet sich seit über einem Jahrzehnt der zeitgenössischen Landschaftsmalerei und der Realisation grafischer Arbeiten. Im Zentrum des Schaffens steht die visuelle Auseinandersetzung mit Naturräumen, spezifischen Lichtverhältnissen und struktureller Reduktion.',
      intro2: 'Das Portfolio umfasst sowohl unikal handgefertigte Originale in Öl als auch ausgewählte, hochwertige Editionen.',
      viewGallery: 'Über mich',
      visitShop: 'Zum Shop',
      featured: 'Ausgewählte Kunstwerke'
    },
    
    // Shop
    shop: {
      title: 'Shop',
      subtitle: 'Kaufen Sie Originalkunstwerke. Jedes Gemälde ist handsigniert und kommt mit einem Echtheitszertifikat.',
      addToCart: 'In den Warenkorb',
      buyOn: 'Kaufen bei {platform}',
      priceOnRequest: 'Preis auf Anfrage',
      inquire: 'Anfrage stellen',
      inquiryMessage: 'Hallo Herr Zak,\n\nich interessiere mich für das Bild „{name}“ ({size}). Können Sie mir Preis und Versandmöglichkeiten nennen?\n\n',
      notAvailable: 'Nicht verfügbar',
      reserved: 'Reserviert',
      sold: 'Verkauft',
      soldOut: 'Ausverkauft',
      all: 'Alle',
      originals: 'Originale',
      prints: 'Prints',
      offer: 'Angebot',
      offerEndsIn: 'Angebot endet in',
      onlyLeft: 'Nur noch {n} verfügbar',
      onlyLeftOfEdition: 'Nur noch {n} von {total} verfügbar'
    },

    // Cart
    cart: { 
      title: 'Warenkorb', 
      empty: 'Ihr Warenkorb ist leer', 
      continueShopping: 'Weiter einkaufen', 
      subtotal: 'Zwischensumme', 
      shipping: 'Kostenloser versicherter Versand in Deutschland und Europa', 
      checkout: 'Zur Kasse', 
      remove: 'Entfernen', 
      processing: 'Verarbeitung...' 
    },
    
    // Contact
    contact: { 
      title: 'Kontakt', 
      getInTouch: 'Kontaktieren Sie uns', 
      email: 'E-Mail', 
      phone: 'Telefon', 
      hours: 'Öffnungszeiten', 
      name: 'Name', 
      message: 'Nachricht', 
      sendMessage: 'Nachricht senden', 
      sending: 'Wird gesendet...', 
      success: 'Nachricht erfolgreich gesendet! Wir melden uns bald bei Ihnen.', 
      yourName: 'Ihr Name', 
      yourEmail: 'ihre@email.de', 
      yourMessage: 'Ihre Nachricht...' 
    },
    
    // Product Details
    product: { 
      size: 'Größe', 
      medium: 'Medium', 
      year: 'Jahr', 
      category: 'Kategorie', 
      readyToShip: 'Versandbereit in 2-3 Werktagen', 
      insuredShipping: 'Versicherter Versand', 
      returnPolicy: '14-Tage Rückgaberecht', 
      certificate: 'Echtheitszertifikat inklusive' 
    },
    
    // NEW: Product Modal
    productModal: {
      enlarge: 'Vergrößern',
      available: 'Sofort lieferbar',
      notAvailable: 'Nicht verfügbar',
      sold: 'Verkauft',
      original: 'Original Unikat',
      inclVAT: 'inkl. MwSt. zzgl. Versand',
      insured: 'Versichert',
      returns: 'Rückgabe',
      certificate: 'Zertifikat',
      addToCart: 'In den Warenkorb',
      added: 'Hinzugefügt',
      technicalDetails: 'Technische Details',
      size: 'Größe',
      technique: 'Technik',
      year: 'Jahr',
      category: 'Kategorie',
      description: 'Beschreibung',
      shippingReturns: 'Versand & Rückgabe',
      certTitle: 'Echtheitszertifikat',
      certText: 'Jedes Werk wird mit einem signierten Echtheitszertifikat geliefert, das die Authentizität und Herkunft des Kunstwerks bestätigt.',
      shippingTitle: 'Versand',
      shippingText: 'Wir versenden alle Werke sorgfältig verpackt und vollständig versichert. Die Lieferzeit beträgt 2-3 Werktage innerhalb Deutschlands.',
      shippingDetails: 'Kostenloser Versand ab €500 | Versichert bis €10.000',
      returnsTitle: 'Rückgabe',
      returnsText: 'Sie haben 30 Tage Zeit, das Werk in Ruhe zu prüfen. Bei Nichtgefallen können Sie es kostenfrei zurücksenden.',
      paymentTitle: 'Zahlungsmethoden',
      paymentMethods: 'Kreditkarte • PayPal • Amazon Pay • Klarna • Google Pay • Apple Pay',
      freeShipping: 'Kostenloser',
      freeShippingDetail: 'Versand ab €500',
      insuredUp: 'Versichert',
      insuredDetail: 'bis €10.000',
      originalWith: 'Original mit',
      originalDetail: 'Zertifikat',
      daysReturn: '30 Tage',
      returnDetail: 'Rückgabe',
      closeUp: 'Nahaufnahme'
    },

    // Product Reviews
    reviews: {
      title: 'Kundenbewertungen',
      noReviews: 'Noch keine Bewertungen — sei der/die Erste.',
      basedOn: 'Basierend auf {n} Bewertung(en)',
      writeReview: 'Bewertung schreiben',
      yourName: 'Dein Name',
      yourRating: 'Deine Bewertung',
      yourComment: 'Dein Kommentar (optional)',
      submit: 'Bewertung absenden',
      submitting: 'Wird gesendet...',
      thankYou: 'Danke! Deine Bewertung erscheint nach Prüfung.',
      error: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.'
    },

    // Categories
    categories: { 
      all: 'Alle', 
      landscape: 'Landschaft', 
      abstract: 'Abstrakt', 
      portrait: 'Portrait' 
    },
    
    // Authentication - Login
    auth: {
      login: {
        title: 'Willkommen zurück',
        subtitle: 'Melden Sie sich in Ihrem Konto an',
        emailLabel: 'E-Mail-Adresse',
        passwordLabel: 'Passwort',
        emailPlaceholder: 'max@beispiel.de',
        passwordPlaceholder: '••••••••',
        submitButton: 'Anmelden',
        signingIn: 'Wird angemeldet...',
        noAccount: 'Noch kein Konto?',
        createOne: 'Konto erstellen',
        guestCheckout: 'Kein Konto nötig zum Einkaufen',
        continueAsGuest: 'Als Gast fortfahren',
        backToShop: 'Zurück zum Shop'
      },
      
      // Registration
      register: {
        title: 'Konto erstellen',
        subtitle: 'Werden Sie Teil der ZAK Fine Art Community',
        fullNameLabel: 'Vollständiger Name',
        fullNamePlaceholder: 'Max Mustermann',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'max@beispiel.de',
        passwordLabel: 'Passwort',
        passwordPlaceholder: '••••••••',
        confirmPasswordLabel: 'Passwort bestätigen',
        passwordHint: 'Mindestens 6 Zeichen',
        submitButton: 'Konto erstellen',
        creating: 'Konto wird erstellt...',
        haveAccount: 'Bereits ein Konto?',
        signIn: 'Anmelden',
        guestNote: 'Kein Konto nötig? Sie können jederzeit als Gast zur Kasse gehen.',
        benefitsTitle: 'Vorteile eines Kontos:',
        benefits: {
          trackOrders: 'Bestellungen verfolgen',
          saveFavorites: 'Lieblingskunstwerke speichern',
          earlyAccess: 'Früher Zugang zu neuen Kollektionen',
          newsletter: 'Exklusive Newsletter-Updates'
        },
        successTitle: 'Willkommen bei ZAK Fine Art!',
        successMessage: 'Ihr Konto wurde erfolgreich erstellt.',
        redirecting: 'Weiterleitung zu Ihrem Konto...'
      },
      
      // Account Page
      account: {
        title: 'Willkommen zurück',
        subtitle: 'Verwalten Sie Ihr Konto und entdecken Sie Ihre Kunstreise',
        profile: 'Profil',
        orders: 'Bestellungen',
        favorites: 'Favoriten',
        newsletter: 'Newsletter',
        signOut: 'Abmelden',
        accountInfo: 'Kontoinformationen',
        fullNameLabel: 'Vollständiger Name',
        emailLabel: 'E-Mail-Adresse',
        memberSince: 'Mitglied seit',
        notSet: 'Nicht festgelegt',
        benefitsTitle: 'Ihre Mitgliedsvorteile',
        benefits: {
          earlyAccess: 'Früher Zugang',
          earlyAccessDesc: 'Erste, die neue Kollektionen sehen',
          orderTracking: 'Bestellverfolgung',
          orderTrackingDesc: 'Verfolgen Sie Ihre Käufe',
          newsletter: 'Exklusiver Newsletter',
          newsletterDesc: 'Künstlergeschichten & Updates',
          saveFavorites: 'Favoriten speichern',
          saveFavoritesDesc: 'Erstellen Sie Ihre Wunschliste'
        },
        comingSoon: 'Demnächst verfügbar',
        comingSoonMessage: 'Bestellhistorie, Favoritenverwaltung und personalisierte Empfehlungen folgen in Kürze!',
        soon: 'Bald',
        myFavorites: 'Meine Favoriten',
        noFavorites: 'Keine Favoriten',
        noFavoritesDesc: 'Sie haben noch keine Kunstwerke zu Ihren Favoriten hinzugefügt.',
        discoverArtworks: 'Kunstwerke entdecken',
        noImage: 'Kein Bild',
        viewArtwork: 'Ansehen',
        orderHistory: 'Bestellungen',
        subscribeNow: 'Jetzt abonnieren →',
        deleteAccount: 'Account löschen',
        deleteAccountDesc: 'Account und alle Daten dauerhaft löschen',
        deleteConfirmTitle: 'Account löschen',
        deleteConfirmText: 'Sind Sie sicher? Ihr Account und alle Daten werden dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.',
        deleteConfirmOrders: 'Ihre Bestellungen bleiben aus steuerlichen Gründen erhalten.',
        cancel: 'Abbrechen',
        deleting: 'Wird gelöscht...'
      },
      
      // ✅ NEU: E-Mail-Bestätigung
      verifyEmail: {
        title: 'E-Mail bestätigen',
        subtitle: 'Wir haben Ihnen eine E-Mail gesendet',
        description: 'Bitte prüfen Sie Ihr Postfach und klicken Sie auf den Bestätigungslink in der E-Mail.',
        nextSteps: 'Nächste Schritte:',
        step1: 'Öffnen Sie Ihr E-Mail-Postfach',
        step2: 'Finden Sie die E-Mail von ZAK Fine Art',
        step3: 'Klicken Sie auf den Bestätigungslink',
        step4: 'Sie werden automatisch weitergeleitet',
        noEmail: 'Keine E-Mail erhalten?',
        emailResent: 'E-Mail wurde erneut gesendet!',
        resending: 'Wird gesendet...',
        resendButton: 'E-Mail erneut senden',
        checkSpam: 'Prüfen Sie auch Ihren Spam-Ordner',
        supportText: 'Bei Problemen kontaktieren Sie uns unter',
        backToLogin: 'Zurück zur Anmeldung'
      },
      
      // Error Messages
      errors: {
        loginFailed: 'Anmeldung fehlgeschlagen. Bitte überprüfen Sie Ihre Zugangsdaten.',
        passwordMismatch: 'Passwörter stimmen nicht überein',
        passwordTooShort: 'Passwort muss mindestens 6 Zeichen lang sein',
        registrationFailed: 'Registrierung fehlgeschlagen. Bitte versuchen Sie es erneut.',
        emailNotConfirmed: 'E-Mail nicht bestätigt. Bitte prüfen Sie Ihr Postfach.',
        genericError: 'Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.',
        emailAlreadyExists: 'Diese E-Mail-Adresse ist bereits registriert. Bitte melden Sie sich an oder setzen Sie Ihr Passwort zurück.',
        invalidCredentials: 'Ungültige Anmeldedaten. Bitte überprüfen Sie E-Mail und Passwort.',
        weakPassword: 'Passwort ist zu schwach. Verwenden Sie mindestens 6 Zeichen.',
        invalidEmail: 'Ungültige E-Mail-Adresse.'
      }
    },
    
    // Content Pages (News, Stories, Press, Private)
    content: {
      news: {
        title: 'Neuigkeiten',
        emoji: '📰',
        description: 'Aktuelle Updates und Ankündigungen'
      },
      stories: {
        title: 'Geschichten',
        emoji: '📖',
        description: 'Hinter den Kulissen und Künstlergeschichten'
      },
      press: {
        title: 'Presse',
        emoji: '📢',
        description: 'Pressemitteilungen und Medienberichterstattung'
      },
      private: {
        title: 'Privat',
        emoji: '🔒',
        description: 'Persönliche Reflexionen und Gedanken'
      },
      noArticles: 'Noch keine veröffentlichten Artikel.',
      readMore: 'Weiterlesen',
      backTo: 'Zurück zu',
      moreFrom: 'Mehr von',
      by: 'von'
    },
    
    // Common/Global
    common: {
      loading: 'Lädt...',
      error: 'Fehler',
      success: 'Erfolg',
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      create: 'Erstellen',
      update: 'Aktualisieren',
      close: 'Schließen',
      back: 'Zurück',
      next: 'Weiter',
      previous: 'Zurück',
      search: 'Suchen',
      filter: 'Filtern',
      sortBy: 'Sortieren nach',
      viewAll: 'Alle anzeigen',
      learnMore: 'Mehr erfahren',
      yes: 'Ja',
      no: 'Nein',
      confirm: 'Bestätigen'
    },
    // Newsletter Page
    newsletter: {
      title: 'Immer inspiriert bleiben',
      subtitle: 'Exklusive Vorteile, Trends und Neuigkeiten direkt in Ihr Postfach.',
      whatToExpect: 'Was Sie erwartet',
      catPaintings: 'Neue Kollektionen & Gemälde',
      catPaintingsDesc: 'Erster Zugang zu neuen Kunstwerken, Limited Editions und exklusiven Vorschauen.',
      catArtWingman: 'ArtWingman & KI-Einblicke',
      catArtWingmanDesc: 'Hinter den Kulissen von KI-gestützten Kunstwerkzeugen und kreativer Technologie.',
      joinList: 'Jetzt anmelden',
      noSpam: 'Kein Spam. Jederzeit kündbar.',
      emailPlaceholder: 'ihre@email.de',
      interestedIn: 'Ich interessiere mich für',
      subscribe: 'Abonnieren',
      subscribing: 'Wird abonniert...',
      success: 'Willkommen! Prüfen Sie Ihr Postfach.',
      alreadySubscribed: 'Sie sind bereits angemeldet!',
      error: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.',
      networkError: 'Netzwerkfehler. Bitte versuchen Sie es erneut.',
      rateLimited: 'Es wurde bereits kürzlich eine Bestätigungsmail verschickt. Bitte prüfen Sie Ihr Postfach oder versuchen Sie es in ein paar Minuten erneut.',
      notConfigured: 'Newsletter nicht verfügbar',
      backToShop: 'Zurück zum Shop',
      backToHome: 'Zurück zur Startseite',
      consentPre: 'Ich möchte den Newsletter erhalten und stimme der ',
      consentLink: 'Datenschutzerklärung',
      consentPost: ' zu. Ich kann meine Einwilligung jederzeit widerrufen.',
      confirmPendingMessage: 'Fast geschafft! Bitte prüfen Sie Ihr Postfach und bestätigen Sie Ihre Anmeldung.',
      confirmedTitle: 'Anmeldung bestätigt',
      confirmedMessage: 'Alles erledigt — willkommen beim ZAK Fine Art Newsletter. Bitte prüfen Sie Ihr Postfach auf die Willkommens-E-Mail.',
      confirmedInvalidTitle: 'Link abgelaufen',
      confirmedInvalidMessage: 'Dieser Bestätigungslink ist ungültig oder abgelaufen. Bitte melden Sie sich erneut an.',
      confirmedErrorTitle: 'Etwas ist schiefgelaufen',
      confirmedErrorMessage: 'Ihre Anmeldung konnte nicht bestätigt werden. Bitte versuchen Sie es später erneut.',
      unsubscribedTitle: 'Sie wurden abgemeldet',
      unsubscribedMessage: 'Sie erhalten den ZAK Fine Art Newsletter nicht mehr. Sie können sich jederzeit wieder anmelden.',
      unsubscribedInvalidTitle: 'Link ungültig',
      unsubscribedInvalidMessage: 'Dieser Abmeldelink ist ungültig. Bitte kontaktieren Sie uns, falls Sie weiterhin von der Liste entfernt werden möchten.',
      unsubscribeConfirmTitle: 'Newsletter abbestellen?',
      unsubscribeConfirmMessage: 'Schade, dass Sie gehen. Klicken Sie auf den Button unten, um zu bestätigen, dass Sie den ZAK Fine Art Newsletter nicht mehr erhalten möchten.',
      unsubscribeButton: 'Ja, abbestellen',
      frequencyAndRetention: 'Versand ca. 1–2x im Monat. Ihre Daten werden gespeichert, bis Sie sich abmelden.'
    },
    
    // Footer
    footer: { 
      about: 'Zeitgenössische Ölgemälde von Manfred Zak. Originalkunst, Drucke und Auftragsarbeiten.', 
      customerService: 'Kundenservice', 
      shipping: 'Versand & Lieferung', 
      returns: 'Rücksendungen & Erstattungen', 
      payment: 'Zahlungsmethoden', 
      faq: 'FAQ', 
      legal: 'Rechtliches', 
      imprint: 'Impressum', 
      privacy: 'Datenschutz', 
      terms: 'AGB', 
      widerruf: 'Widerrufsbelehrung', 
      cookies: 'Cookie-Richtlinie', 
      contactTitle: 'Kontakt', 
      monFri: 'Mo-Fr: 10-18 Uhr', 
      rights: '© 2026 ZAK Fine Art. Alle Rechte vorbehalten.'
    },

    // Footer Extension
    footerExtension: {
      service: 'Service',
      securePayment: 'Sichere Zahlung',
      reliableShipping: 'Zuverlässiger Versand',
      customerService: 'Kundenservice',
      contact: 'Kontakt',
      faq: 'Häufige Fragen',
      paymentDescription: 'Alle Zahlungen werden sicher über Stripe abgewickelt, einen führenden Anbieter für verschlüsselte Zahlungsinfrastruktur. Je nach Wunsch kannst du per Kreditkarte, Apple Pay, PayPal oder Klarna bezahlen — alles innerhalb der sicheren Stripe-Checkout-Umgebung.',
      shippingDescription: 'Innerhalb Deutschlands versenden wir mit DHL und Hermes, international mit UPS — jedes Kunstwerk sorgfältig verpackt und bis €10.000 versichert. Die Lieferzeit beträgt 2-3 Werktage innerhalb Deutschlands. Kostenloser Versand ab €500.',
      returnLabel: 'Retourenlabel',
      returnLabelText: '30 Tage Zeit für die Rückgabe eines Kunstwerks, kostenfrei — fordere einfach dein vorfrankiertes Retourenlabel an.',
      safe: 'Sicher',
      ssl: 'SSL',
      safeShopping: 'Sicher einkaufen',
      sslEncrypted: 'SSL verschlüsselt'
    }
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en'); // English until the visitor's language is known

  // After the first render: a language the visitor chose before wins,
  // otherwise follow the browser language (German browsers start in German).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('zak-language');
      if (saved === 'de' || saved === 'en') {
        setLanguage(saved);
      } else if ((navigator.language || '').toLowerCase().startsWith('de')) {
        setLanguage('de');
      }
    } catch (e) {
      // storage blocked: stay with the default
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => {
      const next = prev === 'en' ? 'de' : 'en';
      try { window.localStorage.setItem('zak-language', next); } catch (e) { /* ignore */ }
      return next;
    });
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}