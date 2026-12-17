const CLOUDIFY_BASE_URL = (
  process.env.NEXT_PUBLIC_CLOUDIFY_URL ||
  "http://hp9kznowoq9d56d62na5hqje.72.62.197.236.sslip.io"
).replace(/\/+$/, "");

// Route HTTP or sslip.io Cloudify URLs through the same-origin /cdn rewrite
// so HTTPS deployments never fail with Mixed Content or ERR_CERT_AUTHORITY_INVALID.
const SHOULD_PROXY_CDN =
  !CLOUDIFY_BASE_URL ||
  CLOUDIFY_BASE_URL.startsWith("http://") ||
  /^https?:\/\/[^/]*\.sslip\.io/i.test(CLOUDIFY_BASE_URL);

export const CLOUDIFY_ASSETS = {
  // 3D Models & Animations
  "/models/react.glb": "v1/react_59141795",
  "/models/animations/character.glb": "v1/character_3bad5e19",
  "/models/animations/idle.fbx": "v1/idle_a049c940",
  "/models/cube.glb": "v1/cube_50e19c69",
  "/models/computer.glb": "v1/computer_442be3e4",
  "/models/gaming_setup1.glb": "v1/gaming_setup1_8e766ec5",

  // Textures & Videos
  "/textures/cube.png": "v1/cube_9b6e5784",
  "/textures/desk/screen.png": "v1/screen_9b0fa4a8",
  "/textures/rings.png": "v1/rings_e079c64f",
  "/textures/project/project1.mp4": "v1/project1_0a793d48",
  "/assets/ProjectSource/iPhone15.mp4": "v1/iPhone15_54af0f17",
  "/assets/ProjectSource/SpaceX.mp4": "v1/SpaceX_5ef118d0",

  // Images & Icons
  "/assets/FAIZI_LOGO.webp": "v1/FAIZI_LOGO_61223436",
  "/assets/react.svg": "v1/react_ff953b52",
  "/assets/review1.png": "v1/review1_1a767a4a",
  "/assets/review2.png": "v1/review2_338059f4",
  "/assets/review3.png": "v1/review3_911ee03e",
  "/assets/review4.png": "v1/review4_b19a05d5",
  "/assets/ProjectSource/iPhone15.svg": "v1/iPhone15_8203f6c3",
  "/assets/ProjectSource/SpaceX_logo.svg": "v1/SpaceX_logo_873d76bd",
  "/assets/spotlight1.png": "v1/spotlight1_72246d6d",
  "/assets/spotlight2.png": "v1/spotlight2_63d5b771",
  "/assets/tailwindcss.png": "v1/tailwindcss_fa70fab7",
  "/assets/javascript.svg": "v1/javascript_996ca062",
  "/assets/threejs.svg": "v1/threejs_4d57e085",
  "/assets/gsap.svg": "v1/gsap_32d434cd",
  "/assets/html.svg": "v1/html_176d010b",
  "/assets/Sara.png": "v1/Sara_8da068a6",
  "/assets/MD.png": "v1/MD_076e4a3c",
  "/assets/notion.svg": "v1/notion_88d4a892",
  "/assets/grid1.png": "v1/grid1-faizi-avatar_1ebaef71",
  "/assets/grid2.png": "v1/grid2-updated_43618a65",
  "/assets/grid3.png": "v1/grid3_e5b2125f",
  "/assets/grid4.png": "v1/grid4_758ba426",
  "/assets/tick.svg": "v1/tick_ba4388bd",
  "/assets/copy.svg": "v1/copy_cf8436bc",
  "/assets/star.png": "v1/star_3243772f",
  "/assets/terminal.png": "v1/terminal_107092a8",
  "/assets/arrow-up.png": "v1/arrow-up_e447a7f6",
  "/assets/github.svg": "v1/github_b7d477e4",
  "/assets/linkedin.png": "v1/linkedin_dbed1f6a",
  "/assets/close.svg": "v1/close_615440ce",
  "/assets/menu.svg": "v1/menu_fde20c88",
  "/assets/left-arrow.png": "v1/left-arrow_02706aff",
  "/assets/right-arrow.png": "v1/right-arrow_50603357",

  // Additional Models, Animations, Textures, Videos & Icons
  "/models/desk.glb": "v1/desk_0d417d9d",
  "/models/animations/Breakdance_Spin.fbx": "v1/Breakdance_Spin_c407433d",
  "/models/animations/dance01.fbx": "v1/dance01_b89b002b",
  "/models/animations/Robot02.fbx": "v1/Robot02_21943614",
  "/models/animations/Robot_Dance.fbx": "v1/Robot_Dance_72262658",
  "/models/animations/Start_Walking.fbx": "v1/Start_Walking_49bfc26a",
  "/models/animations/Turn_To_Running.fbx": "v1/Turn_To_Running_cb4218ad",
  "/models/animations/Tut_Hip-Hop_Dance.fbx": "v1/Tut_Hip-Hop_Dance_32c288c6",
  "/models/animations/victory.fbx": "v1/victory_1326934f",
  "/textures/desk/chair.png": "v1/chair_86fa20fb",
  "/textures/desk/cpu.png": "v1/cpu_0c8e2fba",
  "/textures/desk/cushion.png": "v1/cushion_924560a7",
  "/textures/desk/monitor.png": "v1/monitor_2fa07d4f",
  "/textures/desk/table.png": "v1/table_de2eef3b",
  "/textures/project/project2.mp4": "v1/project2_eead151a",
  "/textures/project/project3.mp4": "v1/project3_b0f3e547",
  "/textures/project/project4.mp4": "v1/project4_d8819710",
  "/textures/project/project5.mp4": "v1/project5_90490350",
  "/assets/figma.svg": "v1/figma_598f777a",
  "/assets/framer.png": "v1/framer_fb6c9ac7",
  "/assets/framer.svg": "v1/framer_f0f67483",
  "/assets/instagram.svg": "v1/instagram_e702b8a0",
  "/assets/project-logo1.png": "v1/project-logo1_2fa47fa4",
  "/assets/project-logo2.png": "v1/project-logo2_cbe56bdf",
  "/assets/project-logo3.png": "v1/project-logo3_fc50a7d8",
  "/assets/project-logo4.png": "v1/project-logo4_2da623a2",
  "/assets/project-logo5.png": "v1/project-logo5_5db8b518",
  "/assets/spotlight3.png": "v1/spotlight3_69f2d14e",
  "/assets/spotlight4.png": "v1/spotlight4_d9b3cba5",
  "/assets/spotlight5.png": "v1/spotlight5_9d973ce7",
  "/assets/twitter.svg": "v1/twitter_c4c498b4",
  "/assets/typescript.png": "v1/typescript_b98178e4",
  "/vite.svg": "v1/vite_1b59b7c7",

  // Live Site Logos & Scrolling Videos
  "/live/cloudify-logo": "v1/cloudify-logo_0b8e0fba",
  "/live/cloudify-scroll": "v1/cloudify-scroll_a0a55d3f",
  "/live/ml7production-logo": "v1/ml7production-logo_d6bffca4",
  "/live/ml7production-scroll": "v1/ml7production-scroll_b6a3c885",
  "/live/ramaoverseas-logo": "v1/ramaoverseas-logo_3fee9015",
  "/live/ramaoverseas-scroll": "v1/ramaoverseas-scroll_d161bbd7",
  "/live/rashmikamixandmatch-logo": "v1/rashmikamixandmatch-logo_0156e130",
  "/live/rashmikamixandmatch-scroll": "v1/rashmikamixandmatch-scroll_53a61d1e",
  "/live/rockgain-logo": "v1/rockgain-logo_6b2619cb",
  "/live/rockgain-scroll": "v1/rockgain-scroll_cde6a117",
  "/live/arorayarntraders-logo": "v1/arorayarntraders-logo_9893556e",
  "/live/arorayarntraders-scroll": "v1/arorayarntraders-scroll_30af6dc2",
  "/live/digitalvibesolutions-logo": "v1/digitalvibesolutions-logo_f943bcfb",
  "/live/digitalvibesolutions-scroll": "v1/digitalvibesolutions-scroll_22bf5729",
  "/live/luxuryaddress-logo": "v1/luxuryaddress-logo_2724120e",
  "/live/luxuryaddress-scroll": "v1/luxuryaddress-scroll_b205bdaf",
  "/live/prerentedproperty-logo": "v1/prerentedproperty-logo_31211a4a",
  "/live/prerentedproperty-scroll": "v1/prerentedproperty-scroll_8142f8e4",
};

