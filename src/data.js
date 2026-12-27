// ── People ──
export const director = {
  name: "Dr. Satyajit Das",
  role: "Assistant Professor | Head, PRISM Lab",
  dept: "Department of Computer Science & Engineering, IIT Guwahati",
  bio: "Dr. Satyajit Das is an Assistant Professor at IIT Guwahati (May 2025–present), previously at IIT Palakkad (2019–2025). He received his Ph.D. from Université Bretagne Sud, France and University of Bologna, Italy (2014–2018), and was a Postdoctoral Researcher at Lab-STICC, France. His research focuses on energy-efficient digital architectures for heterogeneous and reconfigurable multi-core SoCs, ultra-low power computing for IoT, hardware security, lightweight cryptography, and coarse-grained reconfigurable array (CGRA) design. He is also Co-Founder of Revin Techno Solutions Pvt. Ltd.",
  tags: ["Hardware Security","Lightweight Cryptography","Reconfigurable Computing","SoC Design","Ultra-Low Power","IoT Security"],
  phone: "+91 361 2583271",
  email: "prism@iitg.ac.in",
  photo: "/images/satyajit-das.jpg",
};

export const phd = [
  {
    name: "Abhishek Neogi",
    role: "PhD Scholar",
    batch: "PhD 2nd Year",
    //topic: "Coarse-Grained Reconfigurable Array",
    email: "a.neogi@iitg.ac.in",
    photo: "/images/Abhishek.jpg",
  },
    { 
    name: "Rishita Mishra", 
    role: "PhD Scholar",
    batch: "PhD 1stYear",
    email: "rishitamishra@rnd.iitg.ac.in", 
    photo: "/images/rishita.jpg",
  },
];

export const projectStaff = [
  { 
    name: "Adarsh Prakash", 
    role: "Project Associate", 
    email: "adarsh789@rnd.iitg.ac.in", 
    photo: "/images/adarsh.jpg",
  },
  { 
    name: "Ankit Chakraborty", 
    role: "Project Associate", 
    email: "ankitchakraborty@rnd.iitg.ac.in", 
    photo: "/images/ankit.jpg", 
  },
  {
    name: "Sagar Kumar Panigrah", 
    role: "Project Associate", 
    email: "sagarkp@rnd.iitg.ac.in", 
    photo: "/images/SagarKumarPanigrah.jpeg",
  },
  {
    name: "Sheryoshi Ghosh", 
    role: "Project Associate", 
    email: "shreyoshig561@rnd.iitg.ac.in", 
    photo: "/images/SheryoshiGhosh.jpeg",
  },
];

export const sciAdmin = [
  { 
    name: "Nitish Kalita", 
    role: "Scientific Administrative Assistant", 
    email: "nitish01@rnd.iitg.ac.in",
    photo: "/images/nitish.jpg",
  },
];

export const mtech = [
  { name: "Isha Jain", role: "M.Tech Student", batch: "MTech 2nd Year", email: "isha.jain@iitg.ac.in", photo: "/images/Isha.jpg" },
  { name: "Anupam Das", role: "M.Tech Student", batch: "MTech 2nd Year", email: "d.anupam@iitg.ac.in", photo: "/images/Anupam Das.jpg" },
  { name: "Ritik Tiwari", role: "M.Tech Student", batch: "MTech 2nd Year", email: "ritik.tiwari@iitg.ac.in", photo: "/images/RitwikTiwari.jpeg" },
];

export const interns = [
  {
    name: "Pavan Pendurthi",
    role: "Intern",
    homeInstitution: "Chandigarh University",
    email: "pendurthipavansai@gmail.com",
    photo: "/images/Pavan.jpg",
  },
  {
    name: "Nived Sagar",
    role: "Intern",
    homeInstitution: "Karunya University, Coimbatore",
    email: "knived08@gmail.com",
    photo: "/images/NivedSagar.png",
  },
  {
    name: "Rama Neeraj Dungala",
    role: "Intern",
    homeInstitution: "Indian Institute of Technology, Guwahati",
    email: "dungala.neeraj@iitg.ac.in",
    photo: "/images/RamaNeerajDungala.jpeg",
  }
];

export const alumni = [
  {
    name: "Ananya Krishna Vishwas",
    role: "Project Intern",
    period: "Feb 2026 – May 2026",
    homeInstitution: "Bhilai Institute of Technology",
    email: "misty2005.vishwas@gmail.com",
    photo: "/images/Ananya.jpg",
  },
  {
    name: "Harshavardan Singh Parihar",
    role: "Project Intern",
    period: "Feb 2026 – May 2026",
    homeInstitution: "Bhilai Institute of Technology",
    email: "pariharharshvardhansingh45@gmail.com",
    photo: "/images/Harsh.jpg",
  },
  {
    name: "Aryan Singh",
    role: "Project Intern",
    period: "Feb 2026 – May 2026",
    homeInstitution: "IIIT Manipur",
    email: "aryan200227@gmail.com",
    photo: "/images/Aryan.jpg",
  },
  {
    name: "Dhanvanth Kumar Gude",
    role: "Assistant Project Engineer",
    affiliation: "Associated with PRISM Lab and ISEA Project Phase III",
    // prev: "Ex-Project Intern (Sept 2025 – May 2026) @prismlab",
    // topic: "Research Topic: Security and Privacy in IoT Environments",
    email: "gudekumar@rnd.iitg.ac.in",
    photo: "/images/Dhanvanth.jpg",
  },
];

