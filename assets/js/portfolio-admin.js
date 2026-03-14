(function() {
  "use strict";

  if (!window.PortfolioContent) {
    return;
  }

  const contentApi = window.PortfolioContent;
  const state = {
    content: contentApi.mergeWithDefaults({}),
    adminSecret: window.sessionStorage.getItem("portfolioAdminSecret") || ""
  };

  const arrayEditors = {
    socialLinks: {
      path: ["profile", "socialLinks"],
      title: "Social Link",
      emptyItem: { platform: "linkedin", icon: "bi-linkedin", label: "LinkedIn", url: "" },
      fields: [
        { key: "platform", label: "Platform class" },
        { key: "icon", label: "Bootstrap icon class" },
        { key: "label", label: "Label" },
        { key: "url", label: "URL" }
      ]
    },
    aboutFacts: {
      path: ["about", "facts"],
      title: "About Fact",
      emptyItem: { label: "", value: "", href: "" },
      fields: [
        { key: "label", label: "Label" },
        { key: "value", label: "Value" },
        { key: "href", label: "Optional link" }
      ]
    },
    skills: {
      path: ["skills", "items"],
      title: "Skill",
      emptyItem: { name: "", level: 75 },
      fields: [
        { key: "name", label: "Skill" },
        { key: "level", label: "Level (%)", type: "number" }
      ]
    },
    education: {
      path: ["resume", "education"],
      title: "Education Item",
      emptyItem: { degree: "", period: "", institution: "", details: [] },
      fields: [
        { key: "degree", label: "Degree" },
        { key: "period", label: "Period" },
        { key: "institution", label: "Institution" },
        { key: "details", label: "Details", type: "list" }
      ]
    },
    experiences: {
      path: ["resume", "experiences"],
      title: "Experience",
      emptyItem: { title: "", period: "", organization: "", location: "", bullets: [] },
      fields: [
        { key: "title", label: "Role" },
        { key: "period", label: "Period" },
        { key: "organization", label: "Organization" },
        { key: "location", label: "Location" },
        { key: "bullets", label: "Bullet points", type: "list" }
      ]
    },
    projects: {
      path: ["portfolio", "projects"],
      title: "Project",
      emptyItem: {
        slug: "new-project",
        title: "",
        subtitle: "",
        coverImage: "",
        galleryImages: [],
        category: "",
        projectType: "",
        building: "",
        tools: "",
        lodLevel: "",
        documentUrl: "",
        overview: "",
        keySkills: [],
        outcomes: [],
        descriptionParagraphs: [],
        keywords: []
      },
      fields: [
        { key: "slug", label: "Slug" },
        { key: "title", label: "Title" },
        { key: "subtitle", label: "Subtitle" },
        { key: "coverImage", label: "Cover image path or URL" },
        { key: "galleryImages", label: "Gallery images", type: "list" },
        { key: "category", label: "Category" },
        { key: "projectType", label: "Project type" },
        { key: "building", label: "Building" },
        { key: "tools", label: "Tools" },
        { key: "lodLevel", label: "LOD level" },
        { key: "documentUrl", label: "Document URL" },
        { key: "overview", label: "Overview", type: "textarea" },
        { key: "keySkills", label: "Key skills", type: "list" },
        { key: "outcomes", label: "Outcomes", type: "list" },
        { key: "descriptionParagraphs", label: "Description paragraphs", type: "list" },
        { key: "keywords", label: "Keywords", type: "list" }
      ]
    },
    specialties: {
      path: ["specialties", "items"],
      title: "Specialty",
      emptyItem: { icon: "bi-stars", title: "", description: "" },
      fields: [
        { key: "icon", label: "Bootstrap icon class" },
        { key: "title", label: "Title" },
        { key: "description", label: "Description", type: "textarea" }
      ]
    }
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getByPath(source, path) {
    return path.reduce((value, key) => value && value[key], source);
  }

  function setByPath(target, path, value) {
    let current = target;

    path.forEach((key, index) => {
      if (index === path.length - 1) {
        current[key] = value;
        return;
      }

      if (!current[key] || typeof current[key] !== "object") {
        current[key] = {};
      }

      current = current[key];
    });
  }

  function parseListValue(value) {
    return String(value || "")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function stringifyListValue(items) {
    return (items || []).join("\n");
  }

  function setStatus(message, type) {
    const status = document.getElementById("admin-status");
    if (!status) {
      return;
    }

    status.textContent = message;
    status.className = "admin-status is-" + (type || "info");
  }

  function getSecretField() {
    return document.getElementById("admin-secret");
  }

  function syncSecretField() {
    const secretField = getSecretField();
    if (secretField) {
      secretField.value = state.adminSecret;
    }
  }

  function populateScalarFields() {
    document.querySelectorAll("[data-field-path]").forEach((field) => {
      const path = field.getAttribute("data-field-path").split(".");
      const value = getByPath(state.content, path);
      field.value = field.dataset.fieldType === "list" ? stringifyListValue(value) : (value ?? "");
    });
  }

  function renderArrayEditors() {
    Object.keys(arrayEditors).forEach((key) => {
      const schema = arrayEditors[key];
      const container = document.querySelector('[data-array-editor="' + key + '"]');
      const items = getByPath(state.content, schema.path) || [];

      if (!container) {
        return;
      }

      container.innerHTML = items.map((item, index) => {
        return '<article class="editor-repeater-item" data-item-index="' + index + '"><div class="editor-repeater-head"><h3>' + schema.title + ' ' + (index + 1) + '</h3><button type="button" class="btn btn-outline-danger btn-sm" data-remove-item="' + key + '" data-index="' + index + '">Remove</button></div><div class="editor-grid">' + schema.fields.map((field) => {
          const fieldId = key + '-' + index + '-' + field.key;
          const value = item[field.key];
          const control = field.type === "textarea" || field.type === "list"
            ? '<textarea class="form-control" rows="' + (field.type === "textarea" ? 4 : 5) + '" id="' + fieldId + '" data-array-key="' + key + '" data-item-index="' + index + '" data-field-key="' + field.key + '" data-field-type="' + (field.type || "text") + '">' + escapeHtml(field.type === "list" ? stringifyListValue(value) : (value ?? "")) + '</textarea>'
            : '<input class="form-control" type="' + (field.type === "number" ? 'number' : 'text') + '" id="' + fieldId + '" value="' + escapeHtml(value ?? "") + '" data-array-key="' + key + '" data-item-index="' + index + '" data-field-key="' + field.key + '" data-field-type="' + (field.type || "text") + '">';
          return '<div><label class="form-label" for="' + fieldId + '">' + field.label + '</label>' + control + '</div>';
        }).join("") + '</div></article>';
      }).join("");
    });
  }

  function renderAll() {
    populateScalarFields();
    renderArrayEditors();
    syncSecretField();
  }

  function collectScalarFields(nextContent) {
    document.querySelectorAll("[data-field-path]").forEach((field) => {
      const path = field.getAttribute("data-field-path").split(".");
      let value = field.value;

      if (field.dataset.fieldType === "list") {
        value = parseListValue(value);
      }

      setByPath(nextContent, path, value);
    });
  }

  function collectArrayEditors(nextContent) {
    Object.keys(arrayEditors).forEach((key) => {
      const schema = arrayEditors[key];
      const container = document.querySelector('[data-array-editor="' + key + '"]');
      const items = [];

      if (!container) {
        return;
      }

      container.querySelectorAll(".editor-repeater-item").forEach((itemNode) => {
        const item = clone(schema.emptyItem);

        itemNode.querySelectorAll("[data-field-key]").forEach((field) => {
          let value = field.value;

          if (field.dataset.fieldType === "list") {
            value = parseListValue(value);
          } else if (field.dataset.fieldType === "number") {
            value = Number(value || 0);
          }

          item[field.dataset.fieldKey] = value;
        });

        items.push(item);
      });

      setByPath(nextContent, schema.path, items);
    });
  }

  function syncDraftState() {
    const nextContent = clone(state.content);
    collectScalarFields(nextContent);
    collectArrayEditors(nextContent);
    state.content = contentApi.mergeWithDefaults(nextContent);
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleImageUpload(event) {
    const input = event.target;
    const path = input.dataset.uploadPath;
    const file = input.files && input.files[0];

    if (!file || !path) {
      return;
    }

    if (file.size > 1500000) {
      setStatus("Image is too large for browser storage. Keep uploads below 1.5 MB.", "error");
      input.value = "";
      return;
    }

    try {
      syncDraftState();
      const dataUrl = await readFileAsDataUrl(file);
      setByPath(state.content, path.split("."), dataUrl);
      renderAll();
      setStatus("Image loaded. Save changes to publish it to this browser.", "success");
    } catch (error) {
      console.error(error);
      setStatus("Could not read the selected image.", "error");
    }
  }

  function addArrayItem(key) {
    syncDraftState();
    const schema = arrayEditors[key];
    const items = getByPath(state.content, schema.path) || [];
    items.push(clone(schema.emptyItem));
    setByPath(state.content, schema.path, items);
    renderArrayEditors();
  }

  function removeArrayItem(key, index) {
    syncDraftState();
    const schema = arrayEditors[key];
    const items = (getByPath(state.content, schema.path) || []).filter((_, itemIndex) => itemIndex !== index);
    setByPath(state.content, schema.path, items);
    renderArrayEditors();
  }

  async function handleSave(event) {
    event.preventDefault();
    syncDraftState();
    state.adminSecret = getSecretField() ? getSecretField().value.trim() : state.adminSecret;

    if (!state.adminSecret) {
      setStatus("Enter the admin secret before publishing to GitHub.", "error");
      return;
    }

    window.sessionStorage.setItem("portfolioAdminSecret", state.adminSecret);

    try {
      setStatus("Publishing content to GitHub...", "info");
      await contentApi.saveContent(state.content, state.adminSecret);
      const latest = await contentApi.getContent({ fresh: true });
      state.content = latest;
      renderAll();
      setStatus("Portfolio content published to GitHub.", "success");
    } catch (error) {
      console.error(error);
      setStatus(error.message || "Unable to publish content.", "error");
    }
  }

  async function handleImport(event) {
    const file = event.target.files && event.target.files[0];

    if (!file) {
      return;
    }

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      state.content = contentApi.mergeWithDefaults(parsed);
      renderAll();
      setStatus("JSON imported into the form. Click Publish to GitHub to make it live.", "success");
    } catch (error) {
      console.error(error);
      setStatus("Import failed. Use a valid JSON export from this admin page.", "error");
    } finally {
      event.target.value = "";
    }
  }

  function handleExport() {
    syncDraftState();

    const blob = new Blob([JSON.stringify(state.content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ag-portfolio-content.json";
    link.click();
    URL.revokeObjectURL(url);
    setStatus("JSON export downloaded.", "success");
  }

  async function handleReset() {
    try {
      setStatus("Reloading the published portfolio content...", "info");
      state.content = await contentApi.resetContent();
      renderAll();
      setStatus("Reloaded the published GitHub content.", "info");
    } catch (error) {
      console.error(error);
      setStatus("Unable to reload the published content.", "error");
    }
  }

  function bindEvents() {
    const form = document.getElementById("portfolio-admin-form");
    const exportButton = document.getElementById("export-content-button");
    const resetButton = document.getElementById("reset-content-button");
    const importInput = document.getElementById("import-content-file");

    if (form) {
      form.addEventListener("submit", handleSave);
    }

    if (exportButton) {
      exportButton.addEventListener("click", handleExport);
    }

    if (resetButton) {
      resetButton.addEventListener("click", handleReset);
    }

    if (importInput) {
      importInput.addEventListener("change", handleImport);
    }

    const secretField = getSecretField();
    if (secretField) {
      secretField.addEventListener("input", () => {
        state.adminSecret = secretField.value;
        window.sessionStorage.setItem("portfolioAdminSecret", state.adminSecret);
      });
    }

    document.querySelectorAll("[data-upload-path]").forEach((input) => {
      input.addEventListener("change", handleImageUpload);
    });

    document.addEventListener("click", (event) => {
      const addButton = event.target.closest("[data-add-item]");
      const removeButton = event.target.closest("[data-remove-item]");

      if (addButton) {
        addArrayItem(addButton.dataset.addItem);
      }

      if (removeButton) {
        removeArrayItem(removeButton.dataset.removeItem, Number(removeButton.dataset.index));
      }
    });
  }

  async function init() {
    if (!document.body.classList.contains("admin-page")) {
      return;
    }

    try {
      setStatus("Loading published portfolio content...", "info");
      state.content = await contentApi.getContent({ fresh: true });
      renderAll();
      setStatus("Published content loaded. Edit and publish when ready.", "info");
    } catch (error) {
      console.error(error);
      renderAll();
      setStatus("Could not load published content. Showing local defaults.", "error");
    }

    bindEvents();
  }

  if (document.body) {
    init();
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  }
})();