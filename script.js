"use strict";

document.documentElement.classList.add("js");

// Core content and external links work without JavaScript.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.hidden = false;

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(expanded));
  navLinks.classList.toggle("is-open", expanded);
});
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-nav")) closeMenu();
});
window.matchMedia("(min-width: 661px)").addEventListener("change", closeMenu);

// Keep the previously published section links useful after moving the archives.
if (document.querySelector('.intro')) {
  const archivePaths = { '#certifications': 'courses.html#certifications', '#hackathons': 'hackathons.html' };
  function followSectionLink() {
    const hash = window.location.hash;
    if (archivePaths[hash]) window.location.replace(archivePaths[hash]);
    if (hash === '#process' || hash === '#faq') document.getElementById('process').open = true;
  }
  followSectionLink();
  window.addEventListener('hashchange', followSectionLink);
}

const projectDetails = {
  bb8: {
    title: "BB-8 Desktop Assistant",
    kicker: "INDEPENDENT PRODUCT / DESKTOP AI ASSISTANT",
    intro: "An independent desktop product exploring how an AI assistant can work with a person’s existing tools and knowledge. It brings conversation, memory, local files, and Notion into one workspace, with human approval for connected actions.",
    challenge: "Make an AI assistant useful beyond a single chat. It needs relevant context, connected knowledge, and a clear boundary between suggesting an action and carrying it out.",
    contribution: "Designed and built the desktop application, AI integration, context and memory controls, Notion MCP connection, and approval flows. Iterated on the interface, testing, and macOS packaging.",
    demonstrates: ["Conversations can use local files, persistent memory, and connected Notion knowledge.", "The user can configure AI settings and manage the assistant’s context.", "Approval-based tool workflows keep the user involved in connected actions."],
    decisions: ["Persistent memory and local file context for source-aware conversations.", "Notion connectivity through MCP and approval-based desktop workflows.", "Secure API key handling and separation between the renderer and main process.", "Iterative UX refinement, testing, and packaging for macOS."],
    repo: "https://github.com/fashzd/BB-8-Agentic-APP",
    screenshots: [
      { label: "Chat", file: "assets/projects/bb8/bb8-chat.png", caption: "The desktop chat interface and knowledge source panel." },
      { label: "Local files", file: "assets/projects/bb8/bb8-workspace-files.png", caption: "Connecting local workspace files as context for the assistant." },
      { label: "Notion", file: "assets/projects/bb8/bb8-notion-search.png", caption: "Finding connected knowledge through Notion MCP." },
      { label: "AI settings", file: "assets/projects/bb8/bb8-ai-settings.png", caption: "AI configuration and model integration settings." },
      { label: "Memory", file: "assets/projects/bb8/bb8-memory.png", caption: "Persistent memory controls for ongoing assistant context." },
    ],
  },
  triage: {
    title: "Triage Copilot",
    kicker: "MVP / DEMO · PROPERTY MANAGEMENT",
    intro: "A review-first maintenance triage MVP for residential property management teams. Tenant messages become structured urgency, category, trade, missing information, resident replies, and dispatch summaries.",
    challenge: "Give property coordinators a consistent way to make sense of unstructured maintenance reports, while prioritizing emergency detection and keeping dispatch decisions in human hands.",
    contribution: "Designed and implemented the workflow end to end: the model-backed triage pipeline, emergency rules, persistent ticket and audit storage, and the coordinator’s inbox and review workspace.",
    demonstrates: ["Incoming maintenance reports become structured triage proposals and reply drafts.", "A coordinator can edit, approve, or reject the proposed output.", "Tickets and review decisions remain available in the work queue and audit history."],
    decisions: ["Deterministic emergency rules alongside OpenAI-backed model integration.", "Fallback behavior and structured-output validation.", "Persistent tickets, work queues, review decisions, and audit storage.", "A coordinator workspace for editing, approving, or rejecting the proposed output."],
    repo: "https://github.com/fashzd/Tirage_Copilot_LMM_Property-Manager-DEMO-",
    screenshots: [
      { label: "Inbox", file: "assets/projects/triage-copilot/coordinator-inbox.png", caption: "The coordinator inbox, with maintenance tickets and review controls." },
      { label: "Work queue", file: "assets/projects/triage-copilot/work-queue.png", caption: "A persistent work queue for triaged maintenance requests." },
      { label: "Review", file: "assets/projects/triage-copilot/review-workspace.png", caption: "The human review workspace for proposed triage decisions." },
      { label: "Detail", file: "assets/projects/triage-copilot/review-detail.png", caption: "Detailed triage output and review information." },
      { label: "Pending", file: "assets/projects/triage-copilot/pending-review.png", caption: "Requests awaiting a coordinator’s review." },
    ],
  },
  support: {
    title: "Customer Support Copilot",
    kicker: "PORTFOLIO PROJECT / ECOMMERCE SUPPORT",
    intro: "A full-stack portfolio application for an ecommerce support workflow. It helps an operator move from an incoming ticket to a suggested response, with classification, missing-information checks, escalation guidance, and human review.",
    challenge: "Help a support agent get from an incoming ticket to a safe, reviewable reply. Model output needs to be constrained, validated, and traceable before an operator relies on it.",
    contribution: "Defined the product scope and output contracts, then built the interface, prompts, Node.js API, validation and fallback paths, SQLite persistence, review history, and sample-ticket QA flows.",
    demonstrates: ["Tickets produce structured analysis, response drafts, and escalation guidance.", "Operators can record a review action and return to the saved review history.", "Sample tickets and fallback handling make the workflow available for QA and exploration."],
    decisions: ["Structured JSON output contracts with JSON Schema-based backend validation.", "Traceable fallbacks when the model returns invalid output.", "Node.js API endpoints and SQLite-backed review and action history.", "Sample-ticket QA flows, automated tests, and a lightweight vanilla JavaScript interface."],
    repo: "https://github.com/fashzd/LLM_APP_Customer_Support_COPILOT",
    screenshots: [
      { label: "Console", file: "assets/projects/customer-support-copilot/operations-console.png", caption: "The operations console for incoming support tickets." },
      { label: "Samples", file: "assets/projects/customer-support-copilot/sample-picker.png", caption: "Sample tickets for QA and manual exploration." },
      { label: "Analysis", file: "assets/projects/customer-support-copilot/analysis-output.png", caption: "Structured ticket analysis, suggested replies, and escalation information." },
      { label: "History", file: "assets/projects/customer-support-copilot/review-history.png", caption: "Persistent review history for operational traceability." },
      { label: "Review", file: "assets/projects/customer-support-copilot/review-action-saved.png", caption: "A saved operator review action." },
    ],
  },
};