// ── Research ──
export const researchAreas = [
  {
    icon: "network",
    title: "Network Security",
    desc: "Intrusion detection systems, secure protocol design, and anomaly detection using machine learning for next-generation networks and distributed systems.",
    tags: ["IDS/IPS","Protocol Security","IoT Security","Lightweight Cryptography","Zero Trust"],
  },
  {
    icon: "shield",
    title: "Hardware Security",
    desc: "Side-channel architectures, hardware Trojan detection, and physically unclonable functions for trusted computing and supply chain integrity.",
    tags: ["Side-Channel","Hardware Trojans","PUFs","Trusted Execution","Post-Quantum Crypto"],
  },
  {
    icon: "cpu",
    title: "System on Chip (SoC)",
    desc: "Energy-efficient digital architectures for heterogeneous and reconfigurable multi-core SoCs, including design strategies, runtime support and compilation support for high-end embedded platforms.",
    tags: ["CGRA","SoC","Reconfigurable Computing","Multicore"],
  },
  {
    icon: "zap",
    title: "Ultra-Low Power Computing",
    desc: "Architectures and compilation strategies targeting ultra-low power computing platforms for IoT domain, addressing performance and energy efficiency from silicon to cloud.",
    tags: ["IoT","Edge AI","Near-Sensor Computing","Energy Efficiency"],
  },
  {
    icon: "lock",
    title: "Cybersecurity",
    desc: "Comprehensive threat modeling, vulnerability analysis, and defensive mechanisms for complex distributed systems and critical infrastructure protection.",
    tags: ["Threat Modeling","Vulnerability Analysis","Zero Trust","Penetration Testing"],
  },
  {
    icon: "refresh",
    title: "Reconfigurable Computing",
    desc: "Design and implementation of coarse-grained reconfigurable array architectures with efficient mapping strategies for energy-efficient acceleration.",
    tags: ["CGRA","FPGAs","HLS","Accelerator Design","Mapping"],
  },
];

export const fundedProjects = [
  {
    funder: "ANRF",
    title: "GENISA: A Transformative, Secure, and Extensible ISA for Next-Generation AI",
    projectNo: "ANRF/ARG/2025/003922/ENS",
    amount: "₹172.8L",
  },
];

