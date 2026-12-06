const translations = {
  sk: {},
  en: {
    navFeatures:"Features",navHow:"How it works",navRequirements:"Requirements",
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
    requirementsEyebrow:"BEFORE YOU START",requirementsTitle:"What do you need?",
    wgReq1:"WireGuard for Windows",wgReq2:"A valid .conf profile",wgReq3:"Windows may request UAC approval for the network tunnel",
    ovpnReq1:"OpenVPN Community for Windows",ovpnReq2:"A valid .ovpn profile",ovpnReq3:"A driver and UAC approval may be required, depending on the configuration",
    important:"Important notice",noticeText:"Dzedo VPN is a client interface, not a VPN provider. It does not operate its own servers and does not guarantee anonymity or protection against DNS, IPv6, or traffic leaks. The project is in development and requires thorough testing before everyday use.",
    ctaEyebrow:"JOIN THE PROJECT",ctaTitle:"Build Dzedo VPN with us.",ctaText:"Explore the source code, report an issue, or contribute an improvement.",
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
