(function() {
  "use strict";

  const CONTENT_ENDPOINT = "/api/portfolio-content";

  const DEFAULT_CONTENT = {
    site: {
      title: "Kyi Phyu Sin - Civil Engineer Portfolio",
      metaDescription: "Civil Engineer with expertise in BIM, structural design, and engineering software",
      metaKeywords: "Civil Engineer, BIM, AutoCAD, ETABS, SAP2000, Structural Design, Bangkok"
    },
    profile: {
      name: "Kyi Phyu Sin",
      professionalTitle: "Civil Engineer",
      heroRoles: ["Civil Engineer", "BIM Specialist", "Structural Designer", "Project Manager"],
      profilePhoto: "assets/img/my-profile-img.jpg",
      heroImage: "assets/img/hero-bg.jpg",
      socialLinks: [
        {
          platform: "linkedin",
          icon: "bi-linkedin",
          label: "LinkedIn",
          url: "https://linkedin.com/in/kyi-phyu-sin15"
        }
      ]
    },
    about: {
      sectionDescription: "Civil Engineer with a strong foundation in structural design, BIM, and advanced engineering software. Experienced in collaborative projects, environmental assessments, and resilient infrastructure design. Skilled in Mathcad for applied calculations, analysis, and technical documentation.",
      heading: "Civil Engineer & BIM Specialist",
      intro: "Experienced in structural design, Building Information Modeling (BIM), and advanced engineering software including AutoCAD, ETABS, SAP2000, and Revit. Passionate about resilient infrastructure and sustainable construction practices.",
      body: "Winner of the 2024 Seismic-Resistant Model Building Competition at Asian Institute of Technology, representing Rangsit University against 18 universities from 7 countries. Currently supporting earthquake response efforts in Myanmar through rapid damage assessment volunteer work.",
      facts: [
        { label: "Degree", value: "Bachelor of Engineering (Civil)" },
        { label: "Phone", value: "+66 9 79970199", href: "tel:+66979970199" },
        { label: "City", value: "Bangkok, Thailand" },
        { label: "Email", value: "kyiphyusin15@gmail.com", href: "mailto:kyiphyusin15@gmail.com" },
        { label: "University", value: "Rangsit University" },
        { label: "Languages", value: "Burmese, English, Thai" },
        { label: "LinkedIn", value: "kyi-phyu-sin15", href: "https://linkedin.com/in/kyi-phyu-sin15" },
        { label: "Status", value: "Available" }
      ]
    },
    skills: {
      sectionDescription: "Technical expertise in design, modeling, analysis software, and multilingual communication abilities",
      items: [
        { name: "AutoCAD (2D/3D)", level: 90 },
        { name: "Revit BIM", level: 85 },
        { name: "ETABS", level: 80 },
        { name: "Burmese", level: 100 },
        { name: "SAP2000", level: 80 },
        { name: "MathCAD", level: 75 },
        { name: "3D Max", level: 70 },
        { name: "English", level: 100 }
      ]
    },
    resume: {
      sectionDescription: "Civil Engineer with expertise in BIM, structural design, and resilient infrastructure. Proven track record in collaborative projects, environmental assessments, and award-winning seismic design.",
      resumeUrl: "resume.pdf",
      summaryTitle: "Kyi Phyu Sin",
      summaryText: "Civil Engineer with a strong foundation in structural design, BIM, and advanced engineering software. Experienced in collaborative projects, environmental assessments, and resilient infrastructure design. Winner of 2024 Seismic-Resistant Model Building Competition.",
      summaryPoints: [
        "Bangkok, Thailand",
        "+66 9 79970199",
        "kyiphyusin15@gmail.com",
        "https://linkedin.com/in/kyi-phyu-sin15"
      ],
      education: [
        {
          degree: "Bachelor of Engineering (Civil)",
          period: "2022 - 2025",
          institution: "Rangsit University, Thailand",
          details: [
            "Thesis: Leveraging BIM as a Tool for Enhancing Construction Management Practice (A Case Study Approach)",
            "Major Achievement: Winner of Seismic-Resistant Model Building Competition 2024 at Asian Institute of Technology, representing Rangsit University against 18 universities from 7 countries."
          ]
        }
      ],
      certifications: [
        "BIM Fundamentals for Engineers",
        "AutoCAD 2D 3D",
        "Revit for Structural Engineering",
        "N8N-automation"
      ],
      experiences: [
        {
          title: "Marketing Engineer",
          period: "Jun 2025 - Present",
          organization: "Civil Master Solution Company Limited (CMS)",
          location: "Bangkok, Thailand",
          bullets: [
            "Assisted in the design and supervision of industrial flooring projects using reinforced concrete systems",
            "Supported engineering teams with AutoCAD for technical drawings and documentation",
            "Managed marketing and social media events for branding and client engagement",
            "Conducted material research on synthetic fibers, steel fibers, and joint systems to improve construction efficiency",
            "Gained hands-on experience in project management workflows and quality control for large-scale industrial facilities"
          ]
        },
        {
          title: "Rapid Damage Assessment Volunteer",
          period: "April 2025 - Present",
          organization: "Earthquake Response - Myanmar",
          location: "Remote",
          bullets: [
            "Supporting remote assessment of structural damage following the 7.7 magnitude earthquake in Myanmar",
            "Collaborating via online platforms to collect and categorize building damage reports",
            "Contributing to humanitarian relief efforts through technical structural analysis"
          ]
        },
        {
          title: "Surveyor Intern",
          period: "Jun 2020 - Jul 2020",
          organization: "E Guard Environmental Service",
          location: "Myanmar",
          bullets: [
            "Conducted on-site inspections along the Water Treatment & Distribution Project route (Tanintharyi-Myeik)",
            "Collected and analyzed field data: water quality, soil, vegetation, and wildlife",
            "Evaluated environmental impacts on ecosystems, water resources, soil, and biodiversity",
            "Prepared comprehensive Environmental Impact Assessment (EIA) reports"
          ]
        },
        {
          title: "Student Intern",
          period: "Nov 2019 - Jan 2020",
          organization: "Myeik Water Distribution Project",
          location: "Myanmar",
          bullets: [
            "Used AutoCAD and scale modeling to develop models for water treatment factory project",
            "Assisted in design and construction phases of the Tanintharyi River project",
            "Gained experience working with Thai Engineers in a diverse multicultural environment"
          ]
        }
      ]
    },
    portfolio: {
      sectionDescription: "Showcasing engineering projects, BIM models, structural designs, and professional achievements in civil engineering and infrastructure development",
      projects: [
        {
          slug: "bim-construction-management",
          title: "BIM for Construction Management",
          subtitle: "6-Storey RC Building Case Study",
          coverImage: "assets/img/portfolio/BIM_1.jpg",
          galleryImages: [
            "assets/img/portfolio/BIM_1.jpg",
            "assets/img/portfolio/BIM_2.jpg",
            "assets/img/portfolio/BIM_3.jpg"
          ],
          category: "Academic Project",
          projectType: "BIM & Construction Management",
          building: "6-Storey RC Structure",
          tools: "Revit, AutoCAD, Excel",
          lodLevel: "300",
          documentUrl: "https://docs.google.com/document/d/1OoZyTSRQxgKMZtEw8H0sSRlbwObl2IfEQFE2-ga8FrA/edit?usp=drivesdk",
          overview: "Applied Building Information Modeling (BIM) to improve quantity takeoff accuracy, time efficiency, and workflow flexibility. Compared BIM-based quantity extraction (Revit) with traditional manual methods (AutoCAD + Excel) for a mid-rise RC building.",
          keySkills: [
            "BIM Modeling (LOD 300) - Autodesk Revit",
            "Quantity Takeoff & Cost Support",
            "Manual vs BIM Comparison Analysis",
            "AutoCAD & Excel for Engineering Calculations"
          ],
          outcomes: [
            "Achieved higher accuracy and reduced human error using BIM",
            "Demonstrated faster quantity updates under design changes",
            "Highlighted BIM's value in construction management decision-making"
          ],
          descriptionParagraphs: [
            "This project investigates the application of Building Information Modeling (BIM) as a tool for enhancing construction management practices, using a 6-storey reinforced concrete building as a case study. The study focuses on evaluating BIM's effectiveness in quantity takeoff, accuracy, time efficiency, and workflow flexibility, compared with traditional manual methods.",
            "A LOD 300 structural BIM model was developed using Autodesk Revit, covering key elements such as foundations, columns, beams, slabs, and stairs. Automated quantity takeoff results generated from Revit were systematically compared with manual quantity calculations performed using 2D AutoCAD drawings and Microsoft Excel. The comparison was based on accuracy of quantities, time required for extraction, and adaptability to design changes.",
            "The findings demonstrate that BIM-based quantity takeoff provides higher accuracy, reduced human error, and significant time savings, particularly when design revisions occur. In contrast, manual methods were more time-consuming and prone to calculation inconsistencies. Overall, the study confirms that BIM is a powerful decision-support tool that enhances efficiency, reliability, and control in construction management, supporting its wider adoption in real-world projects."
          ],
          keywords: ["BIM", "Quantity Takeoff", "Construction Management", "Revit", "RC Structures", "LOD 300"]
        }
      ]
    },
    specialties: {
      sectionDescription: "Professional civil engineering expertise in structural design, BIM implementation, and sustainable infrastructure solutions",
      items: [
        {
          icon: "bi-buildings",
          title: "Structural Design",
          description: "Design and analysis of buildings and structures using ETABS, SAP2000, and advanced structural engineering principles for optimal safety and performance"
        },
        {
          icon: "bi-box-seam",
          title: "BIM Implementation",
          description: "Building Information Modeling services using Revit for enhanced construction management, collaboration, and project visualization"
        },
        {
          icon: "bi-pencil-square",
          title: "AutoCAD Drafting",
          description: "Professional 2D and 3D technical drawings and documentation for construction projects and engineering designs"
        },
        {
          icon: "bi-tree",
          title: "Environmental Assessment",
          description: "Environmental Impact Assessment (EIA) and field data collection for sustainable infrastructure development projects"
        },
        {
          icon: "bi-calculator",
          title: "Engineering Analysis",
          description: "Advanced calculations and technical analysis using MathCAD for structural integrity and performance optimization"
        },
        {
          icon: "bi-shield-check",
          title: "Seismic Design",
          description: "Earthquake-resistant structural design and seismic assessment for resilient infrastructure in high-risk zones"
        }
      ]
    },
    contact: {
      sectionDescription: "Feel free to reach out for collaboration, project inquiries, or professional opportunities",
      location: "Bangkok, Thailand",
      phone: "+66 9 79970199",
      email: "kyiphyusin15@gmail.com",
      linkedinLabel: "kyi-phyu-sin15",
      linkedinUrl: "https://linkedin.com/in/kyi-phyu-sin15",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497698.77490949394!2d100.35481858471697!3d13.724474136766092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d6032280d61f3%3A0x10100b25de24820!2sBangkok%2C%20Thailand!5e0!3m2!1sen!2sus!4v1703438400000!5m2!1sen!2sus"
    }
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function mergeWithDefaults(defaults, override) {
    if (Array.isArray(defaults)) {
      return Array.isArray(override) ? override : clone(defaults);
    }

    if (defaults && typeof defaults === "object") {
      const merged = {};
      const source = override && typeof override === "object" ? override : {};

      Object.keys(defaults).forEach((key) => {
        merged[key] = mergeWithDefaults(defaults[key], source[key]);
      });

      Object.keys(source).forEach((key) => {
        if (!(key in merged)) {
          merged[key] = clone(source[key]);
        }
      });

      return merged;
    }

    return override === undefined ? defaults : override;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let contentCache = null;

  async function fetchContent(options) {
    const settings = options || {};
    const requestUrl = CONTENT_ENDPOINT + (settings.fresh ? "?t=" + Date.now() : "");
    const response = await fetch(requestUrl, {
      method: "GET",
      cache: "no-store",
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Unable to load remote portfolio content.");
    }

    const payload = await response.json();
    return mergeWithDefaults(DEFAULT_CONTENT, payload.content || {});
  }

  async function getContent(options) {
    const settings = options || {};
    if (!settings.fresh && contentCache) {
      return clone(contentCache);
    }

    try {
      contentCache = await fetchContent(settings);
      return clone(contentCache);
    } catch (error) {
      console.error(error);
      contentCache = mergeWithDefaults(DEFAULT_CONTENT, {});
      return clone(contentCache);
    }
  }

  async function saveContent(content, adminSecret) {
    const response = await fetch(CONTENT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-Admin-Secret": adminSecret || ""
      },
      body: JSON.stringify({
        content: content,
        commitMessage: DEFAULT_CONTENT.profile.name + ": update portfolio content"
      })
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "Unable to save content.");
    }

    contentCache = mergeWithDefaults(DEFAULT_CONTENT, content);
    return payload;
  }

  async function resetContent() {
    contentCache = null;
    return getContent({ fresh: true });
  }

  function updateText(id, value) {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value ?? "";
    }
  }

  function updateHtml(id, html) {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = html;
    }
  }

  function updateImage(id, src, alt) {
    const element = document.getElementById(id);
    if (element) {
      element.src = src || "";
      if (alt !== undefined) {
        element.alt = alt;
      }
    }
  }

  function updateLink(id, href, text) {
    const element = document.getElementById(id);
    if (element) {
      element.href = href || "#";
      if (text !== undefined) {
        element.textContent = text;
      }
    }
  }

  function formatFactValue(fact) {
    if (!fact || !fact.value) {
      return "";
    }

    if (fact.href) {
      return '<a href="' + escapeHtml(fact.href) + '"' + (String(fact.href).startsWith("http") ? ' target="_blank" rel="noopener"' : "") + '>' + escapeHtml(fact.value) + "</a>";
    }

    return escapeHtml(fact.value);
  }

  function renderSocialLinks(links) {
    return (links || []).map((link) => {
      return '<a href="' + escapeHtml(link.url || "#") + '" class="' + escapeHtml(link.platform || "social") + '" target="_blank" rel="noopener" aria-label="' + escapeHtml(link.label || link.platform || "social") + '"><i class="bi ' + escapeHtml(link.icon || "bi-link-45deg") + '"></i></a>';
    }).join("");
  }

  function renderAboutFacts(facts) {
    const midpoint = Math.ceil((facts || []).length / 2);
    const columns = [(facts || []).slice(0, midpoint), (facts || []).slice(midpoint)];

    return columns.map((group) => {
      return '<div class="col-lg-6"><ul>' + group.map((fact) => {
        return '<li><i class="bi bi-chevron-right"></i> <strong>' + escapeHtml(fact.label || "") + ':</strong> <span>' + formatFactValue(fact) + "</span></li>";
      }).join("") + "</ul></div>";
    }).join("");
  }

  function renderSkills(items) {
    const midpoint = Math.ceil((items || []).length / 2);
    const columns = [(items || []).slice(0, midpoint), (items || []).slice(midpoint)];

    return columns.map((group) => {
      return '<div class="col-lg-6">' + group.map((skill) => {
        const value = Number(skill.level) || 0;
        return '<div class="progress"><span class="skill"><span>' + escapeHtml(skill.name || "") + '</span> <i class="val">' + value + '%</i></span><div class="progress-bar-wrap"><div class="progress-bar" role="progressbar" aria-valuenow="' + value + '" aria-valuemin="0" aria-valuemax="100"></div></div></div>';
      }).join("") + "</div>";
    }).join("");
  }

  function renderEducation(items) {
    return (items || []).map((item) => {
      return '<div class="resume-item"><h4>' + escapeHtml(item.degree || "") + '</h4><h5>' + escapeHtml(item.period || "") + '</h5><p><em>' + escapeHtml(item.institution || "") + '</em></p>' + (item.details || []).map((detail) => '<p>' + escapeHtml(detail) + '</p>').join("") + "</div>";
    }).join("");
  }

  function renderCertificationList(items) {
    return '<div class="resume-item"><h4>Professional Certifications</h4><ul>' + (items || []).map((item) => '<li>' + escapeHtml(item) + '</li>').join("") + "</ul></div>";
  }

  function renderExperiences(items) {
    return (items || []).map((item) => {
      const orgLine = [item.organization, item.location].filter(Boolean).join(", ");
      return '<div class="resume-item"><h4>' + escapeHtml(item.title || "") + '</h4><h5>' + escapeHtml(item.period || "") + '</h5><p><em>' + escapeHtml(orgLine) + '</em></p><ul>' + (item.bullets || []).map((bullet) => '<li>' + escapeHtml(bullet) + '</li>').join("") + "</ul></div>";
    }).join("");
  }

  function renderProjects(items) {
    if (!items || !items.length) {
      return '<div class="col-12"><div class="portfolio-empty">No projects added yet. Open the admin page to add portfolio work.</div></div>';
    }

    return items.map((project) => {
      const slug = encodeURIComponent(project.slug || "project");
      return '<div class="col-lg-4 col-md-6 portfolio-item isotope-item"><div class="portfolio-content h-100"><img src="' + escapeHtml(project.coverImage || "") + '" class="img-fluid" alt="' + escapeHtml(project.title || "Project image") + '"><div class="mt-3"><h4 class="mb-2">' + escapeHtml(project.title || "") + '</h4><p class="text-muted mb-3">' + escapeHtml(project.subtitle || "") + '</p><div><a href="' + escapeHtml(project.coverImage || "") + '" title="' + escapeHtml(project.title || "Project") + '" data-gallery="portfolio-gallery" class="glightbox preview-link btn btn-sm btn-primary me-2"><i class="bi bi-zoom-in"></i> View</a><a href="portfolio-details.html?project=' + slug + '" title="More Details" class="btn btn-sm btn-outline-primary"><i class="bi bi-link-45deg"></i> Details</a></div></div></div></div>';
    }).join("");
  }

  function renderSpecialties(items) {
    return (items || []).map((item, index) => {
      return '<div class="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay="' + ((index + 1) * 100) + '"><div class="icon flex-shrink-0"><i class="bi ' + escapeHtml(item.icon || "bi-stars") + '"></i></div><div><h4 class="title">' + escapeHtml(item.title || "") + '</h4><p class="description">' + escapeHtml(item.description || "") + '</p></div></div>';
    }).join("");
  }

  function renderContactCards(contact) {
    const cards = [
      { icon: "bi-geo-alt", title: "Location", value: escapeHtml(contact.location || "") },
      { icon: "bi-telephone", title: "Call Me", value: '<a href="tel:' + escapeHtml(String(contact.phone || "").replace(/\s+/g, "")) + '">' + escapeHtml(contact.phone || "") + '</a>' },
      { icon: "bi-envelope", title: "Email Me", value: '<a href="mailto:' + escapeHtml(contact.email || "") + '">' + escapeHtml(contact.email || "") + '</a>' },
      { icon: "bi-linkedin", title: "LinkedIn", value: '<a href="' + escapeHtml(contact.linkedinUrl || "#") + '" target="_blank" rel="noopener">' + escapeHtml(contact.linkedinLabel || "") + '</a>' }
    ];

    return cards.map((card, index) => {
      return '<div class="col-md-6 col-lg-3"><div class="info-item d-flex flex-column align-items-center text-center" data-aos="fade-up" data-aos-delay="' + ((index + 2) * 100) + '"><i class="bi ' + card.icon + ' fs-1 mb-3"></i><div><h3>' + card.title + '</h3><p>' + card.value + '</p></div></div></div>';
    }).join("");
  }

  function applySiteMeta(content) {
    document.title = content.site.title || DEFAULT_CONTENT.site.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", content.site.metaDescription || "");
    }

    const keywords = document.querySelector('meta[name="keywords"]');
    if (keywords) {
      keywords.setAttribute("content", content.site.metaKeywords || "");
    }
  }

  function renderIndexPage(content) {
    applySiteMeta(content);

    updateImage("header-profile-photo", content.profile.profilePhoto, content.profile.name);
    updateImage("about-profile-photo", content.profile.profilePhoto, content.profile.name);
    updateImage("hero-image", content.profile.heroImage, content.profile.professionalTitle);
    updateText("site-name", content.profile.name);
    updateHtml("social-links", renderSocialLinks(content.profile.socialLinks));
    updateText("hero-name", content.profile.name);

    const typedElement = document.getElementById("hero-typed");
    if (typedElement) {
      typedElement.setAttribute("data-typed-items", (content.profile.heroRoles || []).join(", "));
      typedElement.textContent = content.profile.heroRoles && content.profile.heroRoles.length ? content.profile.heroRoles[0] : content.profile.professionalTitle;
    }

    updateText("about-section-description", content.about.sectionDescription);
    updateText("about-heading", content.about.heading);
    updateText("about-intro", content.about.intro);
    updateText("about-body", content.about.body);
    updateHtml("about-facts", renderAboutFacts(content.about.facts));

    updateText("skills-section-description", content.skills.sectionDescription);
    updateHtml("skills-grid", renderSkills(content.skills.items));

    updateText("resume-section-description", content.resume.sectionDescription);
    updateLink("resume-download-link", content.resume.resumeUrl);
    updateText("resume-summary-title", content.resume.summaryTitle);
    updateText("resume-summary-text", content.resume.summaryText);
    updateHtml("resume-summary-points", (content.resume.summaryPoints || []).map((item) => {
      const isUrl = /^https?:\/\//i.test(item);
      return '<li>' + (isUrl ? '<a href="' + escapeHtml(item) + '" target="_blank" rel="noopener">' + escapeHtml(item) + '</a>' : escapeHtml(item)) + '</li>';
    }).join(""));
    updateHtml("education-list", renderEducation(content.resume.education));
    updateHtml("certification-list", renderCertificationList(content.resume.certifications));
    updateHtml("experience-list", renderExperiences(content.resume.experiences));

    updateText("portfolio-section-description", content.portfolio.sectionDescription);
    updateHtml("portfolio-projects", renderProjects(content.portfolio.projects));

    updateText("specialties-section-description", content.specialties.sectionDescription);
    updateHtml("specialties-list", renderSpecialties(content.specialties.items));

    updateText("contact-section-description", content.contact.sectionDescription);
    updateHtml("contact-info-list", renderContactCards(content.contact));

    const contactMap = document.getElementById("contact-map");
    if (contactMap) {
      contactMap.src = content.contact.mapEmbed || "";
    }
  }

  function renderProjectDetails(project) {
    updateText("project-page-title", project.title || "Project Details");
    updateText("project-breadcrumb", project.title || "Project Details");
    updateText("project-main-title", project.title || "");
    updateText("project-subtitle", project.subtitle || "");
    updateText("project-overview", project.overview || "");
    updateHtml("project-description-paragraphs", (project.descriptionParagraphs || []).map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join(""));
    updateHtml("project-gallery", (project.galleryImages || []).map((image, index) => {
      return '<div class="swiper-slide"><img src="' + escapeHtml(image) + '" alt="' + escapeHtml((project.title || "Project") + " view " + (index + 1)) + '"></div>';
    }).join(""));
    updateHtml("project-info-list", [
      { label: "Category", value: project.category },
      { label: "Type", value: project.projectType },
      { label: "Building", value: project.building },
      { label: "Tools", value: project.tools },
      { label: "LOD Level", value: project.lodLevel }
    ].map((item) => '<li><strong>' + escapeHtml(item.label) + '</strong>: ' + escapeHtml(item.value || "") + '</li>').join("") + (project.documentUrl ? '<li><strong>Document</strong>: <a href="' + escapeHtml(project.documentUrl) + '" target="_blank" rel="noopener">View Full Report</a></li>' : ""));
    updateHtml("project-key-skills", (project.keySkills || []).map((item) => '<li>' + escapeHtml(item) + '</li>').join(""));
    updateHtml("project-outcomes", (project.outcomes || []).map((item) => '<li>' + escapeHtml(item) + '</li>').join(""));
    updateHtml("project-keywords", (project.keywords || []).map((keyword) => '<span class="badge bg-primary me-2">' + escapeHtml(keyword) + '</span>').join(""));
  }

  function renderDetailsPage(content) {
    updateImage("header-profile-photo", content.profile.profilePhoto, content.profile.name);
    updateText("site-name", content.profile.name);
    updateHtml("social-links", renderSocialLinks(content.profile.socialLinks));

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("project");
    const projects = content.portfolio.projects || [];
    const project = projects.find((item) => item.slug === slug) || projects[0] || null;

    if (!project) {
      return;
    }

    document.title = (project.title || "Project Details") + " - " + (content.profile.name || "Portfolio");
    renderProjectDetails(project);
  }

  async function init() {
    const content = await getContent();

    if (document.body.classList.contains("index-page")) {
      renderIndexPage(content);
    }

    if (document.body.classList.contains("portfolio-details-page")) {
      renderDetailsPage(content);
    }
  }

  window.PortfolioContent = {
    CONTENT_ENDPOINT: CONTENT_ENDPOINT,
    DEFAULT_CONTENT: clone(DEFAULT_CONTENT),
    getContent: getContent,
    saveContent: saveContent,
    resetContent: resetContent,
    mergeWithDefaults: function(value) {
      return mergeWithDefaults(DEFAULT_CONTENT, value);
    },
    init: init
  };

  if (document.body) {
    init();
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  }
})();