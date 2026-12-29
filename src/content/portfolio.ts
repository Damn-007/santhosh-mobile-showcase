import gc2 from "@/assets/globalcell2.webp.asset.json";
import gc3 from "@/assets/globalcell3.webp.asset.json";
import gc4 from "@/assets/globalcell4.webp.asset.json";
import bm1 from "@/assets/beemeet1.webp.asset.json";
import bm2 from "@/assets/beemeet2.webp.asset.json";
import bm3 from "@/assets/beemeet3.webp.asset.json";
import pr1 from "@/assets/prediction1.jpg.asset.json";
import pr2 from "@/assets/prediction2.jpg.asset.json";
import pr3 from "@/assets/prediction3.jpg.asset.json";
import sp1 from "@/assets/safepal1.jpg.asset.json";
import sp2 from "@/assets/safepal2.jpg.asset.json";
import sp3 from "@/assets/safepal3.jpg.asset.json";
import zx1 from "@/assets/zenx1.jpg.asset.json";
import zx2 from "@/assets/zenx2.jpg.asset.json";
import zx3 from "@/assets/zenx3.jpg.asset.json";
import resume from "@/assets/resume.pdf.asset.json";

export type Shot = { src: string; alt: string; width: number; height: number };

export type Project = {
  name: string;
  category: string;
  overview: string;
  features: string[];
  contributions: string[];
  stack: string[];
  shots?: Shot[];
};

export const links = {
  github: "https://github.com/Damn-007",
  linkedin: "https://www.linkedin.com/in/santhosh-kumar-042858290/",
  resume: resume.url,
  resumeFileName: "Santhosh_Kumar_B_Flutter_Developer.pdf",
};

export const contact = {
  name: "Santhosh Kumar B",
  email: "bsanthoshkumar098@gmail.com",
  phone: "+91 7708032835",
  phoneHref: "+917708032835",
  location: "Pudukkottai, Tamil Nadu, India",
};

export const experience = {
  company: "Fire Bee Techno Services Pvt Ltd",
  role: "Flutter Developer",
  duration: "December 2024 – December 2026",
  location: "Madurai, India",
  points: [
    "Developed and maintained 8+ cross-platform mobile applications using Flutter and Dart across blockchain, fintech, real-time communication and e-commerce domains.",
    "Integrated REST APIs, gRPC, WebSockets and Socket.IO for backend communication, real-time data synchronization, authentication and application workflows.",
    "Implemented state management using GetX, BLoC, Provider and Riverpod, following Clean Architecture principles.",
    "Developed real-time messaging, audio/video calling and video conferencing features using WebRTC and third-party communication SDKs.",
    "Built blockchain-based features, including multi-chain wallet management, cryptocurrency transactions, trading interfaces and transaction tracking.",
    "Integrated third-party services for secure data storage, push notifications, payment processing and other application functionalities.",
    "Managed Google Play Store releases, application updates, bug fixes and post-release maintenance.",
  ],
};