// ── Publications ──
// export const publications = [
//   { year: 2026, type: "Journal", title: "BAND: Balanced Acceleration for Nested Dependent-bound Loops on CGRAs", authors: "Christie Sajitha Sajan, Satyajit Das, Kevin J.M. Martin, Phillippe Coussy", venue: "IEEE Embedded Systems Letters", doi: "10.1109/LES/2026/3731211"},
//   { year: 2026, type: "Journal", title: "ALISTA: Accelerator using LSH-based maximum inner-product search in transformer attention", authors: "Satyajit Das, et al.", venue: "Integration the VLSI Journal (Elsevier)", doi: "10.1016/j.vlsi.2024.102784" },
//   { year: 2026, type: "Conference", title: "GhostWriter: Exploiting GPU-Cache Contention to Steal and Steer Multi-tenant Large-Language-Model Inference", authors: "Ranjit Das, S. Vijayakumar", venue: "Security, Privacy, and Applied Cryptography Engineering (SPACE 2025), LNCS vol. 16406, pp. 134–153, Springer", doi: "10.1007/978-3-031-82435-4_8" },
//   { year: 2024, type: "Journal", title: "CREPE: Concurrent Reverse-modulo-scheduling and Placement for CGRAs", authors: "Chilankamol Sunny, Satyajit Das, Kevin Martin, Philippe Coussy", venue: "IEEE Transactions on Reconfigurable Systems (IEEE TRS)", doi: "10.1109/TRS.2024.3411234" },
//   { year: 2024, type: "Journal", title: "A Novel Direct Digitizer for Leaky Differential Capacitive Sensors using Phase Sensitive Integration", authors: "R. Selventhiran, V. Rajalingam, S. Kodagoda, Satyajit Das", venue: "IEEE Sensors Letters", doi: "10.1109/lsens.2024.3398644" },
//   { year: 2024, type: "Conference", title: "SimEx-ViT: Explainable Vision Transformer with Similarity-Based Attention Modulation", authors: "Shine P. Sunny, Satyajit Das", venue: "International Conference on Computer Analysis of Images and Patterns (CAIP), pp. 123–134", doi: "" },
//   { year: 2024, type: "Conference", title: "SplitMS: Split Modulo-Scheduling for Accelerating Loops Onto CGRAs", authors: "Chilankamol Sunny, Satyajit Das, Kevin Martin, T. Peyret, Philippe Coussy", venue: "IEEE Symposium on Application-Specific Systems, Processors and Technology (ASAP), pp. 240–248, IEEE", doi: "" },
//   { year: 2024, type: "Conference", title: "Efficient FFT-Based CNN Acceleration with Intra-Patch Parallelization and Flex-Stationary Dataflow", authors: "Ritik Tiwari, Satyajit Das", venue: "International Symposium on Applied Reconfigurable Computing (ARC), pp. 1–9, Springer", doi: "" },
//   { year: 2024, type: "Conference", title: "Spectral-Blaze: A High-Performance FFT-Based CNN Accelerator", authors: "Abhishek Neogi, Satyajit Das", venue: "IEEE Computer Society Annual Symposium on VLSI (ISVLSI), pp. 655–660, IEEE", doi: "" },
//   { year: 2024, type: "Conference", title: "Standalone Nested Loop Acceleration on CGRAs for Signal Processing Applications", authors: "Chilankamol Sunny, Satyajit Das, Kevin Martin, Philippe Coussy", venue: "International Symposium on Applied Reconfigurable Computing (ARC), pp. 222–238, Springer", doi: "" },
//   { year: 2024, type: "Conference", title: "ByteZip: Efficient Lossless Compression for Structured Byte Streams Using DNNs", authors: "P. Puthumanapully, Satyajit Das", venue: "International Conference on Information Networking (ICOIN)", doi: "" },
//   { year: 2023, type: "Conference", title: "Energy Efficient DNN Compaction for Edge Deployment", authors: "Shin Darshay, D. Deb, D. Sharma, D. Aggarwal, Satyajit Das", venue: "International Symposium on Applied Reconfigurable Computing (ARC), pp. 303–303, Springer", doi: "10.1007/978-3-031-42921-7_19" },
//   { year: 2022, type: "Journal", title: "An efficient and flexible stochastic CGRA mapping approach", authors: "Satyajit Das, Kevin Martin, T. Peyret, Philippe Coussy", venue: "IEEE Transactions on Computers", doi: "10.1109/tc.2022.3157834" },
//   { year: 2022, type: "Journal", title: "Energy efficient hardware loop based optimization for CGRAs", authors: "Chilankamol Sunny, Satyajit Das, Kevin Martin, Philippe Coussy", venue: "Journal of Signal Processing Systems (JSPS), IEEE", doi: "10.1007/s11265-021-01718-3" },
//   { year: 2022, type: "Conference", title: "Reinforcement Learning based Efficient Mapping of DNN Models onto Accelerators", authors: "Nilesh P. Salve, Satyajit Das", venue: "IEEE International Conference on High-Speed Systems (ISVLSI), pp. 1–6, IEEE", doi: "" },
//   { year: 2021, type: "Journal", title: "Floating point CGRA based ultra-low power DSP accelerator", authors: "R. Prasad, Satyajit Das, Kevin Martin, Philippe Coussy", venue: "Journal of Signal Processing Systems (JSPS), Springer", doi: "10.1007/s11265-021-01709-4" },
//   { year: 2021, type: "Conference", title: "Hardware-based loop optimization for CGRA architectures", authors: "Satyajit Das, Kevin Martin, Philippe Coussy", venue: "International Symposium on Applied Reconfigurable Computing (ARC), pp. 65–80, Springer", doi: "10.1007/978-3-030-79025-7_23" },
//   { year: 2020, type: "Conference", title: "Energy Efficient Acceleration of Floating Point Applications onto CGRA", authors: "Satyajit Das, Kevin Martin, Philippe Coussy", venue: "IEEE Symposium in Low-Power and High-Speed Chips (COOL CHIPS), pp. 1621–1626, IEEE", doi: "" },
//   { year: 2020, type: "Conference", title: "TRANSPIRE: An energy-efficient TRANSprecision floating-point Programmable archItectuRE", authors: "G. Tagliavini, Satyajit Das, et al.", venue: "Design, Automation & Test in Europe (DATE), pp. 1067–1072, IEEE", doi: "10.23919/DATE48585.2020.9116428" },
//   { year: 2019, type: "Conference", title: "Context-memory aware mapping for energy efficient acceleration with CGRAs", authors: "Satyajit Das, Kevin Martin, Philippe Coussy", venue: "Design, Automation & Test in Europe (DATE), pp. 336–341, IEEE", doi: "10.23919/DATE.2019.8714817" },
//   { year: 2018, type: "Journal", title: "An energy-efficient integrated programmable array accelerator and compilation flow for near-sensor ultralow power processing", authors: "Satyajit Das, et al.", venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (IEEE TCAD), 38(9), 1683–1696", doi: "10.1109/tcad.2018.2864328" },
//   { year: 2018, type: "Conference", title: "A heterogeneous cluster with reconfigurable accelerator for energy efficient near-sensor data analytics", authors: "Satyajit Das, Kevin Martin, Davide Rossi, Philippe Coussy", venue: "IEEE International Symposium on Circuits and Systems (ISCAS), pp. 1–4, IEEE", doi: "" },
//   { year: 2017, type: "Conference", title: "Efficient mapping of CDFG onto coarse-grained reconfigurable array architectures", authors: "Satyajit Das, Kevin Martin, Anupam Das", venue: "IEEE Computer Society Annual Symposium on VLSI (ISVLSI), pp. 521–526, IEEE", doi: "" },
//   { year: 2017, type: "Conference", title: "A 142mops/mw integrated programmable array accelerator for smart visual processing", authors: "Satyajit Das, et al.", venue: "IEEE International Symposium on Circuits and Systems (ISCAS), pp. 1–4, IEEE", doi: "" },
//   { year: 2016, type: "Conference", title: "A scalable design approach to efficiently map applications on CGRAs", authors: "Satyajit Das, Kevin Martin, D. Akter, D. Ramanee, Philippe Coussy", venue: "IEEE Computer Society Annual Symposium on VLSI (ISVLSI), pp. 641–642, IEEE", doi: "" },
//   { year: 2014, type: "Conference", title: "Remote cache-timing attacks against AES", authors: "B. Sharma, D. F. Kune, D. Feldman, Satyajit Das", venue: "First Workshop on Cryptography and Security in Computing Systems, pp. 45–48", doi: "10.1145/2556315.2556325" },
// ];

 export const publications = [
  {
    year: 2026,
    type: "Patents",
    title: "A Method and a System for Privacy-Preserving Authentication and Attestation in Decentralized IoT Swarms",
    authors: "Satyajit Das, Dhanvanth Kumar Gude, Tamarapalli Venkatesh, John Jose, Ruchika Gupta",
    applicant: "IIT Guwahati",
    pubDate: "05-06-2026",
    pubNumber: "23/2026",
    appNumber: "202631037175",
    venue: "Applicant: IIT Guwahati · Published 05-06-2026 · Publication No. 23/2026 · Application No. 202631037175"
  },

  {
    year: 2027,
    type: "Journal",
    title: "SNAP-2:4: A Unified 2:4 Semi-Structured Sparse INT8 Accelerator for SpMM and SpMV on an Edge FPGA",
    authors: "Bijin Elsa Baby, Satyajit Das",
    venue: "IEEE Access (Accepted)"
  },
  {
    year: 2027,
    type: "Conference",
    title: "Gate-Driven and Link-Aware Layout Synthesis for Multi-Core Quantum Architectures",
    authors: "Rajeswari Suance P S, Satyajit Das, John Jose, Maurizio Palesi",
    venue: "Design, Automation & Test in Europe Conference (DATE) 2027 — Accepted Extended Abstract"
  },
  {
    year: 2026,
    type: "Conference",
    title: "Topology and Reliability Aware Qubit Mapping for Quantum Core Systems",
    authors: "Rajeswari Suance P S, Akansh Khandelwal, Surankan De, Satyajit Das, John Jose, Maurizio Palesi",
    venue: "Proceedings of the 23rd ACM International Conference on Computing Frontiers (CF 2026)",
    doi: "10.1145/3801487.3801820",
    doi_url: "https://doi.org/10.1145/3801487.3801820"
  },

  {
    year: 2026,
    type: "Journal",
    title: "BAND: Balanced Acceleration for Nested Dependent-bound Loops on CGRAs",
    authors: "Christie Sajitha Sajan, Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "IEEE Embedded Systems Letters",
    doi: "10.1109/LES.2026.3731211",
    doi_url: "https://doi.org/10.1109/LES.2026.3731211"
  },
  {
    year: 2026,
    type: "Journal",
    title: "ALISTA: Accelerator using LSH-based maximum inner-product search in transformer attention",
    authors: "Shine Parekkadan Sunny, Satyajit Das",
    venue: "Integration, the VLSI Journal (Elsevier)",
    doi: "10.1016/j.vlsi.2024.102784",
    doi_url: "https://doi.org/10.1016/j.vlsi.2024.102784"
  },
  {
    year: 2026,
    type: "Conference",
    title: "GhostWriter: Exploiting GPU-Cache Contention to Steal and Steer Multi-tenant Large-Language-Model Inference",
    authors: "Satyajit Das, Sreenath Vijayakumar",
    venue: "Security, Privacy, and Applied Cryptography Engineering (SPACE 2025), LNCS vol. 16406, pp. 134–153, Springer",
    doi: "10.1007/978-3-032-16342-4_8",
    doi_url: "https://doi.org/10.1007/978-3-032-16342-4_8"
  },
  {
    year: 2024,
    type: "Journal",
    title: "CREPE: Concurrent Reverse-Modulo-Scheduling and Placement for CGRAs",
    authors: "Chilankamol Sunny, Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "IEEE Transactions on Parallel and Distributed Systems (IEEE TPDS)",
    doi: "10.1109/TPDS.2024.3402098",
    doi_url: "https://doi.org/10.1109/TPDS.2024.3402098"
  },
  {
    year: 2024,
    type: "Journal",
    title: "A Novel Direct Digitizer for Leaky Differential Capacitive Sensors using Phase Sensitive Integration",
    authors: "Muhamed Jamshir, Sreenath Vijayakumar, Satyajit Das, Karthick Thiyagarajan, Sarath Kodagoda",
    venue: "IEEE Sensors Letters",
    doi: "10.1109/LSENS.2024.3355249",
    doi_url: "https://doi.org/10.1109/LSENS.2024.3355249"
  },
  {
    year: 2025,
    type: "Conference",
    title: "SimEx-ViT: Explainable Vision Transformer with Similarity-Based Attention Modulation",
    authors: "R. Selventhiran, Vish Rajalingam, Satyajit Das",
    venue: "International Conference on Computer Analysis of Images and Patterns (CAIP), pp. 123–134, Springer",
    doi: "10.1007/978-3-032-05060-1_11",
    doi_url: "https://doi.org/10.1007/978-3-032-05060-1_11"
  },
  {
    year: 2024,
    type: "Conference",
    title: "SplitMS: Split Modulo-Scheduling for Accelerating Loops Onto CGRAs",
    authors: "Christie Sajitha Sajan, Kevin J. M. Martin, Satyajit Das, Philippe Coussy",
    venue: "Euromicro Conference on Digital System Design (DSD), pp. 242–249, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2024,
    type: "Conference",
    title: "Efficient FFT-Based CNN Acceleration with Intra-Patch Parallelization and Flex-Stationary Dataflow",
    authors: "Shine Parekkadan Sunny, Satyajit Das",
    venue: "IEEE International Symposium on Circuits and Systems (ISCAS), pp. 1–5, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2024,
    type: "Conference",
    title: "Spectral-Blaze: A High-Performance FFT-Based CNN Accelerator",
    authors: "Shine Parekkadan Sunny, Satyajit Das",
    venue: "International Symposium on Applied Reconfigurable Computing (ARC), pp. 222–238, Springer",
    doi: "",
    doi_url: ""
  },
  {
    year: 2024,
    type: "Conference",
    title: "Standalone Nested Loop Acceleration on CGRAs for Signal Processing Applications",
    authors: "Chilankamol Sunny, Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "Workshop on Design and Architectures for Signal and Image Processing (DASIP), Springer",
    doi: "",
    doi_url: ""
  },
  {
    year: 2024,
    type: "Conference",
    title: "ByteZip: Efficient Lossless Compression for Structured Byte Streams Using DNNs",
    authors: "Parvathy R. P., Satyajit Das",
    venue: "IEEE International Joint Conference on Neural Networks (IJCNN), pp. 1–8, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2023,
    type: "Conference",
    title: "Energy Efficient DNN Compaction for Edge Deployment",
    authors: "Bijin Elsa Baby, Dipika Deb, Benuraj Sharma, Kirthika Vijayakumar, Satyajit Das",
    venue: "International Symposium on Applied Reconfigurable Computing (ARC), Springer",
    doi: "10.1007/978-3-031-42921-7_19",
    doi_url: "https://doi.org/10.1007/978-3-031-42921-7_19"
  },
  {
    year: 2022,
    type: "Journal",
    title: "An Efficient and Flexible Stochastic CGRA Mapping Approach",
    authors: "Satyajit Das, Kevin J. M. Martin, Thomas Peyret, Philippe Coussy",
    venue: "ACM Transactions on Embedded Computing Systems (TECS), 22(1), 1–24",
    doi: "10.1145/3550071",
    doi_url: "https://doi.org/10.1145/3550071"
  },
  {
    year: 2022,
    type: "Journal",
    title: "Energy efficient hardware loop based optimization for CGRAs",
    authors: "Chilankamol Sunny, Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "Journal of Signal Processing Systems (JSPS), 94(9), 895–912, Springer",
    doi: "10.1007/s11265-021-01718-3",
    doi_url: "https://doi.org/10.1007/s11265-021-01718-3"
  },
  {
    year: 2022,
    type: "Conference",
    title: "Reinforcement Learning based Efficient Mapping of DNN Models onto Accelerators",
    authors: "Shine Parekkadan Sunny, Satyajit Das",
    venue: "IEEE Symposium in Low-Power and High-Speed Chips (COOL CHIPS), pp. 1–6, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2021,
    type: "Journal",
    title: "Floating point CGRA based ultra-low power DSP accelerator",
    authors: "Rohit Prasad, Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "Journal of Signal Processing Systems (JSPS), 93(10), 1159–1171, Springer",
    doi: "10.1007/s11265-021-01709-4",
    doi_url: "https://doi.org/10.1007/s11265-021-01709-4"
  },
  {
    year: 2021,
    type: "Conference",
    title: "Hardware-based loop optimization for CGRA architectures",
    authors: "Chilankamol Sunny, Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "International Symposium on Applied Reconfigurable Computing (ARC), pp. 65–80, Springer",
    doi: "10.1007/978-3-030-79025-7_23",
    doi_url: "https://doi.org/10.1007/978-3-030-79025-7_23"
  },
  {
    year: 2020,
    type: "Conference",
    title: "Energy Efficient Acceleration of Floating Point Applications onto CGRA",
    authors: "Satyajit Das, Rohit Prasad, Kevin J. M. Martin, Philippe Coussy",
    venue: "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP), pp. 1621–1626, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2020,
    type: "Conference",
    title: "TRANSPIRE: An energy-efficient TRANSprecision floating-point Programmable archItectuRE",
    authors: "Rohit Prasad, Satyajit Das, Kevin J. M. Martin, Giuseppe Tagliavini, Philippe Coussy, Luca Benini, Davide Rossi",
    venue: "Design, Automation & Test in Europe Conference & Exhibition (DATE), pp. 1067–1072, IEEE",
    doi: "10.23919/DATE48585.2020.9116428",
    doi_url: "https://doi.org/10.23919/DATE48585.2020.9116428"
  },
  {
    year: 2019,
    type: "Conference",
    title: "Context-memory aware mapping for energy efficient acceleration with CGRAs",
    authors: "Satyajit Das, Kevin J. M. Martin, Philippe Coussy",
    venue: "Design, Automation & Test in Europe Conference & Exhibition (DATE), pp. 336–341, IEEE",
    doi: "10.23919/DATE.2019.8714817",
    doi_url: "https://doi.org/10.23919/DATE.2019.8714817"
  },
  {
    year: 2018,
    type: "Journal",
    title: "An energy-efficient integrated programmable array accelerator and compilation flow for near-sensor ultralow power processing",
    authors: "Satyajit Das, Kevin J. M. Martin, Davide Rossi, Philippe Coussy, Luca Benini",
    venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (IEEE TCAD), 38(9), 1683–1696",
    doi: "10.1109/TCAD.2018.2864328",
    doi_url: "https://doi.org/10.1109/TCAD.2018.2864328"
  },
  {
    year: 2018,
    type: "Conference",
    title: "A heterogeneous cluster with reconfigurable accelerator for energy efficient near-sensor data analytics",
    authors: "Satyajit Das, Kevin J. M. Martin, Philippe Coussy, Davide Rossi",
    venue: "IEEE International Symposium on Circuits and Systems (ISCAS), pp. 1–5, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2017,
    type: "Conference",
    title: "Efficient mapping of CDFG onto coarse-grained reconfigurable array architectures",
    authors: "Satyajit Das, Kevin J. M. Martin, Philippe Coussy, Davide Rossi, Luca Benini",
    venue: "22nd Asia and South Pacific Design Automation Conference (ASP-DAC), pp. 127–132, IEEE",
    doi: "10.1109/ASPDAC.2017.7858308",
    doi_url: "https://doi.org/10.1109/ASPDAC.2017.7858308"
  },
  {
    year: 2017,
    type: "Conference",
    title: "A 142mops/mw integrated programmable array accelerator for smart visual processing",
    authors: "Satyajit Das, Davide Rossi, Kevin J. M. Martin, Philippe Coussy, Luca Benini",
    venue: "IEEE International Symposium on Circuits and Systems (ISCAS), pp. 1–4, IEEE",
    doi: "",
    doi_url: ""
  },
  {
    year: 2016,
    type: "Conference",
    title: "A scalable design approach to efficiently map applications on CGRAs",
    authors: "Satyajit Das, Thomas Peyret, Kevin J. M. Martin, Gwenolé Corre, Mathieu Thevenin, Philippe Coussy",
    venue: "IEEE Computer Society Annual Symposium on VLSI (ISVLSI), pp. 655–660, IEEE",
    doi: "10.1109/ISVLSI.2016.54",
    doi_url: "https://doi.org/10.1109/ISVLSI.2016.54"
  },
  {
    year: 2014,
    type: "Conference",
    title: "Remote cache-timing attacks against AES",
    authors: "V. Saraswat, D. Feldman, D. F. Kune, Satyajit Das",
    venue: "First Workshop on Cryptography and Security in Computing Systems, pp. 45–48, ACM",
    doi: "10.1145/2556315.2556325",
    doi_url: "https://doi.org/10.1145/2556315.2556325"
  }
];

