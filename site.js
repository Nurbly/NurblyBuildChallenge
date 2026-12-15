// Edit these links. Every element with a matching data-link attribute, on every page, picks them up.
const REGISTER_URL = "https://docs.google.com/forms/d/e/1FAIpQLSf69wwVc-SbedNtUcvbTx0MuECi4CSDu4kUj3SwHBGGuRNF3g/viewform";
const SPONSOR_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfUw2hdGM48Wno9_Rd5Qn9v3o48OMjSxv4tCVeEhbPk320oQA/viewform";
const RULES_URL = "rules.html";
const DISCORD_URL = "https://discord.gg/ahUPYyKqCp"; // Leave empty to hide the Discord mention.
const CONTACT_EMAIL = "support@nurbly.com";

// Analytics. Paste the website ID from the Umami dashboard to switch it on. Leave it empty to load nothing.
const ANALYTICS_ID = "f473f35d-8f23-432b-bfcc-321a60b03573";
const ANALYTICS_SCRIPT = "https://cloud.umami.is/script.js";
const ANALYTICS_DOMAIN = "build.nurbly.com"; // Visits on any other host, such as a local preview, are not counted.

// The entry ID of the registration form's "How did you hear about the challenge" question. A visitor who
// arrives on a tagged link gets that question filled in with the tag. Leave empty to stop that.
const REGISTER_SOURCE_FIELD = "entry.614604985";

// A tagged link looks like https://build.nurbly.com/?utm_source=reddit&utm_medium=paid and the README
// lists one per channel. Tags are cut down to lowercase letters, digits, dots, dashes and underscores.
const TAG_KEYS = ["utm_source", "utm_medium", "utm_campaign"];
const query = new URLSearchParams(location.search);
const tags = {};
TAG_KEYS.forEach(key => {
  const value = (query.get(key) || "").toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 40);
  if (value) tags[key] = value;
});
// A page can name itself as the source with data-source on its <html> tag, as cad-competition.html does. The
// name stands in when a visitor arrives from outside the site with no utm_source. Someone who came from another
// page here keeps no name, because this page isn't what brought them.
const pageSource = document.documentElement.dataset.source;
const cameFromHere = document.referrer !== "" && new URL(document.referrer).host === location.host;
if (!tags.utm_source && pageSource && !cameFromHere) tags.utm_source = pageSource;
// A link with no utm_source is otherwise untagged, whatever else it carries.
const source = tags.utm_source ? TAG_KEYS.map(key => tags[key]).filter(Boolean).join("/") : "";

// The registration form, with the tag filled in as the "Other" answer when there is one.
function registerUrl() {
  if (!source || !REGISTER_SOURCE_FIELD) return REGISTER_URL;
  const url = new URL(REGISTER_URL);
  url.searchParams.set("usp", "pp_url");
  url.searchParams.set(REGISTER_SOURCE_FIELD, "__other_option__");
  url.searchParams.set(REGISTER_SOURCE_FIELD + ".other_option_response", source);
  return url.href;
}

const links = { register: registerUrl(), sponsor: SPONSOR_URL, rules: RULES_URL, discord: DISCORD_URL,
  email: "mailto:" + CONTACT_EMAIL };
document.querySelectorAll("[data-link]").forEach(a => { a.href = links[a.dataset.link]; });
document.querySelectorAll('[data-link="email"]').forEach(a => { a.textContent = CONTACT_EMAIL; });
if (!DISCORD_URL) document.querySelectorAll('[data-needs="discord"]').forEach(el => el.remove());

// Carry the tags to the site's other page, so a visitor who reads the rules first still counts under the
// link they arrived on. The tags travel in the address and nothing is stored in the browser.
if (source) document.querySelectorAll("a[href]").forEach(a => {
  if (a.getAttribute("href").startsWith("#")) return;
  const url = new URL(a.href);
  if (url.protocol !== location.protocol || url.host !== location.host) return;
  TAG_KEYS.forEach(key => { if (tags[key]) url.searchParams.set(key, tags[key]); });
  a.href = url.href;
});

// Umami records a click on any element that has data-umami-event, with its data-umami-event-* values.
// Each click carries the visitor's tag and the part of the page the link sits in.
const CLICK_EVENTS = { register: "register-click", discord: "discord-click", sponsor: "sponsor-click" };
document.querySelectorAll("[data-link]").forEach(a => {
  const name = CLICK_EVENTS[a.dataset.link];
  if (!name) return;
  const region = a.closest("header, footer, section");
  a.dataset.umamiEvent = name;
  a.dataset.umamiEventSource = source || "untagged";
  a.dataset.umamiEventPlace = region ? region.id || region.tagName.toLowerCase() : "page";
});

if (ANALYTICS_ID) {
  const script = document.createElement("script");
  script.defer = true;
  script.src = ANALYTICS_SCRIPT;
  script.dataset.websiteId = ANALYTICS_ID;
  script.dataset.domains = ANALYTICS_DOMAIN;
  script.dataset.doNotTrack = "true"; // Visitors whose browser sends Do Not Track are left out.
  document.head.append(script);
}
