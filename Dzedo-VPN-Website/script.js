const translations = {
  sk: {},
  en: {
    navFeatures:"Features",navHow:"How it works",navRequirements:"Requirements",navFaq:"FAQ",navDownload:"Download",
    eyebrow:"WINDOWS VPN CLIENT INTERFACE",headline:'Your connection.<br><span>Your control.</span>',
    lead:"One clear interface for your WireGuard and OpenVPN profiles. Choose a profile, connect, and keep your connection status in view.",
    download:"Get it on GitHub",source:"View source code",heroNote:"Independent client interface. We do not operate VPN servers.",
    mockDashboard:"DASHBOARD",mockWelcome:"Welcome back",mockReady:"Ready",mockConnection:"CONNECTION STATUS",mockDisconnected:"Disconnected",mockChoose:"Choose a profile to begin",mockConnect:"CONNECT",chipProtocols:"Two supported protocols",
    statProtocols:"VPN protocols",statPlatform:"Desktop application",statLicense:"Project license",statSource:"Public source code",
    featuresEyebrow:"WHAT IT CAN DO",featuresTitle:'Everything important.<br><span>In one place.</span>',
    wireguardText:"Import a .conf profile and manage the connection through the official WireGuard for Windows service.",
    openvpnText:"Import an .ovpn profile, enter your credentials, and monitor the connection state.",
    profilesTitle:"Profile management",profilesText:"Keep your configuration files organized and switch between them easily.",featureOrganized:"ORGANIZED",
    userModesTitle:"Two launch modes",userModesText:"Run the app as a standard user or use the separate administrator launcher.",
    howEyebrow:"A SIMPLE WORKFLOW",howTitle:"Connect in three steps.",
    step1Title:"Get a configuration",step1Text:"Download a .conf or .ovpn profile from your VPN provider.",
    step2Title:"Import your profile",step2Text:"Select the configuration file in Dzedo VPN.",
    step3Title:"Connect",step3Text:"Choose the profile and press Connect. For OpenVPN, enter the required credentials.",
    downloadEyebrow:"GET STARTED",downloadTitle:'Ready to try<br><span>Dzedo VPN?</span>',
    downloadText:"Explore available releases and download a package directly from the official GitHub repository.",
    viewReleases:"View releases",releaseNote:"If no release is published yet, explore the project source code.",
    releaseLabel:"OFFICIAL RELEASES",releaseDescription:"WireGuard + OpenVPN • Windows desktop client",
    releaseVersion:"Latest available version",releaseCheck:"Check on GitHub ↗",
    requirementsEyebrow:"BEFORE YOU START",requirementsTitle:"What do you need?",
    faqEyebrow:"QUICK ANSWERS",faqTitle:"Frequently asked questions.",
    faqQ1:"Is Dzedo VPN a VPN provider?",faqA1:"No. Dzedo VPN is a client interface for managing VPN profiles. VPN servers and configuration are provided by your VPN provider.",
    faqQ2:"Which protocols does the project cover?",faqA2:"The project focuses on WireGuard and OpenVPN. Feature availability depends on the specific app version and installed components.",
    faqQ3:"Will it work without administrator rights?",faqA3:"Some parts of the app may run without administrator rights, but creating or managing a network VPN tunnel may require Windows privileges. This depends on the protocol and configuration.",
    faqQ4:"Where can I report a bug or suggest a feature?",faqA4:"Use GitHub Issues in the Dzedo VPN repository. Include the app version, reproduction steps and relevant logs, but never publish private VPN keys or login credentials.",
    wgReq1:"WireGuard for Windows",wgReq2:"A valid .conf profile",wgReq3:"Windows may request UAC approval for the network tunnel",
    ovpnReq1:"OpenVPN Community for Windows",ovpnReq2:"A valid .ovpn profile",ovpnReq3:"A driver and UAC approval may be required, depending on the configuration",
    important:"Important notice",noticeText:"Dzedo VPN is a client interface, not a VPN provider. It does not operate its own servers and does not guarantee anonymity or protection against DNS, IPv6, or traffic leaks. The project is in development and requires thorough testing before everyday use.",
    ctaEyebrow:"JOIN THE PROJECT",ctaTitle:"Build Dzedo VPN with us.",ctaText:"Explore the source code, report an issue, or contribute an improvement.",
    manifestoEyebrow:"ONE PANEL. YOUR PROFILES.",manifestoTitle:'Less clutter.<br><span>More control.</span>',
    manifestoText:"Dzedo VPN brings profile management and connection status into one clean workspace. Choose your own configuration and see what the app is doing.",
    manifestoPoint1:"Clear connection status",manifestoPoint2:"Organized profiles",manifestoPoint3:"Two familiar VPN technologies",
    footerText:"Independent open-source project. Not affiliated with Proton, WireGuard, or OpenVPN."
  }
};
let language = "sk";
document.getElementById("langBtn").addEventListener("click", () => {
  language = language === "sk" ? "en" : "sk";
  document.documentElement.lang = language;
  document.getElementById("langBtn").textContent = language === "sk" ? "EN" : "SK";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (language === "sk") {
      // Restore Slovak text from the embedded defaults captured at first load.
      if (el.dataset.sk !== undefined) el.innerHTML = el.dataset.sk;
    } else if (translations.en[key]) {
      if (el.dataset.sk === undefined) el.dataset.sk = el.innerHTML;
      el.innerHTML = translations.en[key];
    }
  });
});
document.querySelectorAll("[data-i18n]").forEach(el => el.dataset.sk = el.innerHTML);

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".topbar nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("nav-open", !isOpen);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}