// ── Infrastructure ──
export const infrastructure = [
  {
    category: "HARDWARE",
    title: "FPGA & Reconfigurable Computing Platforms",
    desc: "FPGA development infrastructure supporting SoC prototyping, hardware-software co-design, RISC-V architecture research, reconfigurable computing, hardware security experimentation, and custom accelerator development. The laboratory maintains AMD/Xilinx Kria and Zynq UltraScale+ development platforms.",
    tools: [
      "AMD Kria KR260 Robotics Starter Kit (2 Units)",
      "AMD ZCU102 Evaluation Board (1 Unit)",
      "AMD Vivado Design Suite",
      "AMD Vitis",
      "Vitis HLS"
    ]
  },

  {
    category: "COMPUTING",
    title: "Heterogeneous Computing Infrastructure",
    desc: "GPU-accelerated computing infrastructure for deep learning, AI accelerator research, computer vision, hardware-software co-design, machine learning, and computationally intensive experiments. The infrastructure includes dedicated workstations equipped with NVIDIA professional and consumer GPU architectures.",
    tools: [
      "Lenovo ThinkStation P5",
      "Intel Xeon w5-2455X",
      "NVIDIA RTX PRO 5000 Blackwell (72GB)",
      "HP Z2 Tower G1i Workstation",
      "Intel Core Ultra 9 285",
      "NVIDIA RTX 2000 Ada Generation",
      "NVIDIA RTX 3050 Workstation",
      "RTX 4050 GPU-equipped Laptops",
      "64GB / 32GB System Memory"
    ]
  },

  {
    category: "EMBEDDED",
    title: "Embedded Systems & Edge Computing Lab",
    desc: "Embedded development infrastructure for edge computing, operating systems research, energy-efficient computing, firmware development, and hardware-software integration. The laboratory supports experimentation across ARM-based single-board computers, embedded GPU platforms, and microcontroller architectures.",
    tools: [
      "Raspberry Pi 5",
      "Raspberry Pi 4 Model B (8GB)",
      "NVIDIA Jetson Development Boards",
      "ESP32 Development Platforms",
      "ESP32-S3",
      "ESP32-C6",
      "STM32 Nucleo-144 (L4R5ZI-P)",
      "Nordic nRF52840"
    ]
  },

  {
    category: "NETWORKING",
    title: "IoT & Network Systems Testbed",
    desc: "A practical networking and IoT experimentation environment supporting wireless communication, connected device development, networked embedded systems, smart-device integration, and controlled network security experiments.",
    tools: [
      "TP-Link Archer AX23 Wi-Fi 6 Router",
      "TP-Link TL-SG105E Gigabit Smart Switch",
      "Gigabit Ethernet Switch",
      "Zigbee 3.0",
      "Z-Wave 800",
      "Wi-Fi & Bluetooth Low Energy",
      "SONOFF Smart Home Devices"
    ]
  },

  {
    category: "WIRELESS",
    title: "Wireless Communication & IoT Platforms",
    desc: "Wireless development infrastructure for experimentation with low-power communication protocols, wireless embedded systems, IoT device connectivity, smart-home networks, and communication protocol security.",
    tools: [
      "ESP32 Wi-Fi / Bluetooth",
      "ESP32-C6",
      "Nordic nRF52840",
      "SONOFF Zigbee USB Dongle",
      "SONOFF Z-Wave USB Dongle",
      "Zigbee Motion Sensors",
      ]
  },

  {
    category: "MEASUREMENT",
    title: "Power Monitoring & Embedded Instrumentation",
    desc: "Embedded instrumentation and power-monitoring equipment supporting research in energy-efficient computing, low-power embedded systems, hardware performance evaluation, and power consumption analysis.",
    tools: [
      "Nordic Power Profiler Kit II (PPK2)",
      "INA226 Voltage / Current / Power Sensors",
      "INA219 Energy Monitoring Modules",
      "BME280 Environmental Sensor",
      "PIR Motion Sensors",
      "Embedded Sensor Interfaces",
      "Relay & Actuator Modules"
    ]
  }
];

