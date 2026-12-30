const en = {
  navbar: {
    home: "Home",
    about: "About",
    skills: "Technology",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
  },

  hero: {
    greeting: "Hello, I'm",
    description:
      "I am passionate about web development, exploring new technologies, and continuously improving my skills to build responsive, functional, and user-friendly websites.",
    contactButton: "Let's Talk",
    cvButton: "View CV",
  },
  about: {
    title: "About Me",
    about: "Information Systems Graduate & IT Enthusiast.",
    description1:
      "I am passionate about web development, particularly frontend development. I enjoy learning new things, especially in the field of technology.",
    description2:
      "I graduated in Information Systems from ITB STIKOM Bali (2021–2025), where my main focus included business processes, IT management, and the technical aspects of system development.",
  },
  skills: {
    title: "Some Tools I Use",
    description: "Tools & Technologies I Use.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Projects I've worked on.",
    description:
      "Several projects, especially websites, that I have built and developed using various web technologies.",
    viewProject: "View Project",
    detail: {
      backButton: "Back to Projects",
      eyebrow: "Project",
      liveButton: "Visit Live Website",
      overviewTitle: "Project Overview",
      roleTitle: "My Role",
      featuresTitle: "Features",
      technologiesTitle: "Technologies",
    },
    items: {
      "ar-trail-hike": {
        description:
          "A personal landing page website showcasing hiking and trail running activities.",
        overview:
          "AR Trail & Hike is a landing page website created to display information about hiking and trail running activities.",
        role: [
          "Designed the website layout and developed a responsive frontend for various devices.",
          "Deployed the website",
          "Updated and pushed changes to the GitHub repository",
        ],
        features: [
          "Responsive design",
          "Hiking activity information (summits)",
          "Gallery",
          "Contact section",
        ],
      },
      "bcic-website": {
        description:
          "A company profile website equipped with a CMS for content management.",
        overview:
          "A company profile website with a CMS to help manage various website contents.",
        role: [
          "Developed and maintained website and CMS features.",
          "Added features to display data such as Public Information (frontend)",
          "Updated CMS features for Public Information management",
          "Migrated data into the database",
          "Added several menu items to the Navbar",
          "Pushed feature updates to the vendor repository using Git",
        ],
        features: ["CMS", "Public Information", "Tenant"],
      },
      nanoscapes_web: {
        description:
          "A final thesis project consisting of a landing page website, a POS system for the owner, and report summaries for the Admin (via an Admin dashboard). Equipped with a CMS to manage product data displayed on the landing page.",
        overview:
          "A website featuring a POS system and product management for the owner, an Admin dashboard for product management and report summaries, and a landing page.",
        role: [
          "Designed the system using ERD, DFD (Data Flow Diagram), and Figma for UI design.",
          "Implemented the system design into code.",
          "Migrated data into the database",
          "Tested each feature to ensure alignment with the design",
          "Analyzed errors and bugs that occurred",
        ],
        features: [
          "Admin Dashboard",
          "POS System",
          "Product data management",
          "Daily, Weekly, and Monthly Reports",
          "Transaction History",
        ],
      },
      "redesignweb-bpifk": {
        description:
          "A redesign project for several pages of the BPIFK website to serve as a reference for future development.",
        overview:
          "A redesign project for several pages of the BPIFK website using Figma, created as a reference for future website development.",
        role: [
          "Defined the frames, icons, and design prototypes",
          "Collected assets such as images, logos, and descriptions",
          "Designed the layout and frames, including scroll and hover effects",
        ],
        features: ["Responsive design"],
      },
    },
  },
  experience: {
    label: "Experience",
    heading: "My Experience",
    description:
      "Some of my professional experiences during and after completing my education.",
    more: "Read More",
    less: "Show Less",

    items: [
      {
        startDate: "2025-12",
        endDate: "2026-06",
        title: "Computer Administration Intern (Maganghub Kemnaker)",
        company: "Balai Pemberdayaan Industri Fesyen dan Kriya (BPIFK)",
        description: [
          "Developed and maintained websites using Laravel, PHP, and MySQL.",
          "Deployed new features to the Git repository provided by the website vendor.",
          "Redesigned the BPIFK website interface using Figma.",
          "Analyzed website features of other work units under the Ministry of Industry.",
          "Performed maintenance on office equipment such as printers and computers.",
          "Supported daily office operations.",
        ],
      },
      {
        startDate: "2024-02",
        endDate: "2024-05",
        title: "DISKOMINFO Intern",
        company: "Dinas Komunikasi dan Informatika Kabupaten Badung",
        description: [
          "Managed content for the Badung Regency Government website.",
          "Covered activities organized by other government agencies in Badung Regency.",
          "Edited event documentation photos using Photoshop.",
          "Created activity press releases.",
          "Backed up content upload reports using Google Spreadsheet.",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "CONTACT",
    title: "Let's Connect",
    description:
      "I'm always open to feedback, discussing projects, creative ideas, or opportunities to collaborate.",
    info: {
      emailLabel: "Email",
      phoneLabel: "Phone / WhatsApp",
      locationLabel: "Location",
      locationValue: "Bongkasa, Abiansemal, Badung, Bali, Indonesia",
    },
    form: {
      heading: "Send a Message",
      fields: {
        name: {
          label: "Name",
          placeholder: "Enter your name",
        },
        email: {
          label: "Email",
          placeholder: "your@email.com",
        },
        message: {
          label: "Message",
          placeholder: "Enter your message...",
        },
      },
      submit: {
        idle: "Send Message",
        loading: "Sending...",
      },
      errors: {
        nameRequired: "Name is required.",
        emailRequired: "Email is required.",
        emailInvalid: "Please enter a valid email!",
        messageRequired: "Message is required.",
      },
      status: {
        success: "Message sent successfully!",
        sendFailed: "Failed to send message!",
        unknownError: "Something went wrong.",
      },
    },
  },
  footer: {
    home: "Home",
    about: "About",
    skills: "Technology",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
  },
};

export default en;