export const projects: Project[] = [
  {
    name: "GlobalCell.chat",
    category: "Peer-to-Peer Chat Application",
    overview:
      "A privacy-focused peer-to-peer messaging and calling application developed using Flutter and Dart. The application supports real-time messaging, audio/video communication and on-device message storage.",
    features: [
      "Real-time peer-to-peer messaging",
      "Audio and video calling",
      "End-to-end encrypted messages and calls",
      "On-device message storage",
    ],
    contributions: [
      "Developed a peer-to-peer communication application using Flutter and Dart.",
      "Implemented WebRTC-based audio and video calling.",
      "Architected a P2P-first communication model without server-side message storage.",
      "Used WebSockets exclusively for signaling.",
      "Implemented end-to-end encryption (E2EE) for messages and call sessions.",
      "Implemented on-device message storage to support data privacy.",
      "Used GetX to manage chat states, call connections and user presence.",
    ],
    stack: ["Flutter", "Dart", "WebRTC", "WebSockets", "GetX", "E2EE"],
    shots: [
      { src: gc2.url, alt: "GlobalCell.chat screenshot 1", width: 374, height: 811 },
      { src: gc3.url, alt: "GlobalCell.chat screenshot 2", width: 378, height: 817 },
      { src: gc4.url, alt: "GlobalCell.chat screenshot 3", width: 368, height: 808 },
    ],
  },
  {
    name: "Bee Meet",
    category: "Peer-to-Peer Group Meeting Application",
    overview:
      "A peer-to-peer group meeting platform supporting multi-participant audio/video calls, screen sharing and in-meeting chat with local data storage.",
    features: [
      "Multi-participant audio and video calls",
      "Screen sharing",
      "In-meeting chat",
      "Local data storage",
    ],
    contributions: [
      "Built a serverless, peer-to-peer group meeting platform.",
      "Implemented multi-participant audio and video calling.",
      "Utilized Socket.IO for signaling and WebRTC for media transmission.",
      "Developed screen-sharing functionality.",
      "Designed reusable UI components for participant management and meeting controls.",
      "Developed the in-meeting chat interface.",
      "Optimized the application experience for concurrent participants.",
    ],
    stack: ["Flutter", "Dart", "WebRTC", "Socket.IO", "GetX"],
    shots: [
      { src: bm1.url, alt: "Bee Meet screenshot 1", width: 221, height: 471 },
      { src: bm2.url, alt: "Bee Meet screenshot 2", width: 854, height: 1783 },
      { src: bm3.url, alt: "Bee Meet screenshot 3", width: 854, height: 1783 },
    ],
  },
  {
    name: "Call Bee",
    category: "Mobile Chat & Call Platform",
    overview:
      "A feature-rich Flutter messaging application supporting individual and group conversations, voice/video calls, media sharing, status updates, communities and broadcast messaging.",
    features: [
      "Individual and group conversations",
      "Voice and video calls",
      "Media sharing and status updates",
      "Communities and broadcast messaging",
    ],
    contributions: [
      "Developed real-time one-to-one and group conversations.",
      "Implemented voice and video calling.",
      "Integrated LiveKit SDK with WebRTC for communication.",
      "Implemented call-state and connection management.",
      "Developed media-sharing and status-update functionality.",
      "Implemented communities and broadcast messaging.",
      "Integrated cloud-based message storage and cross-device synchronization.",
      "Integrated Firebase Cloud Messaging for push notifications.",
      "Used GetX for conversation management, user presence and communication states.",
    ],
    stack: ["Flutter", "Dart", "LiveKit", "WebRTC", "Firebase Cloud Messaging", "GetX"],
  },
  {
    name: "ZenX and GlobalExchange",
    category: "Cryptocurrency Exchange Application",
    overview:
      "Flutter-based cryptocurrency exchange applications supporting spot, futures and margin trading with real-time market feeds, live order books and responsive trading interfaces.",
    features: [
      "Spot, futures and margin trading",
      "Real-time market feeds",
      "Live order books",
      "Responsive trading interfaces",
    ],
    contributions: [
      "Developed cryptocurrency exchange applications supporting spot, futures and margin trading.",
      "Integrated Socket.IO for live market feeds, order book updates and real-time price synchronization.",
      "Implemented secure authentication workflows.",
      "Integrated two-factor authentication (2FA) and biometric verification.",
      "Developed protected cryptocurrency wallet operations.",
      "Built trading interfaces featuring candlestick charts and technical indicators.",
      "Implemented order execution modules and portfolio monitoring.",
    ],
    stack: ["Flutter", "Dart", "REST APIs", "Socket.IO", "WebSockets", "GetX"],
    shots: [
      { src: zx1.url, alt: "ZenX screenshot 1", width: 843, height: 1920 },
      { src: zx2.url, alt: "ZenX screenshot 2", width: 843, height: 1920 },
      { src: zx3.url, alt: "ZenX screenshot 3", width: 843, height: 1920 },
    ],
  },
  {
    name: "GlobalWallet",
    category: "Multi-Chain Crypto Wallet",
    overview:
      "A multi-chain cryptocurrency wallet supporting Ethereum, Bitcoin and Tron networks, with wallet generation, asset transfers, token swaps and fiat-to-crypto onboarding.",
    features: [
      "Ethereum, Bitcoin and Tron networks",
      "Wallet generation",
      "Asset transfers and token swaps",
      "Fiat-to-crypto onboarding",
    ],
    contributions: [
      "Led development of a multi-chain cryptocurrency wallet.",
      "Implemented wallet generation using seed phrases and private keys.",
      "Supported Ethereum, Bitcoin and Tron networks.",
      "Integrated swap, buy, sell and transfer functionalities.",
      "Integrated Transak and MoonPay for fiat-to-crypto onboarding.",
      "Architected secure key management using encrypted local storage.",
      "Developed real-time portfolio tracking and transaction history.",
      "Built optimized wallet dashboards using GetX state management.",
    ],
    stack: ["Flutter", "Dart", "GetX", "Blockchain APIs", "Secure Storage", "Transak", "MoonPay"],
  },
  {
    name: "PredictU Clone",
    category: "Prediction Market Platform",
    overview:
      "A Flutter-based prediction market application inspired by PredictU, enabling users to discover and explore prediction markets across different categories.",
    features: [
      "Category-based market discovery",
      "Sports, Politics, Crypto, AI, Business and Finance categories",
      "Trending and new market sections",
      "Interactive market listings",
    ],
    contributions: [
      "Developed a prediction market application using Flutter and Dart.",
      "Implemented category-based market discovery and browsing.",
      "Supported Sports, Politics, Crypto, AI, Business and Finance categories.",
      "Built interactive market listing interfaces.",
      "Implemented trending and new market sections.",
      "Developed reusable UI components and responsive layouts.",
    ],
    stack: ["Flutter", "Dart", "REST APIs", "GetX"],
    shots: [
      { src: pr1.url, alt: "PredictU Clone screenshot 1", width: 720, height: 1544 },
      { src: pr2.url, alt: "PredictU Clone screenshot 2", width: 720, height: 1544 },
      { src: pr3.url, alt: "PredictU Clone screenshot 3", width: 720, height: 1544 },
    ],
  },
  {
    name: "SafePal Clone",
    category: "Multi-Chain Crypto Wallet",
    overview:
      "A multi-chain cryptocurrency wallet inspired by SafePal, featuring wallet import, watch-only functionality, secure cryptocurrency transfers, token swaps and blockchain transaction tracking.",
    features: [
      "Wallet import",
      "Watch-only wallets",
      "Secure cryptocurrency transfers",
      "Token swaps",
      "Blockchain transaction tracking",
    ],
    contributions: [
      "Developed wallet import functionality using seed phrases and private keys.",
      "Implemented watch-only wallet functionality for monitoring blockchain addresses.",
      "Developed secure send and receive operations.",
      "Implemented live balance synchronization.",
      "Integrated QR code scanning and address book management.",
      "Developed transaction tracking for on-chain activities.",
      "Displayed transaction statuses and block confirmations.",
      "Integrated direct links to blockchain explorers.",
      "Implemented token swaps with real-time exchange rate retrieval.",
      "Developed slippage configuration and transaction review and confirmation workflows.",
    ],
    stack: ["Flutter", "Dart", "Blockchain APIs", "Secure Storage", "QR Code Integration"],
    shots: [
      { src: sp1.url, alt: "SafePal Clone screenshot 1", width: 298, height: 639 },
      { src: sp2.url, alt: "SafePal Clone screenshot 2", width: 720, height: 1544 },
      { src: sp3.url, alt: "SafePal Clone screenshot 3", width: 720, height: 1544 },
    ],
  },
  {
    name: "Blinkit Clone",
    category: "Quick-Commerce Delivery Application",
    overview:
      "A quick-commerce application ecosystem consisting of customer and delivery-rider mobile applications, supporting order placement, delivery management and real-time order tracking.",
    features: [
      "Customer and delivery-rider applications",
      "Order placement",
      "Delivery management",
      "Real-time order tracking",
    ],
    contributions: [
      "Developed customer and delivery-rider mobile applications using Flutter and Dart.",
      "Implemented order placement and delivery management workflows.",
      "Integrated gRPC and Socket.IO for backend communication and real-time updates.",
      "Implemented real-time location tracking.",
      "Integrated map functionality and route visualization.",
      "Used Geolocator for location-related functionality.",
      "Implemented order assignment and delivery progress updates.",
      "Developed synchronization between customer and rider applications.",
      "Implemented order lifecycle management.",
    ],
    stack: ["Flutter", "Dart", "gRPC", "Socket.IO", "Flutter Maps", "Geolocator"],
  },
];

export const stackGroups: { title: string; items: string[] }[] = [
  { title: "Programming", items: ["Dart", "Flutter"] },
  { title: "State Management", items: ["GetX", "BLoC", "Provider", "Riverpod"] },
  { title: "Architecture", items: ["Clean Architecture", "Modular Architecture"] },
  { title: "Backend & Networking", items: ["REST APIs", "WebSockets", "Socket.IO", "gRPC"] },
  { title: "Real-Time Communication", items: ["WebRTC", "LiveKit", "ZegoCloud"] },
  { title: "Storage", items: ["SharedPreferences", "Secure Storage", "Hive", "Isar"] },
  {
    title: "Notifications",
    items: ["Firebase Cloud Messaging", "Push Notifications", "Deep Linking"],
  },
  { title: "Developer Tools", items: ["GitHub", "Gitea", "VS Code"] },
  {
    title: "Deployment",
    items: [
      "Google Play Console",
      "Google Play Store Publishing",
      "App Store Connect",
      "TestFlight",
      "Apple App Store Submission",
    ],
  },
];

export const education = {
  degree: "B.Tech Information Technology",
  school: "Mookambigai College of Engineering, Anna University",
  years: "2021 – 2025",
  cgpa: "7.8",
};