// ── WCSCS 2027 Conference ──
export const wcscs2027 = {
  shortName: "WCSCS 2027",
  title: "Workshop on Emerging Technologies in Cybersecurity and Secure Computing Systems",
  tagline: "A Two-Day Technical Workshop",
  dates: "23–24 January 2027",
  venue: "IIT Guwahati, Assam",
  organisedBy: "PRISM Lab & NGS Lab, Department of Computer Science and Engineering, Indian Institute of Technology Guwahati",
  sponsors: [
    "Ministry of Electronics and Information Technology (MeitY)",
    "Anusandhan National Research Foundation (ANRF)",
    "Information Security Education and Awareness (ISEA)"
  ],
  themes: [
    { icon: "shield", title: "Cybersecurity and Privacy" },
    { icon: "lock", title: "Cryptography and Post-Quantum Security" },
    { icon: "cpu", title: "Hardware and System Security" },
    { icon: "network", title: "Embedded and IoT Security" }
  ],
  speakers: [
    { name: "Prof. Jaydeb Bhaumik", role: "Professor, Department of ETCE", affiliation: "Jadavpur University, Kolkata", photo: "/images/sp-jaydeb.jpg" },
    { name: "Dr. Vishal Saraswat", role: "Head – Research & Innovation", affiliation: "Bosch Global Software Technologies", photo: "/images/sp-vishal.jpg" },
    { name: "Dr. Moumita Patra", role: "Associate Professor, Department of CSE", affiliation: "Indian Institute of Technology Guwahati", photo: "/images/sp-moumita.jpg" },
    { name: "Dr. Satyajit Das", role: "Assistant Professor, Department of CSE", affiliation: "Indian Institute of Technology Guwahati", photo: "/images/sp-satyajit.jpg" }
  ],
  programme: [
    "Expert lectures and technical discussions",
    "Hands-on sessions"
  ],
  participation: [
    "Workshop participation is free of charge.",
    "Hostel accommodation and meals will be provided at no cost, conditioned on availability.",
    "A refundable registration deposit is required to confirm participation.",
    "The full deposit will be refunded at the end of the workshop, subject to full attendance on both days."
  ],
  registrationLink: "https://forms.gle/RVCoAitxtXVgTVGM9",
  contactEmail: "prismlab@iitg.ac.in",
  brochure: "/WCSCS-2027-Brochure.pdf",
  poster: "/images/wcscs2027.png",
  posterPlain: "/images/wcscs2027-nofooter.png",
  campus: "/images/wcscs-campus.jpg",
  heroImg: "/images/wcscs-hero.jpg",
  logosOrg: "/images/wcscs-logos-org.png",
  logosSpon: "/images/wcscs-logos-spon.png",
  qr: "/images/wcscs-qr.svg"
};