const dialog = document.querySelector(".project-dialog");
let dialogTrigger = null;
function showScreenshot(project, index) {
  const screenshot = project.screenshots[index];
  const image = dialog.querySelector("[data-dialog-image]");
  image.src = screenshot.file;
  image.alt = `${project.title}: ${screenshot.caption}`;
  image.removeAttribute("width");
  image.removeAttribute("height");
  dialog.querySelector("[data-dialog-caption]").textContent = screenshot.caption;
  dialog.querySelectorAll(".gallery-tabs button").forEach((button, buttonIndex) => button.setAttribute("aria-pressed", String(buttonIndex === index)));
}

function openProject(projectId, trigger) {
  const project = projectDetails[projectId];
  if (!project) return;
  dialogTrigger = trigger;
  dialog.querySelector("#dialog-title").textContent = project.title;
  dialog.querySelector("[data-dialog-kicker]").textContent = project.kicker;
  dialog.querySelector("[data-dialog-intro]").textContent = project.intro;
  dialog.querySelector("[data-dialog-repo]").href = project.repo;
  const enquirySubject = `AI engineering enquiry — ${project.title}`;
  const enquiryBody = `Hi Fatin,\n\nI saw your ${project.title} case study and would like to discuss a project.\n\nOur workflow or product:\n\nWhat we want to improve:\n\nTimeline and team time zone:\n`;
  dialog.querySelector("[data-dialog-enquiry]").href = `mailto:fatinruhul@gmail.com?subject=${encodeURIComponent(enquirySubject)}&body=${encodeURIComponent(enquiryBody)}`;
  const challenge = document.createElement("div");
  const challengeTitle = document.createElement("h3");
  challengeTitle.textContent = "The business problem";
  const challengeCopy = document.createElement("p");
  challengeCopy.textContent = project.challenge;
  challenge.append(challengeTitle, challengeCopy);
  const contribution = document.createElement("div");
  const contributionTitle = document.createElement("h3");
  contributionTitle.textContent = "My contribution";
  const contributionCopy = document.createElement("p");
  contributionCopy.textContent = project.contribution;
  contribution.append(contributionTitle, contributionCopy);
  const behavior = document.createElement("div");
  const behaviorTitle = document.createElement("h3");
  behaviorTitle.textContent = "What the build demonstrates";
  const outcomes = document.createElement("ul");
  project.demonstrates.forEach((outcome) => {
    const item = document.createElement("li");
    item.textContent = outcome;
    outcomes.append(item);
  });
  behavior.append(behaviorTitle, outcomes);
  const engineering = document.createElement("div");
  const engineeringTitle = document.createElement("h3");
  engineeringTitle.textContent = "Engineering decisions";
  const decisions = document.createElement("ul");
  project.decisions.forEach((decision) => {
    const item = document.createElement("li");
    item.textContent = decision;
    decisions.append(item);
  });
  engineering.append(engineeringTitle, decisions);
  dialog.querySelector("[data-dialog-case-study]").replaceChildren(challenge, contribution, behavior, engineering);
  const tabs = dialog.querySelector(".gallery-tabs");
  tabs.replaceChildren();
  project.screenshots.forEach((screenshot, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = screenshot.label;
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => showScreenshot(project, index));
    tabs.append(button);
  });
  showScreenshot(project, 0);
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("modal-open");
  dialog.querySelector(".dialog-close").focus({ preventScroll: true });
}

