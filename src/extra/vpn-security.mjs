// Expanded copy for VPN & Security deal pages: plans, uses, compare, tips, verdict and extra faqs.
// Rendered by build.mjs as extra sections; link markers work as in src/content.
export default {
  'surfshark-black-friday': {
    plans: [
      `Surfshark sells three tiers. Surfshark Starter is the VPN on its own, plus CleanWeb, which blocks ads, trackers and malicious sites at the network level. Surfshark One adds Surfshark Antivirus, Alert (data breach monitoring for your email addresses and cards) and Search, a private search engine without ads. Surfshark One+ adds Incogni, a service that sends removal requests to data brokers on your behalf and keeps following up.`,
      `Every tier allows unlimited simultaneous connections, which is the main reason families and small teams pick Surfshark over rivals that cap devices at five to ten. Apps are available for Windows, macOS, Linux, iOS, Android, Fire TV, Apple TV and browsers, and the router setup covers smart TVs and consoles. Longer terms bring the lowest monthly rate, but they are billed upfront in one payment.`,
    ],
    uses: [
      [`Whole-household protection`, `One account covers every phone, laptop and TV in the house thanks to unlimited devices.`],
      [`Safer public Wi-Fi`, `Encrypts traffic in cafes, hotels and airports so other users on the network cannot read it.`],
      [`Streaming while travelling`, `Connects to servers in your home country to reach the streaming catalogues you already pay for.`],
      [`Ad and tracker blocking`, `CleanWeb removes many ads and trackers before they load, which also speeds up pages.`],
    ],
    compare: [
      `Against [deal:nordvpn-black-friday|NordVPN], Surfshark usually costs a little less and allows unlimited devices, while NordVPN has a larger server network and slightly faster speeds in most independent tests. [deal:privatevpn-black-friday|PrivateVPN] is cheaper still and good for streaming, but its network is far smaller and the apps are more basic. If you mainly want a password manager rather than a VPN, [deal:nordpass-black-friday|NordPass] is the more relevant product.`,
      `Surfshark's strongest point is value per device. A single subscription replaces several separate VPN accounts, and the One bundle replaces a stand-alone antivirus and breach-alert service.`,
    ],
    tips: [
      `Turn on the kill switch so your real IP address is never exposed if the VPN connection drops.`,
      `Use the WireGuard protocol for the best speed on most devices.`,
      `Enable Bypasser (split tunnelling) for banking apps that block VPN traffic.`,
      `Set a calendar reminder before renewal, because long plans renew at the standard rate.`,
    ],
    verdict: [
      `Surfshark is the easiest VPN to recommend for households and anyone with many devices. The core VPN is fast and reliable, the extras in Surfshark One are useful rather than filler, and the 30-day money-back guarantee lets you test streaming and speeds before committing to a long plan.`,
    ],
    skip: [
      `People who need a dedicated IP on every plan, since it is a paid add-on`,
      `Users who want the very largest server network for niche locations`,
    ],
    setup: [
      `After paying, download the Surfshark app for each device and sign in with the same account. Open Settings, choose WireGuard as the protocol, switch on the kill switch and turn on CleanWeb. Use the Quick-connect button for the fastest server, or pick a country when you need content from a particular region.`,
    ],
    faqs: [
      [`Does Surfshark keep logs?`, `Surfshark has a no-logs policy that has been checked by independent auditors, and its servers run on RAM only, so data is wiped on every reboot.`],
      [`How many devices can I use with Surfshark?`, `There is no limit. You can install Surfshark on as many devices as you like under one account.`],
      [`What is the difference between Surfshark Starter and Surfshark One?`, `Starter is the VPN with CleanWeb ad blocking. Surfshark One adds antivirus, data breach alerts and private search.`],
    ],
  },
  'privatevpn-black-friday': {
    deep: [
      [`PrivateVPN privacy and speed`, `Because PrivateVPN owns or directly manages much of its small network, it can keep server quality consistent, and WireGuard connections are fast enough for HD and 4K streaming on nearby servers. Speeds drop on distant locations, as with any VPN, so pick a server close to the content you want. The no-logs policy covers browsing activity, DNS requests and traffic, and the Swedish company keeps account data to what is needed for billing.`],
    ],
    plans: [
      `PrivateVPN keeps its pricing simple: there is one product with every feature included, sold on monthly, quarterly and multi-year terms. The longer the term, the lower the monthly rate, and the long-term plans are the ones that carry the large Black Friday discounts and bonus months.`,
      `Each account covers up to ten simultaneous connections and includes unlimited bandwidth, port forwarding, a kill switch, OpenVPN, WireGuard and IKEv2 protocols, and Stealth VPN for networks that try to block VPN traffic. Apps cover Windows, macOS, iOS, Android and Fire TV, with router setup guides for other devices. PrivateVPN is based in Sweden and follows a strict no-logs policy.`,
    ],
    uses: [
      [`Streaming`, `Works with major streaming services in several countries, which is one of its strongest points for its size.`],
      [`Torrenting`, `P2P is allowed on all servers and port forwarding helps download speeds.`],
      [`Restricted networks`, `Stealth VPN disguises VPN traffic on networks that block it.`],
      [`Remote help`, `Free remote setup support where an agent helps install the app on your computer.`],
    ],
    compare: [
      `PrivateVPN is a budget VPN with a small but well-run network. Compared with [deal:surfshark-black-friday|Surfshark] and [deal:nordvpn-black-friday|NordVPN], it has far fewer servers and fewer extras such as ad blocking or breach alerts, but it is cheaper on long plans and is unusually good at unblocking streaming services. [deal:hide-me-vpn-black-friday|hide.me] offers a similar privacy focus with more server locations and a free plan.`,
    ],
    tips: [
      `Use WireGuard for speed and switch to Stealth VPN only when a network blocks connections.`,
      `Turn on port forwarding in the app if you use torrent clients.`,
      `Ask for the free remote setup if you are not comfortable configuring a router.`,
      `Test streaming in the first 30 days so you can claim a refund if your service does not work.`,
    ],
    verdict: [
      `PrivateVPN is a good choice for people who want a cheap, private VPN for streaming and downloads and do not need a large server network or security extras. Its long-term plans are some of the lowest-cost options in the VPN market, and the 30-day money-back guarantee removes most of the risk.`,
    ],
    skip: [
      `Users who want built-in ad blocking or antivirus`,
      `People who need servers in many smaller countries`,
    ],
    setup: [
      `Install the PrivateVPN app, sign in and open the advanced view to choose WireGuard or OpenVPN. Switch on the kill switch and IPv6 leak protection, then connect to a server in the country you need. If you get stuck, the support team can connect remotely and set the app up for you.`,
    ],
    faqs: [
      [`Where is PrivateVPN based?`, `PrivateVPN is based in Sweden and states that it does not keep logs of user activity.`],
      [`How many devices does PrivateVPN allow?`, `Up to ten devices can be connected at the same time on one account.`],
      [`Does PrivateVPN allow torrenting?`, `Yes. P2P traffic is allowed and the app supports port forwarding.`],
    ],
  },
  'adguard-vpn-black-friday': {
    plans: [
      `AdGuard VPN has a free plan with a monthly data limit and a small choice of locations, and a paid plan with unlimited data, every location and more simultaneous devices. Paid plans are sold monthly, yearly and on longer terms, and the long terms carry the deepest discounts. AdGuard also sells its ad blocker and AdGuard DNS separately, and bundles are often available during sales.`,
      `Instead of OpenVPN or WireGuard, AdGuard VPN uses its own protocol, AdGuard VPN Protocol, which is designed to look like normal HTTPS traffic so it is harder to detect and block. Apps are available for Windows, macOS, Android, iOS and as browser extensions, and the extensions can route only browser traffic through the VPN.`,
    ],
    uses: [
      [`Pairing with AdGuard ad blocker`, `Runs alongside AdGuard's ad blocker for both privacy and ad-free browsing.`],
      [`Browser-only VPN`, `The browser extension protects web traffic without routing every app through the VPN.`],
      [`Bypassing VPN blocks`, `The HTTPS-like protocol helps on networks that block standard VPN protocols.`],
      [`Selective routing`, `Exclusions let you choose which sites or apps use the VPN.`],
    ],
    compare: [
      `AdGuard VPN is a natural add-on for people already using AdGuard's ad blocker. Compared with [deal:surfshark-black-friday|Surfshark] or [deal:nordvpn-black-friday|NordVPN], it has fewer locations and is less established for streaming, but its custom protocol and flexible exclusions are useful. If you want a small, privacy-first VPN with standard protocols instead, look at [deal:icevpn-black-friday|IceVPN] or [deal:hide-me-vpn-black-friday|hide.me].`,
    ],
    tips: [
      `Start with the free plan to test speeds from your location before buying.`,
      `Use exclusions for local banking and streaming apps that dislike VPNs.`,
      `Install the browser extension on work computers where you cannot install full apps.`,
      `Look for bundle offers that include the AdGuard ad blocker if you need both.`,
    ],
    verdict: [
      `AdGuard VPN is a sensible, well-priced VPN from a respected privacy company, and it is especially good value if you already use AdGuard products. It is less suited to people whose main goal is unblocking many streaming catalogues.`,
    ],
    skip: [
      `Streamers who need the widest choice of unblocked catalogues`,
      `Users who must use WireGuard or OpenVPN for compliance reasons`,
    ],
    setup: [
      `Create an AdGuard account, install the app or browser extension and sign in. Pick the fastest location shown at the top of the list, then open Exclusions to decide whether the VPN should cover all sites except the ones you list, or only the sites you list. On mobile, enable the option to start the VPN automatically on untrusted Wi-Fi networks.`,
    ],
    faqs: [
      [`Is AdGuard VPN free?`, `There is a free plan with limited data and locations. The paid plan removes the data limit and unlocks all locations.`],
      [`Does AdGuard VPN use WireGuard?`, `No. It uses AdGuard's own protocol, which is built to resemble ordinary HTTPS traffic.`],
      [`Is AdGuard VPN the same as AdGuard ad blocker?`, `No. They are separate products from the same company, often sold together in bundles.`],
    ],
  },
  'nordvpn-black-friday': {
    deep: [
      [`NordVPN security record`, `NordVPN runs its servers from RAM, so no data is written to hard drives, and its no-logs claims have been checked in repeated independent audits. Post-quantum encryption is being rolled out across its apps to protect today's traffic against future decryption. The company is based in Panama, which has no mandatory data-retention laws.`],
    ],
    plans: [
      `NordVPN sells several plans. Basic is the VPN on its own. Plus adds Threat Protection Pro (malware, tracker and ad blocking that works even when the VPN is off), the NordPass password manager and a data breach scanner. Complete adds 1 TB of encrypted cloud storage from NordLocker, and the Prime tier adds identity theft protection in supported countries.`,
      `All plans cover up to ten devices and include NordLynx (NordVPN's WireGuard-based protocol), OpenVPN, Double VPN, Onion over VPN, Meshnet for private device-to-device connections and a kill switch. Two-year plans give the lowest monthly price and are billed upfront, and Black Friday deals often add bonus months on top.`,
    ],
    uses: [
      [`Fast streaming and downloads`, `NordLynx is one of the fastest VPN protocols in independent tests.`],
      [`Extra privacy`, `Double VPN and Onion over VPN add extra layers for sensitive browsing.`],
      [`Remote access`, `Meshnet links your own devices privately, for example to reach a home computer while travelling.`],
      [`Security bundle`, `Plus combines VPN, malware blocking and a password manager in one subscription.`],
    ],
    compare: [
      `NordVPN and [deal:surfshark-black-friday|Surfshark] share an owner but target slightly different buyers. NordVPN has the bigger server network, more advanced features and generally faster speeds; Surfshark is cheaper and allows unlimited devices. Smaller VPNs such as [deal:privatevpn-black-friday|PrivateVPN] cost less, but none match NordVPN's mix of speed, server choice and audited security. If you only need passwords managed, [deal:nordpass-black-friday|NordPass] can be bought on its own.`,
    ],
    tips: [
      `Choose NordLynx in the app settings for the best speed.`,
      `Turn on Threat Protection Pro even when you do not need the VPN, to block malicious sites.`,
      `Use the Specialty servers menu for P2P, Double VPN or dedicated IP when needed.`,
      `Check the renewal price before checkout; two-year plans renew at a higher annual rate.`,
    ],
    verdict: [
      `NordVPN is the best all-round premium VPN for most people. It is fast, independently audited, good at streaming and packed with useful extras, and Black Friday is the best time of year to lock in a long plan at a low monthly cost.`,
    ],
    skip: [
      `People who only need a VPN for one browser tab, where a free extension may do`,
      `Families with more than ten devices, who may prefer Surfshark's unlimited plan`,
    ],
    setup: [
      `Download NordVPN on each device, sign in and run the quick-connect option. In Settings, set the protocol to NordLynx, enable the kill switch and turn on Threat Protection Pro. Set up Meshnet if you want to reach your home computer remotely, and use the Specialty servers list for P2P or Double VPN when you need them.`,
    ],
    faqs: [
      [`Is NordVPN audited?`, `Yes. NordVPN's no-logs policy has been audited several times by independent firms.`],
      [`How many devices does NordVPN cover?`, `Up to ten devices at the same time on all plans.`],
      [`Does NordVPN have a money-back guarantee?`, `Yes. NordVPN offers a 30-day money-back guarantee on its plans.`],
    ],
  },
  'icevpn-black-friday': {
    deep: [
      [`IceVPN privacy and network`, `IceVPN's network spans more than 85 cities, which is a wide footprint for a smaller provider and helps travellers find a nearby server. The company's Gibraltar base places it outside the EU and US, and its privacy policy says it does not log browsing history, traffic destinations or DNS queries. As a younger service it has less public audit history than the biggest names, so the money-back window is the right time to test it against your own needs.`],
    ],
    plans: [
      `IceVPN is run by Ice Privacy Ltd, based in Gibraltar, and sells a single VPN service on monthly and longer terms. Every plan includes the full server network, which covers 67+ countries and 85+ cities, along with WireGuard and OpenVPN protocols, a kill switch and apps for Windows, macOS, iOS, Android and Linux.`,
      `IceVPN's selling point is a privacy-first approach with a simple product. There is no separate antivirus or identity bundle to pay for, so the price stays low, and the company publishes a no-logs policy for user activity. Longer terms reduce the monthly rate and are the focus of seasonal discounts.`,
    ],
    uses: [
      [`Everyday privacy`, `Hides your IP address and encrypts traffic on home and public networks.`],
      [`Travel`, `A wide spread of cities helps you connect close to where you are, for better speed.`],
      [`Streaming`, `Connect to your home country to watch services you already subscribe to.`],
      [`Simple setup`, `Straightforward apps for people who do not want to manage advanced settings.`],
    ],
    compare: [
      `IceVPN sits alongside other smaller providers such as [deal:privatevpn-black-friday|PrivateVPN] and [deal:hide-me-vpn-black-friday|hide.me]. It offers more city locations than PrivateVPN but has a shorter track record than both. Compared with [deal:nordvpn-black-friday|NordVPN] and [deal:surfshark-black-friday|Surfshark], it lacks extras such as ad blocking and breach alerts, but it is also cheaper and simpler.`,
    ],
    tips: [
      `Choose the server city closest to you for the best speed.`,
      `Use WireGuard unless your network blocks it.`,
      `Keep the kill switch on so traffic stops if the connection drops.`,
      `Check the refund terms before paying so you know how long you have to test it.`,
    ],
    verdict: [
      `IceVPN is a reasonable pick if you want a straightforward, low-cost VPN with a wide choice of cities and no add-ons you will not use. Buyers who want an audited, large-scale provider should compare it with NordVPN or Surfshark first.`,
    ],
    skip: [
      `Users who want independent audits from a long-established provider`,
      `People who need ad blocking or antivirus bundled with the VPN`,
    ],
    setup: [
      `Install the IceVPN app on your device and sign in with the account you created at checkout. Choose WireGuard, turn on the kill switch and connect to the nearest city for everyday browsing. When you travel, switch to a server in your home country to keep access to local services, and test streaming early in your subscription.`,
    ],
    faqs: [
      [`Who owns IceVPN?`, `IceVPN is operated by Ice Privacy Ltd, a company registered in Gibraltar.`],
      [`Which protocols does IceVPN support?`, `IceVPN supports WireGuard and OpenVPN.`],
      [`How many countries does IceVPN cover?`, `IceVPN lists servers in more than 67 countries and 85 cities.`],
    ],
    more: [
      [`Does IceVPN have a kill switch?`, `Yes. The IceVPN apps include a kill switch that blocks internet traffic if the VPN connection drops, so your real IP address is not exposed.`],
    ],
  },
  'hide-me-vpn-black-friday': {
    deep: [
      [`hide.me privacy and audit record`, `hide.me has run since 2012 and its no-logs policy has been verified in an independent audit, which is a meaningful signal in a market where many claims are never checked. The company also operates its own DNS servers to prevent DNS leaks and supports IPv6 on its network. Its Malaysian base keeps it outside the Five Eyes and Fourteen Eyes intelligence-sharing alliances that privacy-conscious users often want to avoid.`],
    ],
    plans: [
      `hide.me has a free plan with a monthly data allowance and a handful of locations, plus a Premium plan with unlimited data, all 2,600+ servers in 92+ locations and up to ten simultaneous connections. Premium is sold monthly, yearly and on multi-year terms, and the long-term plans often include bonus months during Black Friday.`,
      `Premium includes dynamic port forwarding, fixed IP addresses on selected servers, split tunnelling, a kill switch, multi-hop connections and support for WireGuard, IKEv2, OpenVPN and SoftEther. hide.me is based in Malaysia, outside the main intelligence-sharing alliances, and its no-logs policy has been independently audited.`,
    ],
    uses: [
      [`Torrenting`, `Dynamic port forwarding and P2P-friendly servers improve download performance.`],
      [`Fixed IP`, `Some servers give you the same IP each time, useful for services that flag changing IPs.`],
      [`Multi-hop privacy`, `Routes traffic through two servers for extra protection.`],
      [`Try before you buy`, `The free plan lets you test the apps with no payment details.`],
    ],
    compare: [
      `hide.me has a stronger privacy story than most budget VPNs thanks to its audit and jurisdiction, and it offers more locations than [deal:privatevpn-black-friday|PrivateVPN] or [deal:icevpn-black-friday|IceVPN]. [deal:nordvpn-black-friday|NordVPN] is faster and better at streaming overall, while [deal:surfshark-black-friday|Surfshark] covers unlimited devices. hide.me is a good middle ground for privacy-focused users who torrent.`,
    ],
    tips: [
      `Start on the free plan to check speeds from your location.`,
      `Enable port forwarding in the app settings for P2P clients.`,
      `Use split tunnelling for local apps that do not need the VPN.`,
      `Pick a long-term plan only after testing, because it is billed upfront.`,
    ],
    verdict: [
      `hide.me is a privacy-focused VPN with useful extras for power users, such as port forwarding, fixed IPs and multi-hop. Its free plan and 30-day money-back guarantee on Premium make it a low-risk choice to test.`,
    ],
    skip: [
      `Users who mainly want the fastest streaming across many countries`,
      `People looking for bundled antivirus or identity protection`,
    ],
    setup: [
      `Download the hide.me app, sign in and let it pick the best location. In settings, choose WireGuard, enable the kill switch and turn on split tunnelling for apps you want to keep outside the VPN. If you torrent, enable port forwarding and connect to a P2P-friendly location.`,
    ],
    faqs: [
      [`Is hide.me VPN free?`, `There is a free plan with limited data and locations. Premium unlocks all servers and unlimited data.`],
      [`Where is hide.me based?`, `hide.me is based in Malaysia.`],
      [`How many devices does hide.me Premium support?`, `Up to ten simultaneous connections.`],
    ],
    more: [
      [`Can I get a fixed IP address with hide.me?`, `Yes. Premium users can connect to selected locations that give the same IP address on every connection, which helps with services that block changing IPs, at no extra charge. Fixed IPs are shared between users on that location, so they are not the same as a private dedicated IP.`],
    ],
  },
  'nordpass-black-friday': {
    deep: [
      [`NordPass security model`, `NordPass encrypts your vault on your device before anything is sent to its servers, using the XChaCha20 cipher, and only your master password can unlock it. This zero-knowledge design means a breach of NordPass servers would expose only encrypted data. The service has been independently audited, supports multi-factor authentication with authenticator apps and security keys, and offers emergency access so a trusted person can request entry to your vault.`],
    ],
    plans: [
      `NordPass has a Free plan for one active device at a time, a Premium plan for individuals with unlimited devices, a Family plan for up to six users, and Teams and Business plans for companies. Premium adds password health reports, data breach scanning, email masking, sharing and the ability to stay logged in on several devices at once.`,
      `NordPass encrypts your vault with XChaCha20 and a zero-knowledge architecture, meaning NordPass cannot see your data. It stores passwords, passkeys, credit cards, notes and personal information, autofills logins in browsers and apps, and imports from other password managers and browsers. Business plans add an admin panel, user groups, activity logs and SSO options.`,
    ],
    uses: [
      [`Replacing reused passwords`, `Generates unique passwords and flags weak or reused ones.`],
      [`Family sharing`, `The Family plan gives each person a private vault plus shared items.`],
      [`Breach alerts`, `Scans for leaked emails and cards so you can change passwords quickly.`],
      [`Small business access`, `Teams and Business plans manage staff access to shared accounts.`],
    ],
    compare: [
      `NordPass comes from the team behind [deal:nordvpn-black-friday|NordVPN] and is included in NordVPN's Plus tier, so buying the VPN bundle can be cheaper if you want both. [deal:surfshark-black-friday|Surfshark One] covers breach alerts but not a password vault. Compared with other password managers, NordPass stands out for its simple interface and modern encryption rather than advanced power-user features.`,
    ],
    tips: [
      `Import passwords from your browser first, then delete them from the browser to avoid duplicates.`,
      `Turn on two-factor authentication for your NordPass account.`,
      `Run the Password Health report and fix reused passwords on important accounts first.`,
      `Compare the NordVPN Plus bundle price before buying NordPass on its own.`,
    ],
    verdict: [
      `NordPass is an easy, secure password manager for individuals and families who want something simple. If you also need a VPN, the NordVPN bundle is often the better deal.`,
    ],
    skip: [
      `Power users who want self-hosted vaults or advanced scripting`,
      `People who already pay for a password manager they are happy with`,
    ],
    setup: [
      `Install the NordPass app and browser extension, create a strong master password and save your recovery code somewhere safe offline. Import passwords from your browser or previous manager, then open Password Health to find weak and reused passwords. Turn on autofill in the browser extension, and invite family members if you are on the Family plan.`,
    ],
    faqs: [
      [`Is NordPass free?`, `Yes, there is a Free plan, but it allows only one active session at a time. Premium removes that limit.`],
      [`Does NordPass support passkeys?`, `Yes. NordPass can store and use passkeys as well as passwords.`],
      [`Is NordPass included with NordVPN?`, `It is included in NordVPN's Plus and higher plans.`],
    ],
  },
};