// ── News ──
export const newsItems = [
  {
    date: "23 January 2027",
    displayDate: "23–24 Jan 2027",
    type: "Conference / Workshop",
    title: "WCSCS 2027 — Workshop on Emerging Technologies in Cybersecurity and Secure Computing Systems",
    venue: "IIT Guwahati, Assam",
    desc: "PRISM Lab & NGS Lab, Department of CSE, IIT Guwahati, are organising WCSCS 2027, a two-day technical workshop on 23–24 January 2027. The workshop spans cybersecurity and privacy, cryptography and post-quantum security, hardware and system security, and embedded and IoT security, featuring expert lectures, technical discussions, and hands-on sessions. Participation is free of charge.",
    tags: ["WCSCS 2027", "Workshop", "Cybersecurity", "Secure Computing", "IIT Guwahati"],
    image: "/images/wcscs2027-banner.png",
    pageLink: "/wcscs-2027"
  },
  {
    date: "26 December 2026",
    displayDate: "26–27 Dec 2026",
    type: "Invited Talk",
    title: "Dr. Satyajit Das Invited Speaker at AI Confluence 2026",
    talkTitle: "Where Is Your AI Looking? Attention Hijacking in Vision Transformers",
    venue: "Main Auditorium, IIT Guwahati",
    desc: "Dr. Satyajit Das, Lab Director of PRISM Lab and Assistant Professor at CSE, IIT Guwahati, will speak at AI Confluence 2026 (26–27 Dec 2026, Main Auditorium, IIT Guwahati) on “Where Is Your AI Looking? Attention Hijacking in Vision Transformers,” covering intermediate-layer attention hijacking and implications for edge hardware accelerators.",
    tags: ["AI Confluence 2026", "Vision Transformers", "AI Security", "Invited Talk", "IIT Guwahati"],
    link: "https://oes.iitg.ac.in/ai-confluence/"
  },

  { date: "23 September 2026", type: "Achievement", title: "Team AATeAm Wins East Zone of BOSS OS Bug Bounty Programme 2026", desc: "A proud moment for PRISM Lab, IIT Guwahati! Team AATeAm from PRISM Lab, Department of Computer Science and Engineering, IIT Guwahati, has emerged as the East Zone Winner of the BOSS OS Bug Bounty Programme 2026.", tags: ["Cybersecurity", "CDAC India", "BOSS OS", "Bug Bounty", "Student Achievement"]},
  {
    date: "19 September 2026",
    type: "Course Announcement",
    title: "NPTEL January 2027 – Foundations of Quantum Computing and Quantum Machine Learning",
    desc: "NPTEL announces a new 12-week course on Foundations of Quantum Computing and Quantum Machine Learning, instructed by Prof. Satyajit Das and Prof. Satyadhyan Chickerur. The course covers quantum computing foundations, quantum circuits and algorithms, quantum information concepts, and the application of quantum principles to machine learning.",
    tags: [
      "NPTEL",
      "Quantum Computing",
      "Quantum Machine Learning",
      "Course",
      "January 2027"
    ],
    image: "/images/news.png"
  },
  { date: "4 June 2026", type: "Course Update", title: "NPTEL Course Revamp – Advanced Technical Learning Initiative by IIT Guwahati and PRISM Lab", desc: "The NPTEL course instructed by Prof. Satyajit Das, Head of PRISM Lab, IIT Guwahati, has been extensively revamped for the July–October 2026 cycle.", tags: ["NPTEL","Education","Course Update","Research"], youtube: "https://www.youtube.com/embed/VaJSJXoX4cQ" },
  { date: "21 May 2026", type: "Paper Presentation", title: "Paper Presentation – CFP – 23rd ACM International Conference on Computing Frontiers (CF) 2026, Catania, Italy", desc: "Ms. Rajeswari S., PhD student of Prof. John has presented a paper at the CF – 23rd ACM International Conference on Computing Frontiers (CF) 2026, Catania, Italy.", tags: ["Presentation","Publications","ACM","Research Excellence"] },
  { date: "9 May 2026", type: "Student Achievement", title: "IEEE Luminary of Discovery (Best Research) Award 2026", desc: "Our lab Project Intern, Mr. Dhanvanth Kumar Gude, has received the IEEE Luminary of Discovery (Best Research) Award 2026 from Chandigarh University for his outstanding research excellence.", tags: ["Award","Student Achievement","IEEE","Research Excellence"] },
  { date: "7 May 2026", type: "Academic Visit", title: "Academic Visit to LabSTICC, University of South Brittany, France", desc: "Dr. Satyajit Das is currently on an academic visit to LabSTICC, University of South Brittany, France, from 7th May to 20th July 2026, for collaborative research.", tags: ["Academic Visit","International","France"] },
  { date: "1 April 2026", type: "Research Grant", title: "GENISA Project Funded by ANRF (₹172.80 Lakhs)", desc: "PRISM Lab receives funding for GENISA: A Transformative, Secure, and Extensible ISA for Next-Generation AI (ANRF ARG; Project No. ANRF/ARG/2025/003922/ENS) worth ₹172.80 Lakhs from ANRF.", tags: ["Funding","ANRF","AI","Research Grant"] },
  { date: "6 February 2026", type: "Resource Person", title: "Resource Person at ISEA Phase-III National Workshop, Chandigarh University", desc: "Dr. Satyajit Das served as a Resource Person at the ISEA Phase-III National Workshop held on 6–7 February 2026 at Chandigarh University.", tags: ["Workshop","ISEA","Resource Person"] },
  { date: "16 January 2026", type: "Tutorial", title: "Tutorial & Session Chair at 39th International Conference on VLSI Design 2026", desc: "Dr. Satyajit Das delivered a tutorial on 'Coarse-Grained Reconfigurable Array: Bridging Flexibility and Efficiency in Next-Generation Accelerators,' and also served as Session Chair and Tutorial Chair.", tags: ["VLSI Design","Tutorial","Session Chair","Conference"] },
  { date: "16 January 2026", type: "Tutorial", title: "Tutorial at ISEA-ISAP 2026, IIT Madras", desc: "Delivered tutorial on 'Practical IoT & Edge-Device Security from Silicon to Cloud' at ISEA-ISAP 2026, IIT Madras, Chennai on 16 January 2026.", tags: ["Tutorial","IoT Security","Edge AI","IIT Madras"] },
];
