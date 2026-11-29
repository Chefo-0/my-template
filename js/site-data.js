const siteData = {
  settings: {
    sections: {
      hero: true,
      about: true,
      services: true,
      portfolio: true,
      testimonials: true,
      pricing: true,
      faq: true,
      cta: true,
      contact: true,
    },
  },
  site: {
    name: "NovaTech",
    title: "NovaTech | Digital Agency",
    description: "We build modern digital experiences",
    logo: {
      type: "text",
      text: "NovaTech",
      image: "assets/images/logo.png",
      alt: "NovaTech Logo",
    },
    ogTitle: "NovaTech | Digital Agency",
    ogDescription: "We build modern digital experiences",
    ogImage: "assets/images/og-image.jpg",
    language: "en",
  },
  theme: {
    default: "light",
    allowToggle: true,
    storageKey: "novatech-theme",

    colors: {
      primary: "#0b1833",
      primaryDark: "#071125",
      primaryLight: "#14284d",
      secondary: "#c9a45c",
      secondaryLight: "#dfc27d",
      background: "#f7f8fa",
      surface: "#ffffff",
      surfaceMuted: "#f1f3f6",
      text: "#172033",
      textMuted: "#667085",
      border: "#e4e7ec",
      borderStrong: "#cbd1da",
    },
    typography: {
      fontFamily: '"Inter", sans-serif',
      baseFontSize: "16px",
      lineHeight: 1.6,
    },
  },
  hero: {
    eyebrow: "NovaTech",

    title: "We build modern digital experiences.",
    description:
      "Modern digital solutions designed to take your business to the next level.",

    primaryButton: {
      text: "Explore Services",
      link: "#services",
    },

    secondaryButton: {
      text: "Contact Us",
      link: "#contact",
    },

    image: {
      src: "assets/images/hero.jpg",
      alt: "Digital solutions",
    },
  },
  about: {
    eyebrow: "About Us",

    title: "We Turn Ideas Into Digital Products.",

    description:
      "We combine strategy, design, and technology to create meaningful digital experiences.",

    image: {
      src: "assets/images/about.jpg",
      alt: "Our team working together",
    },

    content: {
      title: "Built For Modern Businesses",

      description:
        "Our approach focuses on performance, usability, and modern digital design.",
    },

    button: {
      text: "Learn More →",
      link: "#contact",
    },
  },
  servicesContent: {
    eyebrow: "Our Expertise",
    title: "What We Can Do For You",
    description:
      "We provide creative solutions to help businesses succeed in the digital world.",
  },
  services: [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "We build fast, modern, and responsive websites tailored to your business.",
    },

    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "We design clean and intuitive interfaces that provide a great user experience.",
    },
    {
      icon: "🔒",
      title: "Cyber Security",
      description:
        "We help protect your digital products and business from security threats.",
    },
  ],
  portfolioContent: {
    eyebrow: "Our Experience",
    title: "Projects That Make a Difference",
    description: "Explore some of our latest creative and digital projects.",
  },

  portfolio: [
    {
      image: "assets/images/project-1.jpg",
      title: "Corporate Website",
      category: "Web Development",
      description:
        "A modern corporate website designed for a growing business.",
      link: "#",
    },

    {
      image: "assets/images/project-2.jpg",
      title: "E-Commerce Store",
      category: "E-Commerce",
      description:
        "A clean and modern online store with a user-friendly shopping experience.",
      link: "#",
    },

    {
      image: "assets/images/project-3.jpg",
      title: "Business Landing Page",
      category: "UI/UX Design",
      description:
        "A high-converting landing page designed to showcase a business and its services.",
      link: "#",
    },
  ],
  testimonialsContent: {
    eyebrow: "Client Stories",
    title: "Trusted By Businesses",
    description: "Discover how our work helps clients achieve their goals.",
  },
  testimonials: [
    {
      name: "Ahmed Hassan",
      role: "Business Owner",
      message:
        "Working with this team was a great experience. They delivered a modern website that helped our business grow.",
      image: "assets/images/client-ahmed.jpg",
    },

    {
      name: "Sarah Mohamed",
      role: "Marketing Manager",
      message:
        "The design was clean, professional, and exactly what we were looking for. Highly recommended.",
      image: "assets/images/client-sarah.jpg",
    },

    {
      name: "Omar Ali",
      role: "Startup Founder",
      message:
        "They understood our vision and turned it into a beautiful digital experience. The whole process was smooth.",
      image: "assets/images/client-omar.jpg",
    },
  ],
  pricingContent: {
    eyebrow: "Our Plans",
    title: "Find The Right Plan For You",
    description: "Flexible pricing designed around your business needs.",
  },
  pricing: [
    {
      name: "Starter",
      price: "$49",
      period: "/month",
      description: "Perfect for individuals and small projects.",
      features: [
        "1 Website",
        "Basic Support",
        "Responsive Design",
        "Basic SEO",
      ],
      buttonText: "Get Started",
      buttonLink: "#contact",
      featured: false,
    },

    {
      name: "Professional",
      price: "$99",
      period: "/month",
      description: "A great choice for growing businesses.",
      features: [
        "5 Websites",
        "Priority Support",
        "Responsive Design",
        "Advanced SEO",
        "Analytics",
      ],
      buttonText: "Get Started",
      buttonLink: "#contact",
      featured: true,
    },

    {
      name: "Business",
      price: "$199",
      period: "/month",
      description: "Advanced solutions for established businesses.",
      features: [
        "Unlimited Websites",
        "Premium Support",
        "Custom Design",
        "Advanced SEO",
        "Analytics",
        "Performance Optimization",
      ],
      buttonText: "Contact Us",
      buttonLink: "#contact",
      featured: false,
    },
  ],
  faqContent: {
    eyebrow: "Faq",
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about our services and processes.",
  },
  faq: [
    {
      question: "How long does it take to build a website?",
      answer:
        "The timeline depends on the size and complexity of the project. Most standard websites can be completed within a few weeks.",
    },

    {
      question: "Can you customize the website for my business?",
      answer:
        "Yes. We can customize the design, content, features, and functionality to match your business needs.",
    },

    {
      question: "Is the website responsive?",
      answer:
        "Yes. All of our websites are designed to work smoothly across desktops, tablets, and mobile devices.",
    },

    {
      question: "Do you provide support after launch?",
      answer:
        "Yes. We provide ongoing support and maintenance options to help keep your website secure and up to date.",
    },
  ],
  cta: {
    eyebrow: "Let's Work Together",
    title: "Ready to Start Your Next Project?",
    description:
      "Let's create something amazing together. Get in touch with us today and let's bring your ideas to life.",
    button: {
      text: "Get Started",
      link: "#contact",
    },
  },
  contact: {
    eyebrow: "Get In Touch",
    title: "Let's Talk About Your Project",
    description:
      "Have a project in mind? Send us a message and let's discuss how we can help.",
    email: "hello@example.com",
    phone: "+20 100 000 0000",
    whatsapp: "201000000000",
    address: "Cairo, Egypt",
  },
  footer: {
    socialLinks: [
      {
        name: "Facebook",
        url: "#",
      },

      {
        name: "Instagram",
        url: "#",
      },

      {
        name: "LinkedIn",
        url: "#",
      },
    ],

    copyright: "All rights reserved.",
  },
};