/**
 * Resolve a local asset path to its hosted Cloudify CDN URL.
 */
export function cloudifyUrl(assetPath) {
  const normalized = assetPath.replace(/^\.\//, "/");
  const key = normalized.startsWith("/") ? normalized : `/${normalized}`;
  const publicId = CLOUDIFY_ASSETS[key];
  if (!publicId) {
    return assetPath;
  }
  return SHOULD_PROXY_CDN
    ? `/cdn/raw/${publicId}`
    : `${CLOUDIFY_BASE_URL}/cdn/raw/${publicId}`;
}

/**
 * Normalize a stored Cloudify URL (e.g. from MongoDB) so insecure HTTP or
 * sslip.io URLs are routed through the same-origin /cdn proxy.
 */
export function normalizeCloudifyUrl(value) {
  if (typeof value !== "string" || !value) return value;
  const sslipMatch = value.match(/^https?:\/\/[^/]*\.sslip\.io(\/cdn\/.+)$/i);
  if (sslipMatch) {
    return sslipMatch[1];
  }
  if (CLOUDIFY_BASE_URL && value.startsWith(`${CLOUDIFY_BASE_URL}/cdn/`)) {
    const path = value.slice(CLOUDIFY_BASE_URL.length);
    return SHOULD_PROXY_CDN ? path : value;
  }
  return value;
}

/**
 * Recursively normalize Cloudify URLs in serialized portfolio documents.
 */
export function normalizeCloudifyDoc(doc) {
  if (Array.isArray(doc)) {
    return doc.map(normalizeCloudifyDoc);
  }
  if (doc && typeof doc === "object" && !(doc instanceof Date)) {
    const out = {};
    for (const [k, v] of Object.entries(doc)) {
      out[k] = normalizeCloudifyDoc(v);
    }
    return out;
  }
  if (typeof doc === "string") {
    return normalizeCloudifyUrl(doc);
  }
  return doc;
}