if (typeof dialog?.showModal === "function") {
  document.querySelectorAll("[data-open-project]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openProject(button.dataset.openProject, button);
    });
  });
}
dialog?.querySelector(".dialog-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
dialog?.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  dialogTrigger?.focus({ preventScroll: true });
});

const certificateDialog = document.querySelector(".certificate-dialog");
let certificateTrigger = null;
if (typeof certificateDialog?.showModal === "function") {
  document.querySelectorAll("[data-certificate]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const card = link.closest(".certificate-card");
      const title = card.querySelector("h3").textContent;
      const original = link.getAttribute("href");
      certificateTrigger = link;
      certificateDialog.querySelector("#certificate-dialog-title").textContent = title;
      const image = certificateDialog.querySelector("[data-certificate-full-image]");
      image.src = original;
      image.alt = `${title}: original certificate of completion awarded to Fatin Ruhul Shahazad`;
      certificateDialog.querySelector("[data-certificate-source]").href = card.querySelector("[data-certificate-verify]").href;
      const download = certificateDialog.querySelector("[data-certificate-download]");
      download.href = original;
      download.download = card.querySelector("a[download]").download;
      certificateDialog.showModal();
      certificateDialog.scrollTop = 0;
      document.body.classList.add("modal-open");
      certificateDialog.querySelector("[data-close-certificate]").focus({ preventScroll: true });
    });
  });
  certificateDialog.querySelector("[data-close-certificate]").addEventListener("click", () => certificateDialog.close());
  certificateDialog.addEventListener("click", (event) => {
    if (event.target !== certificateDialog) return;
    const bounds = certificateDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) certificateDialog.close();
  });
  certificateDialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    certificateTrigger?.focus({ preventScroll: true });
  });
}

const copyButton = document.querySelector(".copy-email");
if (copyButton && window.isSecureContext && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  let copyFeedbackTimeout;
  copyButton.addEventListener("click", async () => {
    const status = document.querySelector(".copy-status");
    try {
      await navigator.clipboard.writeText("fatinruhul@gmail.com");
      status.textContent = "Copied!";
    } catch {
      status.textContent = "Select the address to copy.";
    }
    clearTimeout(copyFeedbackTimeout);
    copyFeedbackTimeout = setTimeout(() => { status.textContent = ""; }, 3000);
  });
}

document.querySelector("[data-year]").textContent = String(new Date().getFullYear());
