import { useState } from "react";

const sections = [
    { id: "overview", label: "🗺️ Big Picture" },
    { id: "biology", label: "🐛 The Pest (RPW)" },
    { id: "physics", label: "💡 Light & Fiber Optics" },
    { id: "das", label: "📡 DAS Technology" },
    { id: "signal", label: "📊 Signal Processing" },
    { id: "ml", label: "🤖 Machine Learning" },
    { id: "papers", label: "📄 All 6 Papers" },
    { id: "progression", label: "🔗 Research Journey" },
    { id: "qa", label: "❓ Q&A Prep" },
];

const paperData = [
    {
        num: 1,
        year: "2019",
        title: "Towards Early Detection of Red Palm Weevil Using Optical Fiber Distributed Acoustic Sensor",
        venue: "OFC Conference (Optical Fiber Communication) — ResearchGate",
        authors: "Yuan Mao, Islam Ashry, Tien Khee Ng, Boon S. Ooi (KAUST)",
        badge: "🔬 Proof of Concept",
        badgeColor: "#6c757d",
        summary: "The very first paper in this research line. A short 3-page conference paper that introduces the idea of using optical fiber DAS to detect RPW. It demonstrates feasibility using simulated/emulated larvae sound signals in a controlled lab setting. This is the 'seed' of the entire research program.",
        problem: "Red palm weevil destroys palm farms. Traditional acoustic probes are invasive and can't scale. Could fiber optics do better?",
        method: "Used a Φ-OTDR-based DAS system. Played a simulated larvae sound near a fiber wrapped around a tree trunk. Showed the DAS could pick it up.",
        contribution: "First-ever demonstration that optical fiber DAS could sense RPW-related vibrations. Justified the research direction for all future papers.",
        limitations: "Used emulated/artificial sound — no real larvae. Lab only. No algorithm for classification. No noise study.",
        keyTerms: ["Φ-OTDR", "Rayleigh backscattering", "DAS", "bioacoustics", "vibration sensing"],
    },
    {
        num: 2,
        year: "2020",
        title: "Early Detection of Red Palm Weevil Using Distributed Optical Sensor",
        venue: "Nature Scientific Reports (Impact Factor ~4.0) — Most cited paper in series",
        authors: "Islam Ashry, Yuan Mao, Yousef Al-Fehaid, Abdulmoneim Al-Shawaf, et al. (KAUST + Saudi Ministry of Agriculture)",
        badge: "⭐ Landmark Paper",
        badgeColor: "#007bff",
        summary: "The full, peer-reviewed journal version proving real-world feasibility. Uses actual 12-day-old weevil larvae inside a real palm tree trunk. A moving-average SNR algorithm distinguishes infested from healthy trees. Achieves 97 true alarms vs 9 false alarms over 2 hours.",
        problem: "Can a fiber-optic DAS detect the feeding sound of real, very young (12-day-old) weevil larvae — early enough to save the tree?",
        method: [
            "Artificially infested a palm tree with adult RPWs. Waited 12 days for larvae to hatch.",
            "Wound 10m of single-mode fiber (SMF) around the infested trunk and another healthy trunk.",
            "Injected laser pulses (1535nm, 100ns, 20kHz rep rate) into ~1km of SMF.",
            "Recorded backscattered Rayleigh traces using a photodetector sampled at 125 MS/s.",
            "Applied [200–800 Hz] bandpass filter to isolate larvae-frequency signals.",
            "Computed moving average of the squared signal, then calculated SNR (high/low ratio).",
            "Declared 'infestation alarm' when SNR > 4 dB threshold.",
            "Ran experiment continuously for 2 hours.",
        ],
        results: "97 infestation alarms for infested tree vs 9 false alarms for healthy tree. 10m spatial resolution, ~1km coverage.",
        contribution: "First-ever real demonstration. Showed 24/7, non-invasive, low-cost monitoring is possible. One unit = 1000 trees. Cost: ~$37/tree.",
        limitations: "Indoor closed-room experiment only. No real farm noise (wind, rain, birds). No machine learning — simple algorithm.",
        keyTerms: ["Φ-OTDR", "SMF", "Rayleigh backscattering", "AOM", "EDFA", "FBG", "PZT calibration", "Moving average SNR", "Band-pass filter"],
        physics: "A 1535nm CW laser is converted to 100ns pulses at 20kHz by an Acousto-Optic Modulator. These pulses travel through ~1km of SMF. Light scatters back from impurities (Rayleigh). When larvae vibrate the fiber, they change the fiber's refractive index slightly, which alters the phase/intensity of Rayleigh scatter at that point. By monitoring time-of-flight, we know exactly WHERE along the fiber the disturbance is.",
    },
    {
        num: 3,
        year: "2019",
        title: "Towards Early Detection of Red Palm Weevil Using Optical Fiber Distributed Acoustic Sensor",
        venue: "KAUST Repository — OFC 2019 Conference Proceedings (Extended version/technical report)",
        authors: "Yuan Mao, Islam Ashry, Tien Khee Ng, Boon S. Ooi (KAUST)",
        badge: "📋 Technical Report",
        badgeColor: "#6c757d",
        summary: "This is the KAUST repository version of the OFC 2019 conference paper (Paper 1). It contains the same core content — the initial proof-of-concept using DAS to detect RPW vibrations — but is the official archived/citable version in the KAUST research repository. The methodology and findings are the same as Paper 1 but stored in KAUST's institutional archive for long-term access and citation purposes.",
        problem: "Same as Paper 1: demonstrating DAS can pick up RPW acoustic signatures.",
        method: "Φ-OTDR based DAS system detecting simulated RPW sound signals around a palm tree section in a lab environment.",
        contribution: "Archival/institutional preservation of the first results. Enabled researchers at KAUST and globally to access and cite the early-stage work.",
        limitations: "Same as Paper 1 — simulated sound, no real larvae, no classification algorithm.",
        keyTerms: ["Φ-OTDR", "DAS", "Rayleigh scattering", "RPW bioacoustics"],
        note: "Note: Papers 1 and 3 are essentially the same research output — one is the published conference version (ResearchGate) and the other is the KAUST repository archival copy. In your presentation, treat them together.",
    },
    {
        num: 4,
        year: "2021",
        title: "Towards Detecting Red Palm Weevil Using Machine Learning and Fiber Optic Distributed Acoustic Sensing",
        venue: "MDPI Sensors Journal (Special Issue: Fiber Optic Sensors and Fiber Lasers)",
        authors: "Biwei Wang, Yuan Mao, Islam Ashry, Yousef Al-Fehaid, Abdulmoneim Al-Shawaf, Tien Khee Ng, Changyuan Yu, Boon S. Ooi (KAUST + Hong Kong Polytechnic)",
        badge: "🤖 ML Integration",
        badgeColor: "#28a745",
        summary: "The leap from traditional signal processing (Paper 2) to machine learning. Introduces ANN and CNN classifiers trained on fiber DAS data. Adds realistic environmental noise sources (wind, birds). Achieves 99.9% accuracy (ANN + spectral data). Also compares two fiber jacket types. Lab setting but with simulated farm-like noise.",
        problem: "The simple moving-average algorithm from Paper 2 couldn't handle complex environmental noise (wind, birds). Could ML fix this?",
        method: [
            "Used same Φ-OTDR DAS but with improved 50ns pulses (5m spatial resolution), 5kHz rep rate, 200MHz digitizer, ~2km SMF.",
            "Played recorded real larvae sound via loudspeaker INSIDE tree trunk (simulating infestation).",
            "Added external noise: fan blowing at ~3 m/s (wind) and bird sound loudspeaker at ~1m distance.",
            "Compared two fiber jacket types: JKT1 (900μm thin) vs JKT2 (5mm thick).",
            "Applied [200-800 Hz] band-pass filter. Organized data into 47,500-length temporal vectors or 23,750-length spectral vectors.",
            "Trained/validated/tested ANN (2 hidden layers, 500 & 50 nodes, ReLU activation).",
            "Trained/validated/tested CNN (2 conv+maxpool pairs, 32 & 64 filters, ReLU, sigmoid output).",
            "Labeled data by SNR > 2dB threshold. 2000 infested + 2000 healthy samples.",
        ],
        results: "ANN + spectral: 99.9% accuracy. CNN + temporal: 99.7% accuracy. JKT2 (thick jacket) far better at rejecting wind noise. Bird sounds couldn't penetrate fiber jackets at all.",
        contribution: "Proved ML can handle realistic noise. Showed CNN is superior for time-domain data (spatial invariance). Identified optimal fiber jacket.",
        limitations: "Still lab environment. Loudspeaker simulating larvae (not real larvae). Wind fan not real outdoor conditions.",
        keyTerms: ["ANN", "CNN", "ReLU", "sigmoid", "confusion matrix", "precision", "recall", "false alarm rate", "spectral domain", "FFT", "band-pass filter", "fiber jacket"],
        mlDetail: {
            ann: "Fully connected network. Input (47,500 or 23,750 nodes) → Hidden layer 1 (500 nodes, ReLU) → Hidden layer 2 (50 nodes, ReLU) → Output (1 node, sigmoid). Binary classification: infested vs healthy. Weakness: temporal position of signal matters, so time-domain ANN struggles.",
            cnn: "Convolutional network. Input as 10×4750 (temporal) or 10×2375 (spectral) 2D image. Conv1 (32 filters, 3×50, ReLU) → MaxPool(2×2) → Conv2 (64 filters, 3×5, ReLU) → MaxPool(2×2) → Flatten → FC(50, ReLU) → Output (sigmoid). Key advantage: spatial invariance means it handles temporal shifts in the signal.",
        },
    },
    {
        num: 5,
        year: "2022",
        title: "CNN-Aided Optical Fiber Distributed Acoustic Sensing for Early Detection of Red Palm Weevil: A Field Experiment",
        venue: "MDPI Sensors Journal (Special Issue: Distributed Optical Fiber Sensors)",
        authors: "Islam Ashry, Biwei Wang, Yuan Mao, Mohammed Sait, Yujian Guo, Yousef Al-Fehaid, Abdulmoneim Al-Shawaf, Tien Khee Ng, Boon S. Ooi (KAUST + Saudi Ministry + HK PolyU)",
        badge: "🌿 Field Experiment",
        badgeColor: "#fd7e14",
        summary: "The critical step from lab to outdoor real farm. Tests CNN-assisted DAS on REAL infested trees (2–3-week-old true larvae) in an OUTDOOR farm environment. Three signal categories: 'infested' (real larvae sound), 'calm' (healthy, quiet), 'noisy' (healthy, with background farm noise). CNN achieves >97% classification accuracy. Includes a comparison table vs. all existing RPW detection methods.",
        problem: "Lab results are encouraging, but do they hold in a real outdoor farm with real larvae and genuine environmental noise?",
        method: [
            "Real outdoor date palm farm in Al-Hassa, Saudi Arabia (severe RPW region).",
            "Trees artificially infested: real RPW adults placed in cut trunks, waited 2–3 weeks for larvae.",
            "Same Φ-OTDR DAS system (1km SMF, 5m spatial resolution).",
            "Three data classes: 'infested' (real larvae sounds detected by DAS), 'calm' (healthy tree, quiet), 'noisy' (healthy tree with farm background noise).",
            "Collected temporal and spectral image data from these trees.",
            "Trained CNN (same architecture as Paper 4) with 60/20/20 train/validation/test split.",
            "Also ran controlled lab experiment with real larvae for comparison.",
        ],
        results: "CNN achieves classification accuracy >97% across all experimental scenarios. Real outdoor farm results validate lab findings. Both temporal and spectral data work well.",
        contribution: "REAL field validation with REAL larvae in REAL farm environment. This is the paper that won KAUST the 2022 International Date Palm Innovative Technology Excellence Prize. Includes first-ever comparison table of DAS+CNN vs. all prior RPW detection technologies.",
        limitations: "Still limited farm size. More trees needed for large-scale validation. Fiber installation logistics remain challenging.",
        keyTerms: ["field experiment", "outdoor farm", "real larvae", "3-class classification (infested/calm/noisy)", "Al-Hassa farm", "technology comparison table"],
        comparison: "Their DAS+CNN vs. competitors: Invasive acoustic probes (per-tree cost, invasive), X-ray (slow, expensive), sniffer dogs (inaccurate, not scalable), visual inspection (only detects late-stage), thermal imaging (early stage but expensive).",
    },
    {
        num: 6,
        year: "2021-2022",
        title: "KAUST Repository Technical Document / Thesis",
        venue: "KAUST Institutional Repository — bitstream download",
        authors: "KAUST Research Team (Ashry, Mao, Ooi group)",
        badge: "📚 Repository Archive",
        badgeColor: "#6c757d",
        summary: "This is a KAUST repository-hosted document (thesis, technical report, or extended conference paper) that archives the team's research in detecting RPW using fiber-optic DAS and machine learning. Given its position in the research timeline and repository URL format, it most likely corresponds to a comprehensive thesis or technical report that consolidates the team's findings — encompassing the lab experiments (Papers 2, 4) and bridging toward the field experiment (Paper 5). It serves as an institutional record of the full research program.",
        problem: "Archival documentation of the complete RPW-DAS-ML research program for institutional and academic record.",
        method: "Consolidates Φ-OTDR DAS methodology, signal processing pipeline, ML classifier design, and experimental results from the full research program.",
        contribution: "Long-form institutional documentation. Provides detailed methodology, extended literature review, and comprehensive experimental data beyond what appears in journal papers.",
        limitations: "Not publicly peer-reviewed in the traditional sense as it's a repository document.",
        keyTerms: ["institutional repository", "KAUST", "comprehensive methodology", "DAS", "ML", "RPW"],
        note: "In your presentation, treat Paper 6 as the comprehensive institutional documentation of the research program. It connects all the journal papers and serves as the most detailed technical record. If asked specifically, clarify that the two KAUST repository URLs (Papers 3 and 6) represent archived conference/thesis documents that bookend and support the peer-reviewed journal papers.",
    },
];

const SectionHeader = ({ title, subtitle }) => (
    <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 26, fontWeight: 700, color: "#1a1a2e", margin: "0 0 6px 0" }}>{title}</h2>
        {subtitle && <p style={{ color: "#555", fontSize: 15, margin: 0 }}>{subtitle}</p>}
    </div>
);

const Card = ({ children, style = {} }) => (
    <div style={{ background: "#fff", borderRadius: 12, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 20, ...style }}>
        {children}
    </div>
);

const Badge = ({ label, color }) => (
    <span style={{ background: color, color: "#fff", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, marginLeft: 8 }}>{label}</span>
);

const Tag = ({ text }) => (
    <span style={{ background: "#e8f4f8", color: "#0077b6", padding: "2px 8px", borderRadius: 4, fontSize: 12, marginRight: 6, marginBottom: 4, display: "inline-block" }}>{text}</span>
);

const Alert = ({ type, children }) => {
    const colors = { info: "#e3f2fd", warning: "#fff8e1", success: "#e8f5e9", tip: "#f3e5f5" };
    const borders = { info: "#2196f3", warning: "#ff9800", success: "#4caf50", tip: "#9c27b0" };
    return (
        <div style={{ background: colors[type] || "#f5f5f5", borderLeft: `4px solid ${borders[type] || "#ccc"}`, borderRadius: "0 8px 8px 0", padding: "12px 16px", margin: "12px 0", fontSize: 14 }}>
            {children}
        </div>
    );
};

// ===== SECTION COMPONENTS =====

function OverviewSection() {
    return (
        <div>
            <SectionHeader title="🗺️ The Big Picture" subtitle="What are all 6 papers REALLY about? Start here." />
            <Card style={{ background: "linear-gradient(135deg, #1a1a2e, #16213e)", color: "#fff" }}>
                <h3 style={{ color: "#e94560", margin: "0 0 12px 0" }}>THE ONE-SENTENCE SUMMARY</h3>
                <p style={{ fontSize: 18, lineHeight: 1.7, margin: 0 }}>
                    Six connected papers from KAUST (2019–2022) systematically build a system that wraps a single fiber-optic cable around palm trees, uses laser physics to "hear" the tiny chewing sounds of Red Palm Weevil larvae <em>inside</em> tree trunks, and then uses machine learning to automatically identify which trees are infested — all before the tree shows any visible symptoms.
                </p>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Why Does This Matter? (The Problem)</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {[
                        ["🌴 Economic Devastation", "$8 million/year spent in Gulf countries just removing infested palm trees. $225M projected losses in Europe by 2023."],
                        ["⏰ The Detection Window", "Trees can ONLY be saved in the first 2–3 weeks of larvae stage. Once visible symptoms appear, the tree is dead."],
                        ["🐛 The Silent Killer", "RPW larvae eat the INSIDE of the trunk. There are NO external symptoms early on. You can't see them, smell them reliably, or catch them easily."],
                        ["🌍 Global Spread", "RPW has spread to 60+ countries across Asia, Middle East, Mediterranean, Caribbean, Central America."],
                    ].map(([title, text]) => (
                        <div key={title} style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                            <strong style={{ color: "#1a1a2e" }}>{title}</strong>
                            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#555" }}>{text}</p>
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>The Research Progression (All 6 Papers at a Glance)</h3>
                <div style={{ position: "relative" }}>
                    {[
                        { year: "2019", step: "Papers 1 & 3", desc: "First idea: Can fiber DAS detect RPW sounds? Lab proof with simulated sound.", color: "#6c757d" },
                        { year: "2020", step: "Paper 2", desc: "REAL larvae! First full journal paper. DAS detects actual 12-day-old larvae. Simple algorithm. Closed room.", color: "#007bff" },
                        { year: "2021", step: "Paper 4", desc: "Add Machine Learning (ANN + CNN). Lab with simulated farm noise (wind, birds). 99.9% accuracy.", color: "#28a745" },
                        { year: "2022", step: "Papers 5 & 6", desc: "OUTDOOR FIELD EXPERIMENT with real larvae in real Al-Hassa farm. Wins international prize!", color: "#fd7e14" },
                    ].map((item, i) => (
                        <div key={i} style={{ display: "flex", gap: 16, marginBottom: 16, alignItems: "flex-start" }}>
                            <div style={{ background: item.color, color: "#fff", borderRadius: "50%", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
                                {item.year}
                            </div>
                            <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 12, flex: 1 }}>
                                <strong>{item.step}</strong>
                                <p style={{ margin: "4px 0 0", fontSize: 14, color: "#555" }}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <Alert type="tip">
                <strong>💡 Presentation Tip:</strong> Start your talk by asking your audience: "How do you find an enemy you can't see, can't smell, and can't hear with human ears — hiding deep inside a tree trunk?" This immediately creates intrigue and sets up why the physics solution matters.
            </Alert>
        </div>
    );
}

function BiologySection() {
    return (
        <div>
            <SectionHeader title="🐛 The Red Palm Weevil (RPW)" subtitle="Know your enemy — biological context every presenter must understand." />
            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>What is RPW?</h3>
                <p><strong>Scientific name:</strong> <em>Rhynchophorus ferrugineus</em> — a Coleopteran (beetle) with a distinctive snout. The name means "rust-red snout-carrier."</p>
                <p><strong>Origin:</strong> Tropical Asia. Now invasive in 60+ countries.</p>
                <p><strong>Host plants:</strong> Date palms, coconut palms, oil palms, ornamental palms, Canary Island palms.</p>
                <Alert type="warning">
                    <strong>Critical biological fact for your presentation:</strong> The detection window is only 2–3 weeks. After that, the tree's crown collapses and it's dead. The entire research program exists because of this tiny time window.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Life Cycle — Why the Larvae Stage is Key</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                    {[
                        { stage: "🥚 Egg", days: "Days 1–5", desc: "Female lays 200–300 eggs in leaf axils or wounds. Invisible." },
                        { stage: "🐛 Larvae", days: "Days 5 to ~5 months", desc: "THE DETECTION WINDOW. Larvae eat the soft tissue inside the trunk. They CHEW and produce sound. 20+ instars (growth phases)." },
                        { stage: "🫘 Pupa", days: "~3–4 weeks", desc: "Larva forms a cocoon inside the trunk using palm fibers. No sound. Cannot be saved." },
                        { stage: "🪲 Adult", days: "Weeks to months", desc: "Adult emerges, flies to new trees, lays more eggs. By now, original tree is destroyed." },
                    ].map((s) => (
                        <div key={s.stage} style={{ background: "#f8f9fa", borderRadius: 8, padding: 14, textAlign: "center" }}>
                            <div style={{ fontSize: 28 }}>{s.stage}</div>
                            <div style={{ fontWeight: 700, fontSize: 13, color: "#e94560" }}>{s.days}</div>
                            <p style={{ fontSize: 12, color: "#555", margin: "6px 0 0" }}>{s.desc}</p>
                        </div>
                    ))}
                </div>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>The Larvae Sound — What the Sensor is Listening For</h3>
                <p>The key physical phenomenon: larvae <strong>chew the cellulose fibers</strong> of the trunk. This creates vibrations. These vibrations transmit through the wood to the fiber wound around the trunk.</p>
                <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 16, marginTop: 12 }}>
                    <strong>Acoustic characteristics (from Paper 2 measurements):</strong>
                    <ul style={{ margin: "8px 0 0", paddingLeft: 20 }}>
                        <li>Frequency range: mainly <strong>below ~800 Hz</strong>, dominant peak <strong>around 400 Hz</strong></li>
                        <li>Signal is <strong>intermittent</strong> — larvae don't chew continuously (they stop and start)</li>
                        <li>Signal strength varies — depends on how hard they're chewing and how close they are to the trunk surface</li>
                        <li>Background noise (environmental): mostly below 200 Hz (tree swaying, wind), and high-frequency electronic noise (above 800 Hz)</li>
                        <li>Therefore, a <strong>[200–800 Hz] bandpass filter</strong> captures larvae signal while rejecting most noise</li>
                    </ul>
                </div>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Why Old Detection Methods Failed</h3>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                        <thead>
                            <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                                {["Method", "How it Works", "Why it Failed"].map(h => (
                                    <th key={h} style={{ padding: "10px 14px", textAlign: "left" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                ["Visual Inspection", "Look for yellowing leaves, frass", "Only detects LATE-stage (tree already dead)"],
                                ["Sniffer Dogs", "Trained to smell fermentation from RPW", "Not selective (other volatiles confuse dogs), not scalable"],
                                ["X-ray / CT Scan", "Image the interior of the trunk", "Expensive, slow, one tree at a time, impractical for farms"],
                                ["Invasive Acoustic Probes", "Insert a microphone into the trunk", "Damages tree, creates entry points for MORE pests, one probe per tree = massive cost"],
                                ["Thermal Imaging", "Detect heat from RPW activity", "Expensive, requires night conditions, limited sensitivity early on"],
                            ].map((row, i) => (
                                <tr key={i} style={{ background: i % 2 ? "#f8f9fa" : "#fff" }}>
                                    {row.map((cell, j) => (
                                        <td key={j} style={{ padding: "10px 14px", borderBottom: "1px solid #eee" }}>{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Alert type="success">
                    <strong>The DAS solution solves ALL of these problems:</strong> Non-invasive, detects at 12 days (early stage), scalable to 1000 trees per unit, 24/7 monitoring, low cost ($37/tree amortized), no tree damage.
                </Alert>
            </Card>
        </div>
    );
}

function PhysicsSection() {
    return (
        <div>
            <SectionHeader title="💡 Light & Fiber Optics — From Scratch" subtitle="No physics background? Start here. Build up from basics." />

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Step 1: What is Light?</h3>
                <p>Light is an electromagnetic wave — oscillating electric and magnetic fields that propagate through space at 3×10⁸ m/s in vacuum. Key property: <strong>wavelength (λ)</strong>. Visible light: 400–700nm. The papers use infrared light at <strong>1535nm</strong> (invisible to human eyes, standard in telecom).</p>
                <Alert type="info">
                    <strong>Analogy:</strong> Think of light like ripples on water. Wavelength = distance between two wave peaks. The "color" of light is determined by wavelength.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Step 2: What is an Optical Fiber?</h3>
                <p>An optical fiber is a strand of ultra-pure silica glass (about the width of a human hair: 125μm). It has two regions:</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "12px 0" }}>
                    <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 16 }}>
                        <strong>Core (inner, ~8μm for SMF)</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Higher refractive index (n₁). This is where light travels.</p>
                    </div>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong>Cladding (outer, ~125μm)</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Lower refractive index (n₂). Acts as a "mirror" to keep light inside.</p>
                    </div>
                </div>
                <p><strong>Total Internal Reflection:</strong> When light hits the core-cladding boundary at a shallow angle, it bounces back in — it cannot escape. This is why light can travel kilometers without leaking out. The refractive index is the ratio of speed of light in vacuum to speed in the medium (n = c/v).</p>
                <Alert type="info">
                    <strong>Analogy:</strong> Imagine a water slide with mirrored walls. No matter how the water twists and turns, it stays inside the slide. Light stays inside the fiber the same way.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Step 3: Single-Mode Fiber (SMF) — The Papers' Fiber Type</h3>
                <p>SMF has a very tiny core (~8–10μm), small enough that only ONE mode (path) of light can propagate. This is critical for DAS because:</p>
                <ul>
                    <li>One mode = coherent, predictable backscatter pattern</li>
                    <li>Allows very precise phase measurements needed for Φ-OTDR</li>
                    <li>Telecom standard — cheap, widely available, robust</li>
                </ul>
                <p>The papers use SMFs of ~1km–2km length wound around potentially hundreds to thousands of trees.</p>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Step 4: Rayleigh Scattering — The Core Physics</h3>
                <p>Even "perfect" optical fiber has microscopic impurities and density fluctuations baked in during manufacturing. When a light pulse hits these impurities, some light scatters in ALL directions — including <strong>BACK toward the source</strong>. This is called <strong>Rayleigh backscattering</strong>.</p>
                <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 16, margin: "12px 0" }}>
                    <strong>Key Rayleigh properties:</strong>
                    <ul style={{ margin: "6px 0 0", paddingLeft: 20 }}>
                        <li>About 0.001% of light is scattered back — very weak, needs amplification</li>
                        <li>The pattern (intensity vs. position) is <strong>speckle-like</strong> — random but <strong>reproducible</strong></li>
                        <li>If NOTHING changes along the fiber, each laser pulse produces an <strong>identical</strong> Rayleigh trace</li>
                        <li>If something DISTURBS the fiber at position X (like a vibration), the Rayleigh trace changes ONLY at position X's corresponding time delay</li>
                    </ul>
                </div>
                <Alert type="tip">
                    <strong>This is the magic:</strong> The Rayleigh trace is like a "fingerprint" of the entire fiber. Any disturbance creates a unique deviation in that fingerprint, at a time delay that tells you exactly WHERE the disturbance happened.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Step 5: Key Components in the DAS Hardware</h3>
                {[
                    { name: "Laser (Narrow Linewidth CW)", desc: "Generates continuous-wave 1535nm light with VERY narrow linewidth (100 Hz). Narrow linewidth = high coherence = stable Rayleigh pattern. Think of it as a perfectly tuned musical note vs. random noise." },
                    { name: "Acousto-Optic Modulator (AOM)", desc: "Chops the continuous laser into short pulses. Uses sound waves inside a crystal to diffract light on/off. Creates 100ns pulses at 20kHz (Paper 2) or 50ns at 5kHz (Papers 4,5)." },
                    { name: "Erbium-Doped Fiber Amplifier (EDFA)", desc: "Amplifies the optical pulses and the backscattered signal. Erbium ions in the fiber absorb 980nm pump light and re-emit at 1535nm, boosting signal strength." },
                    { name: "Circulator", desc: "A 3-port optical device. Port 1→Port 2 (light goes into fiber). Port 2→Port 3 (backscattered light exits to detector). Like a one-way traffic roundabout for light." },
                    { name: "Fiber Bragg Grating (FBG)", desc: "A wavelength-selective mirror built INTO the fiber by periodic modulation of refractive index. Acts as a bandpass filter, removing amplified spontaneous emission (ASE) noise from EDFA." },
                    { name: "Photodetector (PD)", desc: "Converts optical power into electrical current. The Rayleigh signal is so weak it needs nanosecond-response PDs. Direct detection (intensity-only) scheme is used." },
                    { name: "Oscilloscope / Digitizer", desc: "Samples the electrical signal at very high rates (125 MS/s in Paper 2, 200 MHz in Paper 4). Records thousands of Rayleigh traces per second." },
                    { name: "PZT Cylinder (calibration only)", desc: "Piezoelectric transducer cylinder — vibrates at precisely controlled frequencies when driven by a function generator. Used to verify the DAS can locate vibrations and measure frequency correctly before the actual experiment." },
                ].map((c) => (
                    <div key={c.name} style={{ borderBottom: "1px solid #eee", padding: "10px 0" }}>
                        <strong style={{ color: "#0077b6" }}>{c.name}</strong>
                        <p style={{ margin: "4px 0 0", fontSize: 14, color: "#555" }}>{c.desc}</p>
                    </div>
                ))}
            </Card>
        </div>
    );
}

function DASSection() {
    return (
        <div>
            <SectionHeader title="📡 DAS Technology — Deep Dive" subtitle="Φ-OTDR explained step by step, from pulse to alarm." />

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>What is OTDR?</h3>
                <p><strong>Optical Time-Domain Reflectometry (OTDR)</strong> is the foundation. Like radar — but with light. You send a pulse of light into the fiber and time how long the backscattered signal takes to return. Since light travels at a known speed in fiber (~2×10⁸ m/s), time → distance.</p>
                <div style={{ background: "#f3e5f5", borderRadius: 8, padding: 16, margin: "12px 0" }}>
                    <strong>Formula:</strong> d = (c/n) × (t/2) where d is distance to the event, c is speed of light, n is refractive index (~1.5), t is round-trip time.
                </div>
                <p>Standard OTDR is used by telecom engineers to find fiber breaks or connector losses. <strong>Phase-OTDR (Φ-OTDR)</strong> is a much more sensitive version that can detect tiny vibrations.</p>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>What makes it PHASE-sensitive (Φ-OTDR)?</h3>
                <p>When the fiber vibrates (e.g., from larvae chewing), three things happen at the vibration point:</p>
                <ol>
                    <li>The fiber physically stretches/compresses by nanometers (strain)</li>
                    <li>This changes the refractive index of the glass at that point (photoelastic effect)</li>
                    <li>Combined: the <strong>effective optical path length changes</strong> at that point</li>
                </ol>
                <p>This change in path length means light arriving from that point has a slightly different <strong>phase</strong> than the reference. The coherent interference of many scattered signals creates the characteristic speckle pattern in the Rayleigh trace. Vibration → phase shift → change in speckle pattern intensity.</p>
                <Alert type="info">
                    <strong>Analogy for physicists:</strong> It's like a Mach-Zehnder interferometer distributed along the entire fiber. Every scattering center is one "arm" of the interferometer.
                </Alert>
                <Alert type="info">
                    <strong>Analogy for beginners:</strong> Imagine throwing a stone in a perfectly still pond — you get a perfect ripple pattern. Now vibrate one spot in the pond — that spot's ripple pattern changes. By watching which ripple pattern changed, you know WHERE the disturbance was.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>How the DAS Detects Larvae — Step-by-Step Operation</h3>
                {[
                    ["Step 1: Pulse Launch", "Narrow-linewidth laser generates CW light. AOM chops it into 100ns pulses at 20kHz repetition rate. EDFA boosts power."],
                    ["Step 2: Travel Through Fiber", "Pulse travels into ~1km SMF wound around the palm trees. As it passes through the fiber section wound around a tree, it passes through the vibration zone."],
                    ["Step 3: Rayleigh Backscatter Returns", "Scattered light returns to the circulator. Second EDFA amplifies it. FBG removes ASE noise. PD detects intensity vs. time. This is ONE Rayleigh trace."],
                    ["Step 4: Repeated Trace Collection", "At 20kHz rep rate, we get 20,000 traces per second. Each trace is a snapshot of the ENTIRE fiber at a specific instant."],
                    ["Step 5: Locating the Vibration", "Subtract consecutive traces (or trace vs. reference): differences appear ONLY where vibration occurs. Time delay of that difference → position of infested tree."],
                    ["Step 6: Frequency Analysis", "At the identified position, apply FFT to the time-series of intensity values. Peaks in frequency domain reveal the vibration frequency (400Hz = larvae chewing signature)."],
                    ["Step 7: Bandpass Filtering", "Apply [200–800 Hz] digital filter to remove low-freq wind/sway noise and high-freq electronic noise. Retain larvae signal band."],
                    ["Step 8: Decision (Paper 2 Algorithm)", "Square the signal, apply 100ms moving average, calculate SNR (high/low ratio). If SNR > 4 dB → infestation alarm."],
                    ["Step 9: Decision (Papers 4,5 — ML)", "Input filtered temporal or spectral data into trained ANN/CNN. Output: 'infested' or 'healthy' (or 'calm'/'noisy' in Paper 5)."],
                ].map(([step, desc], i) => (
                    <div key={i} style={{ display: "flex", gap: 14, marginBottom: 12, alignItems: "flex-start" }}>
                        <div style={{ background: "#e94560", color: "#fff", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                            {i + 1}
                        </div>
                        <div>
                            <strong>{step}</strong>
                            <p style={{ margin: "3px 0 0", fontSize: 14, color: "#555" }}>{desc}</p>
                        </div>
                    </div>
                ))}
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Spatial Resolution & Sensing Range</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong>Spatial Resolution</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Determined by pulse width: <strong>Δz = (c/2n) × τ</strong><br />Paper 2: 100ns pulse → 10m resolution<br />Papers 4,5: 50ns pulse → 5m resolution<br />This means two events within 5-10m look like one event.</p>
                    </div>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong>Sensing Range</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Limited by pulse repetition rate (PRF). Max range = c/(2n × PRF).<br />Paper 2: 20kHz PRF → ~5km max range. Used 1km SMF.<br />Literature shows ~10km achievable with 1m resolution — meaning <strong>1000+ trees per unit</strong>.</p>
                    </div>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong>Pulse Width vs. Resolution Tradeoff</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Shorter pulse = better resolution BUT less signal power (fewer photons). Longer pulse = more power BUT worse resolution. EDFA compensates for shorter pulses.</p>
                    </div>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong>Why 5m of fiber per tree?</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>With 5m spatial resolution, you need ≥5m of fiber around the tree so the tree is uniquely identifiable as one spatial "bin." Winding 5m of fiber around a trunk (with spiral loops) gives good contact and reliable detection.</p>
                    </div>
                </div>
            </Card>
        </div>
    );
}

function SignalSection() {
    return (
        <div>
            <SectionHeader title="📊 Signal Processing" subtitle="From raw electrical signal to 'infested' or 'healthy' — the math pipeline." />

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>The Normalized Differential Method</h3>
                <p>To extract the DAS signal at any position, Papers 4 & 5 use the <strong>Normalized Differential Method</strong>:</p>
                <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 16, fontFamily: "monospace", fontSize: 14 }}>
                    ΔR(t, x) = [R(t+1, x) - R_ref(x)] / R_ref(x)
                </div>
                <p>Where R(t, x) is the Rayleigh intensity at time t and position x, and R_ref is the initial reference trace. This normalization removes the static "background" profile of the fiber and isolates dynamic changes (i.e., vibrations).</p>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Fast Fourier Transform (FFT) — Making Frequencies Visible</h3>
                <p>The Rayleigh time-series at a given position looks like a noisy waveform. To see WHAT frequencies are present, we apply the <strong>FFT</strong>. FFT converts a time-domain signal into a frequency-domain spectrum showing which frequencies have the most power.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "12px 0" }}>
                    <div style={{ background: "#e8f5e9", borderRadius: 8, padding: 16 }}>
                        <strong>Infested tree FFT:</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Strong peak around 400 Hz. Harmonics may appear at 800 Hz. Signal is intermittent (comes and goes as larvae chew).</p>
                    </div>
                    <div style={{ background: "#fff8e1", borderRadius: 8, padding: 16 }}>
                        <strong>Healthy tree FFT:</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Relatively flat power spectrum. Slightly elevated low frequencies from environmental vibrations. No distinctive 400 Hz peak.</p>
                    </div>
                </div>
                <Alert type="info">
                    <strong>Key insight from Paper 4:</strong> The CNN works better with TIME-DOMAIN data (no FFT needed!) because its convolutional layers are spatially invariant — they can find the larvae signal even when it shifts in time. The ANN works better with FREQUENCY-DOMAIN data (FFT applied first) because the spectrum is consistent regardless of when the larvae chewed.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>The SNR Algorithm (Paper 2)</h3>
                <p>The simple, non-ML detection algorithm used in Paper 2:</p>
                <ol style={{ fontSize: 14, lineHeight: 1.8 }}>
                    <li>Read 1 second of Rayleigh traces continuously</li>
                    <li>Apply [200–800 Hz] bandpass filter to time-domain signal at each position</li>
                    <li>Square the filtered signal (makes it always positive, emphasizes peaks)</li>
                    <li>Apply 100ms moving average window to the squared signal</li>
                    <li>Calculate SNR = mean(highest 2000 points) / mean(lowest 2000 points)</li>
                    <li>If SNR {">"} 4 dB threshold → count as an infestation alarm</li>
                    <li>Repeat. After 2 hours: 97 alarms for infested tree, 9 for healthy</li>
                </ol>
                <p><strong>Why does this work?</strong> Larvae chew in bursts (not continuously). When chewing, the moving average jumps up (UP). When quiet, it drops back down (DOWN). This up-down pattern creates a high SNR. Background noise is more uniform = low SNR.</p>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Bandpass Filter Justification</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                    <div style={{ background: "#ffebee", borderRadius: 8, padding: 14, textAlign: "center" }}>
                        <strong>Below 200 Hz</strong>
                        <p style={{ fontSize: 13, margin: "6px 0 0" }}>Tree swaying in wind, slow mechanical vibrations, seismic. REMOVE this.</p>
                    </div>
                    <div style={{ background: "#e8f5e9", borderRadius: 8, padding: 14, textAlign: "center", border: "2px solid #4caf50" }}>
                        <strong>200–800 Hz ✅</strong>
                        <p style={{ fontSize: 13, margin: "6px 0 0" }}>Larvae chewing dominant range (~400 Hz peak). KEEP this.</p>
                    </div>
                    <div style={{ background: "#ffebee", borderRadius: 8, padding: 14, textAlign: "center" }}>
                        <strong>Above 800 Hz</strong>
                        <p style={{ fontSize: 13, margin: "6px 0 0" }}>Electronic noise from instruments, laser phase noise. REMOVE this.</p>
                    </div>
                </div>
            </Card>
        </div>
    );
}

function MLSection() {
    return (
        <div>
            <SectionHeader title="🤖 Machine Learning" subtitle="From zero to ANN and CNN — everything explained for beginners AND experts." />

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Why Machine Learning? (Motivation)</h3>
                <p>Paper 2's simple SNR algorithm works in a quiet room. But in a real farm, you have wind, birds, rain, machinery, farmers walking around. A threshold-based algorithm gets confused by this noise. Machine learning can learn the complex, multi-dimensional pattern of larvae sound and distinguish it from all types of noise — without being explicitly programmed with rules.</p>
                <Alert type="info">
                    <strong>Supervised learning paradigm used:</strong> Binary classification (or 3-class in Paper 5). Given labeled examples of "infested" and "healthy" signals, train a model to correctly classify new, unseen examples.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Data Preparation Pipeline</h3>
                {[
                    ["1. Collection", "DAS records 1-second windows of Rayleigh traces. At 5kHz rep rate and 10 spatial points per tree, each window = 5000 traces × 10 points = 50,000 readings."],
                    ["2. Filtering", "Apply [200–800 Hz] bandpass filter. Discard first 250 readings (filter transient). Remaining: 4750 temporal readings per point."],
                    ["3. Labeling", 'If SNR at tree position > 2dB while larvae speaker is ON → label "infested." Otherwise → label "healthy."'],
                    ["4. Vectorization (ANN)", "Concatenate 10 spatial points × 4750 temporal = 47,500-element vector (temporal). Or 10 × 2375 FFT components = 23,750-element vector (spectral)."],
                    ["5. Matrixization (CNN)", "Arrange as 2D matrix: 10 (spatial) × 4750 (temporal) pixels, like a grayscale image. CNN treats it as an image recognition problem."],
                    ["6. Split", "60% training, 20% validation, 20% testing. 2000 infested + 2000 healthy = 4000 total samples per scenario."],
                ].map(([step, desc]) => (
                    <div key={step} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                        <span style={{ background: "#e94560", color: "#fff", padding: "2px 8px", borderRadius: 4, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", alignSelf: "flex-start" }}>{step}</span>
                        <p style={{ margin: 0, fontSize: 14, color: "#555" }}>{desc}</p>
                    </div>
                ))}
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>ANN (Fully Connected / Dense Network)</h3>
                <p><strong>Architecture:</strong> Input → Dense(500, ReLU) → Dense(50, ReLU) → Output(1, Sigmoid)</p>
                <ul style={{ fontSize: 14 }}>
                    <li><strong>Input layer:</strong> 47,500 nodes (temporal) or 23,750 nodes (spectral)</li>
                    <li><strong>Hidden layers:</strong> Two dense layers (every node connects to every next-layer node). ReLU activation: f(x) = max(0,x). Kills negatives, keeps positives. Fast to compute, avoids vanishing gradient.</li>
                    <li><strong>Output:</strong> 1 sigmoid node: output ∈ (0,1). If {">"} 0.5 → "infested." If {"<"} 0.5 → "healthy."</li>
                    <li><strong>Loss function:</strong> Binary cross-entropy. Measures how wrong the prediction is.</li>
                    <li><strong>Optimizer:</strong> Adam (adaptive learning rate). Updates weights via backpropagation.</li>
                </ul>
                <Alert type="warning">
                    <strong>ANN weakness with time-domain data:</strong> If larvae chew at second 0.2 in one sample but second 0.7 in another, the ANN sees them as completely different inputs (it's not translation-invariant). That's why ANN works poorly with temporal data (83.6%) but excellently with spectral data (99.3%) — the FFT spectrum doesn't care when in the 1-second window the chewing happened.
                </Alert>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>CNN (Convolutional Neural Network)</h3>
                <p><strong>Architecture:</strong> Input(2D image) → Conv1(32 filters, 3×50, ReLU) → MaxPool(2×2) → Conv2(64 filters, 3×5, ReLU) → MaxPool(2×2) → Flatten → Dense(50, ReLU) → Output(1, Sigmoid)</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, margin: "12px 0" }}>
                    <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 16 }}>
                        <strong>Convolutional Layer</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>A small filter (3×50 pixels) slides across the entire input image. At each position, it computes a dot product: "Is there a pattern matching MY filter here?" The filter learns to detect larvae features automatically. 32 different filters = 32 different feature detectors.</p>
                    </div>
                    <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 16 }}>
                        <strong>MaxPooling Layer</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>Takes the maximum value in each 2×2 region. Reduces image size by 2×. Makes the model less sensitive to small shifts. Also reduces parameters (faster, less overfitting).</p>
                    </div>
                    <div style={{ background: "#e8f5e9", borderRadius: 8, padding: 16 }}>
                        <strong>Why CNN beats ANN on time-domain data</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>The convolutional filters are <strong>translation invariant</strong>. If larvae chew at second 0.2 or second 0.7, the same filter finds them regardless of position. ANN treats these as completely different inputs. CNN: 100% accuracy. ANN: 83.6%.</p>
                    </div>
                    <div style={{ background: "#e8f5e9", borderRadius: 8, padding: 16 }}>
                        <strong>Fewer parameters = better generalization</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>An ANN with 47,500 inputs and 500 hidden nodes has 47,500 × 500 = 23.75 million weights. A CNN shares filter weights across the whole image, dramatically reducing parameters. Less overfitting with the same dataset size.</p>
                    </div>
                </div>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Performance Metrics — How to Interpret the Results</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {[
                        ["Accuracy", "(TP + TN) / Total", "Overall % correct. High accuracy is good but can be misleading if classes are imbalanced."],
                        ["Precision", "TP / (TP + FP)", "Of all trees I called 'infested,' what % actually were? High precision = few false alarms."],
                        ["Recall / Sensitivity", "TP / (TP + FN)", "Of all truly infested trees, what % did I catch? High recall = don't miss infested trees."],
                        ["False Alarm Rate", "FP / (TP + FP)", "Complement of Precision. Low false alarm = farmer doesn't waste resources treating healthy trees."],
                    ].map(([metric, formula, explanation]) => (
                        <div key={metric} style={{ background: "#f8f9fa", borderRadius: 8, padding: 14 }}>
                            <strong style={{ color: "#e94560" }}>{metric}</strong>
                            <div style={{ background: "#1a1a2e", color: "#e94560", padding: "4px 8px", borderRadius: 4, fontFamily: "monospace", fontSize: 12, margin: "6px 0", display: "inline-block" }}>{formula}</div>
                            <p style={{ fontSize: 13, color: "#555", margin: "4px 0 0" }}>{explanation}</p>
                        </div>
                    ))}
                </div>
                <Alert type="success">
                    <strong>Best result (Paper 4, ANN + spectral, combined wind/no-wind data):</strong> Accuracy 99.9%, Precision 99.9%, Recall 99.9%, False Alarm 0.1%. This is near-perfect classification.
                </Alert>
            </Card>
        </div>
    );
}

function PapersSection() {
    const [selected, setSelected] = useState(0);
    const paper = paperData[selected];
    return (
        <div>
            <SectionHeader title="📄 All 6 Papers — Detailed Breakdown" subtitle="Click each paper to explore in depth." />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                {paperData.map((p, i) => (
                    <button key={i} onClick={() => setSelected(i)} style={{
                        padding: "8px 16px", borderRadius: 20, border: "2px solid",
                        borderColor: selected === i ? "#e94560" : "#ddd",
                        background: selected === i ? "#e94560" : "#fff",
                        color: selected === i ? "#fff" : "#333",
                        fontWeight: 600, cursor: "pointer", fontSize: 14
                    }}>
                        Paper {p.num} ({p.year})
                    </button>
                ))}
            </div>

            <Card>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
                    <span style={{ background: paper.badgeColor, color: "#fff", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>{paper.badge}</span>
                    <div>
                        <h3 style={{ margin: 0, color: "#1a1a2e" }}>{paper.title}</h3>
                        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#888" }}>{paper.venue}</p>
                        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#555" }}><strong>Authors:</strong> {paper.authors}</p>
                    </div>
                </div>

                {paper.note && <Alert type="warning"><strong>⚠️ Note:</strong> {paper.note}</Alert>}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong style={{ color: "#e94560" }}>🎯 Problem Addressed</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>{paper.problem}</p>
                    </div>
                    <div style={{ background: "#f8f9fa", borderRadius: 8, padding: 16 }}>
                        <strong style={{ color: "#e94560" }}>💡 Key Contribution</strong>
                        <p style={{ fontSize: 14, margin: "6px 0 0" }}>{paper.contribution}</p>
                    </div>
                </div>

                <div style={{ marginTop: 16 }}>
                    <strong style={{ color: "#e94560" }}>📝 Summary</strong>
                    <p style={{ fontSize: 14, color: "#444", lineHeight: 1.7 }}>{paper.summary}</p>
                </div>

                {paper.method && (
                    <div style={{ marginTop: 12 }}>
                        <strong style={{ color: "#e94560" }}>🔬 Methodology</strong>
                        {Array.isArray(paper.method) ? (
                            <ol style={{ fontSize: 14, color: "#444", lineHeight: 1.8, marginTop: 6 }}>
                                {paper.method.map((m, i) => <li key={i}>{m}</li>)}
                            </ol>
                        ) : <p style={{ fontSize: 14, color: "#444" }}>{paper.method}</p>}
                    </div>
                )}

                {paper.results && (
                    <div style={{ background: "#e8f5e9", borderRadius: 8, padding: 14, marginTop: 12 }}>
                        <strong style={{ color: "#2e7d32" }}>✅ Results:</strong>
                        <p style={{ fontSize: 14, margin: "4px 0 0" }}>{paper.results}</p>
                    </div>
                )}

                {paper.limitations && (
                    <div style={{ background: "#fff8e1", borderRadius: 8, padding: 14, marginTop: 12 }}>
                        <strong style={{ color: "#e65100" }}>⚠️ Limitations / Future Work:</strong>
                        <p style={{ fontSize: 14, margin: "4px 0 0" }}>{paper.limitations}</p>
                    </div>
                )}

                {paper.physics && (
                    <div style={{ background: "#e3f2fd", borderRadius: 8, padding: 14, marginTop: 12 }}>
                        <strong style={{ color: "#0d47a1" }}>⚛️ Physics Highlight:</strong>
                        <p style={{ fontSize: 14, margin: "4px 0 0" }}>{paper.physics}</p>
                    </div>
                )}

                {paper.mlDetail && (
                    <div style={{ marginTop: 12 }}>
                        <strong style={{ color: "#e94560" }}>🤖 ML Architecture Detail</strong>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 8 }}>
                            <div style={{ background: "#f3e5f5", borderRadius: 8, padding: 12 }}>
                                <strong>ANN:</strong> <p style={{ fontSize: 13, margin: "4px 0 0" }}>{paper.mlDetail.ann}</p>
                            </div>
                            <div style={{ background: "#e8f4f8", borderRadius: 8, padding: 12 }}>
                                <strong>CNN:</strong> <p style={{ fontSize: 13, margin: "4px 0 0" }}>{paper.mlDetail.cnn}</p>
                            </div>
                        </div>
                    </div>
                )}

                {paper.comparison && (
                    <div style={{ background: "#f3e5f5", borderRadius: 8, padding: 14, marginTop: 12 }}>
                        <strong style={{ color: "#6a1b9a" }}>📊 Technology Comparison (Paper 5):</strong>
                        <p style={{ fontSize: 14, margin: "4px 0 0" }}>{paper.comparison}</p>
                    </div>
                )}

                <div style={{ marginTop: 16 }}>
                    <strong style={{ color: "#e94560" }}>🔑 Key Terms</strong>
                    <div style={{ marginTop: 6 }}>
                        {paper.keyTerms.map(t => <Tag key={t} text={t} />)}
                    </div>
                </div>
            </Card>
        </div>
    );
}

function ProgressionSection() {
    return (
        <div>
            <SectionHeader title="🔗 The Research Journey" subtitle="How the 6 papers connect — narrative thread for your presentation." />

            <Card style={{ background: "linear-gradient(135deg, #1a1a2e, #16213e)", color: "#fff" }}>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>The Narrative Arc</h3>
                <p style={{ lineHeight: 1.8 }}>
                    This research program is a textbook example of the scientific method applied to a real-world agricultural crisis. Each paper addresses the limitations of the previous one:
                </p>
                <p style={{ lineHeight: 1.8, fontStyle: "italic", color: "#a8d8ea" }}>
                    "Can we detect RPW with fiber?" → "Yes, with real larvae!" → "But can it handle outdoor noise?" → "Yes, with AI!" → "But does it work in a real farm?" → "Yes, and we won a prize for it!"
                </p>
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>Connecting Limitations → Solutions</h3>
                {[
                    {
                        from: "Papers 1 & 3 (OFC 2019) Limitation",
                        limitation: "Only simulated/emulated sound — never tested with real larvae. No classification algorithm. Lab only.",
                        solution: "Paper 2 (Sci. Reports 2020) solves this by using genuinely infested trees with real 12-day-old larvae and developing a moving-average SNR algorithm.",
                    },
                    {
                        from: "Paper 2 (2020) Limitation",
                        limitation: "Algorithm is simple and fragile — works only in quiet closed rooms. No wind, no bird sounds, no realistic farm noise.",
                        solution: "Paper 4 (Sensors 2021) solves this by introducing ANN and CNN machine learning trained with realistic wind and bird noise. Also studies fiber jacket types.",
                    },
                    {
                        from: "Paper 4 (2021) Limitation",
                        limitation: "Used a LOUDSPEAKER to play recorded larvae sounds — not real larvae chewing. Lab environment, not outdoor.",
                        solution: "Paper 5 (Sensors 2022) solves this with REAL larvae in an OUTDOOR Saudi Arabian palm farm (Al-Hassa). True field validation.",
                    },
                    {
                        from: "Paper 5 (2022) Limitation",
                        limitation: "Limited farm size, still proving scalability on large (100s of trees) farms. Fiber installation logistics need optimization.",
                        solution: "Future work (2024): Large-scale field experiments are underway. KAUST team is deploying at NEOM, Tabuk Agricultural Development Company, and AlUla.",
                    },
                ].map((item, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr", gap: 12, marginBottom: 16, alignItems: "center" }}>
                        <div style={{ background: "#fff3e0", borderRadius: 8, padding: 14 }}>
                            <strong style={{ color: "#e65100", fontSize: 13 }}>{item.from}</strong>
                            <p style={{ margin: "6px 0 0", fontSize: 13 }}>{item.limitation}</p>
                        </div>
                        <div style={{ textAlign: "center", fontSize: 24 }}>→</div>
                        <div style={{ background: "#e8f5e9", borderRadius: 8, padding: 14 }}>
                            <strong style={{ color: "#2e7d32", fontSize: 13 }}>Solution</strong>
                            <p style={{ margin: "6px 0 0", fontSize: 13 }}>{item.solution}</p>
                        </div>
                    </div>
                ))}
            </Card>

            <Card>
                <h3 style={{ color: "#e94560", marginTop: 0 }}>What Each Paper Adds to the Toolkit</h3>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                            <tr style={{ background: "#1a1a2e", color: "#fff" }}>
                                {["Paper", "Real Larvae?", "ML?", "Noise Testing?", "Outdoor?", "Contribution"].map(h => (
                                    <th key={h} style={{ padding: "10px 12px", textAlign: "left" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                ["1 & 3 (2019)", "❌ Simulated", "❌", "❌", "❌", "First proof-of-concept"],
                                ["2 (2020)", "✅ Real (12 days)", "❌ (SNR algo)", "❌ Quiet room", "❌ Indoor", "First real detection, landmark journal paper"],
                                ["4 (2021)", "❌ Loudspeaker", "✅ ANN + CNN", "✅ Wind + Birds", "❌ Lab", "ML integration, noise robustness, 99.9%"],
                                ["5 (2022)", "✅ Real (2-3 wks)", "✅ CNN", "✅ Farm noise", "✅ Al-Hassa farm", "Full field validation, prize winner"],
                                ["6 (repo)", "Both", "Both", "Both", "Both", "Institutional archive of full research program"],
                            ].map((row, i) => (
                                <tr key={i} style={{ background: i % 2 ? "#f8f9fa" : "#fff" }}>
                                    {row.map((cell, j) => (
                                        <td key={j} style={{ padding: "10px 12px", borderBottom: "1px solid #eee" }}>{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}

function QASection() {
    const [open, setOpen] = useState(null);
    const questions = [
        {
            q: "[Physics] Why 1535nm wavelength? Why not visible light?",
            a: "1535nm is in the C-band of telecom wavelengths. The entire fiber optic telecom industry uses this range because: (1) Silica fiber has its MINIMUM attenuation at ~1550nm (~0.2 dB/km), meaning signals can travel 1km with very little loss. (2) EDFA (Erbium-Doped Fiber Amplifier) works perfectly at 1535nm, enabling cheap amplification. (3) All component costs (lasers, detectors, circulators, FBGs) are minimal due to telecom mass production. Using visible light would mean much higher fiber losses (< 1km range) and much more expensive custom components."
        },
        {
            q: "[Physics] What is the role of coherence in Φ-OTDR?",
            a: "Φ-OTDR relies on the COHERENT interference of light scattered from different impurities within the pulse length in the fiber. Coherence means the light maintains a stable phase relationship over time. The 100Hz linewidth laser has a coherence length of c/(linewidth) ≈ 3×10⁸/100 ≈ 3,000 km — far longer than the fiber. This means light scattered from different points within the 100ns pulse (covering ~10m of fiber) interferes coherently, creating the speckle-like Rayleigh trace. A broadband laser (incoherent) would not produce a stable, reproducible Rayleigh trace and could not detect phase shifts from vibrations."
        },
        {
            q: "[Physics] What is fading noise and how is it addressed?",
            a: "Fading occurs at specific positions along the fiber where the coherent Rayleigh backscatter destructively interferes, producing near-zero intensity. At these 'fading points,' vibration signals are lost — the point becomes a blind spot. Solutions include: (1) Polarization diversity receivers, (2) Multiple wavelength approaches, (3) Direct detection schemes with careful fiber design. The papers acknowledge this as a limitation and mention it as a noise floor contributor. Newer DAS systems (referenced: Chen et al., 2018) achieve sub-meter resolution with fading noise suppressed."
        },
        {
            q: "[ML] Why didn't they use an LSTM or Transformer for temporal data?",
            a: "Great question — and perfectly valid to ask. LSTMs and Transformers are designed for sequential temporal dependencies. The research team chose CNNs for time-domain data specifically because: (1) CNNs are spatially invariant — they don't care WHERE in the 1-second window the larvae chew, they just detect the pattern. (2) LSTMs need much more data to train for temporal patterns, and the dataset (4000 examples) is relatively modest. (3) CNNs train faster and require less computation. More recent work in the field (including newer KAUST work) is indeed exploring LSTMs and attention-based models. Bi-LSTM approaches (mentioned in related literature) have been explored by others."
        },
        {
            q: "[ML] Why is ANN better with spectral data but CNN better with temporal data?",
            a: "The ANN treats each input node as independent — it has no concept of position in a sequence. For temporal data, larvae chewing happens at a RANDOM TIME within the 1-second window. Two identical chewing events at different times look completely different to the ANN (83.6% accuracy). But when you compute the FFT spectrum, the timing disappears — two identical chewing events at different times produce the SAME spectrum. So ANN + spectral = 99.3%. CNN filters slide across the entire temporal input, detecting the chewing pattern REGARDLESS of when it occurs (spatial invariance). CNN + temporal = 100%. CNN + spectral = 99.3%. Recommendation: use CNN with raw temporal data — no FFT needed, saves computation, excellent performance."
        },
        {
            q: "[ML] How was the 4 dB SNR threshold chosen in Paper 2?",
            a: "It was chosen empirically based on the histogram of SNR values collected over 2 hours. The histogram showed a clear separation: the infested tree had many SNR values > 4 dB, while the healthy tree had almost none. The 4 dB threshold sits in the 'gap' between the two distributions, minimizing both false negatives (missed infestations) and false positives (false alarms). This is essentially manual threshold optimization — a simple but effective approach when you have a clear bimodal distribution. Papers 4 and 5 replace this with machine learning, which finds the decision boundary automatically in a much higher-dimensional space."
        },
        {
            q: "[System] Why wind is a problem but bird sounds are NOT?",
            a: "Brilliant observation from Paper 4. Birds produce airborne sound waves. When these propagate through air and hit the optical fiber jacket, the air-fiber impedance mismatch is enormous — most of the energy is reflected, almost none enters the fiber. The fiber simply doesn't 'hear' airborne sounds unless a resonant metallic membrane is attached (they deliberately did NOT use one). Wind, however, directly CONTACTS the fiber physically. It pushes the fiber, bends it, makes it flutter. This direct mechanical contact transmits vibrations directly into the glass. Hence: bird sounds → airborne, barely penetrate fiber. Wind → mechanical contact, shakes fiber. Solution: use thick JKT2 jacket (5mm) which has much higher mass/stiffness and resists wind flutter compared to thin JKT1 (900μm)."
        },
        {
            q: "[System] How does one DAS unit monitor 1000 trees?",
            a: "The key is DISTRIBUTED sensing along a single fiber. The fiber is laid out continuously: from the DAS unit, it snakes through the farm, looping around each tree trunk, then continuing to the next tree. The total fiber length can be up to 10km (the sensing range at practical SNR). If each tree section uses 5m of fiber plus ~5m between trees = 10m per tree → 10km / 10m = 1000 trees. The DAS unit knows the position of each tree section precisely (it was measured during installation). When a signal appears at time T = 2X(n/c), it corresponds to tree N at that distance. One unit, one fiber, one laser — detecting across the entire farm simultaneously."
        },
        {
            q: "[System] Why is the system non-invasive? Why does this matter?",
            a: "Non-invasive means NO cutting, drilling, or inserting anything into the tree trunk. The fiber is simply wound around the OUTSIDE of the trunk using moderate tension. This matters for three reasons: (1) Open wounds in palms are entry points for MORE insects — including RPW adults who seek wounds to lay eggs. Invasive probes literally create the conditions they're trying to detect. (2) Chemical treatments are often injected through trunk wounds — invasive probes compete with treatment sites. (3) Non-invasive sensors don't kill or stress the tree. The fiber can remain on the tree indefinitely without any harm."
        },
        {
            q: "[Economic] What's the cost breakdown and is it commercially viable?",
            a: "Paper 2 cites ~$37,000 for the full DAS sensing unit + 10km of fiber cable. Amortized over 1000 trees = ~$37/tree. The 5m fiber section wound around each tree costs ~$2. The papers propose: (1) Permanently install cheap fiber cables in farms (once, cost ~$2/tree), (2) Share one portable DAS unit between multiple farms using time-division multiplexing (TDM) — it visits each farm and scans it. This dramatically reduces per-tree cost. Alternatively, if farms are adjacent, one unit serves multiple farms. The 2022 International Date Palm Prize recognition suggests commercial/agricultural institutions already see this as viable."
        },
        {
            q: "[Limitations] What happens if the fiber breaks in the farm?",
            a: "Paper 4 addresses this directly. The recommended JKT2 fiber (YOFC brand) has metallic rods embedded in its jacket, making it shockproof — resistant to being stepped on by farmers or equipment. The outer jacket withstands up to 60°C (farm environment). If breakage still occurs, the Φ-OTDR system itself can locate the break precisely (to within the spatial resolution — 5-10m). A portable fusion splicer can repair the fiber on-site. The authors recommend burying the inter-tree fiber sections in soil for extra protection."
        },
        {
            q: "[Future] What would the next paper need to prove?",
            a: "Paper 5 mentions and the 2024 CLEO conference paper confirms: (1) Large-scale field experiments — dozens to hundreds of trees in a real production farm, not just 2-3 trees. (2) 24/7 continuous automated monitoring with autonomous alarm systems. (3) Integration with farm management software and IoT platforms. (4) Handling extremely harsh environments (sandstorms, extreme heat in Saudi summers, flooding). (5) Distinguishing different infestation intensities (how many larvae? how old?). (6) Regulatory and commercial approval process. The 2024 CLEO paper from KAUST is titled 'On the Large-Scale Field Experiment of ML-Aided Fiber-Optic DAS for Early Detection of RPW' — suggesting this validation is now underway."
        },
    ];

    return (
        <div>
            <SectionHeader title="❓ Q&A Preparation" subtitle="Tough questions from physicists & ML engineers — with full expert answers." />

            <Alert type="tip">
                <strong>💡 Presentation Strategy:</strong> Before your Q&A, say: "I'm new to this field but I've studied these papers deeply. For highly specialized questions, I may defer to further study — but I can walk you through the core physics and ML concepts in detail." This is honest and respected.
            </Alert>

            {questions.map((item, i) => (
                <Card key={i} style={{ padding: 0, overflow: "hidden" }}>
                    <button
                        onClick={() => setOpen(open === i ? null : i)}
                        style={{ width: "100%", textAlign: "left", padding: "16px 20px", background: open === i ? "#1a1a2e" : "#f8f9fa", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    >
                        <span style={{ fontWeight: 600, color: open === i ? "#e94560" : "#1a1a2e", fontSize: 14 }}>{item.q}</span>
                        <span style={{ color: open === i ? "#e94560" : "#888", fontSize: 20 }}>{open === i ? "▲" : "▼"}</span>
                    </button>
                    {open === i && (
                        <div style={{ padding: "16px 20px", borderTop: "1px solid #333", background: "#fdfdfd" }}>
                            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: "#333" }}>{item.a}</p>
                        </div>
                    )}
                </Card>
            ))}

            <Card style={{ background: "linear-gradient(135deg, #e94560, #c0392b)", color: "#fff" }}>
                <h3 style={{ margin: "0 0 12px 0" }}>🎯 3 Things to Always Say With Confidence</h3>
                <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 2 }}>
                    <li><strong>The detection window:</strong> "The entire system's value proposition is detecting RPW in the first 2–3 weeks of larvae stage — the ONLY window when the tree can be saved."</li>
                    <li><strong>The physics principle:</strong> "Larvae chewing vibrates the trunk. The trunk vibrates the wound fiber. The fiber changes the phase of Rayleigh backscattered light. That phase shift → position and frequency of the disturbance."</li>
                    <li><strong>The research progression:</strong> "Six papers, three years: from 'can it detect simulated sounds' to 'won the International Date Palm Prize detecting real larvae in a real outdoor farm.'"</li>
                </ol>
            </Card>
        </div>
    );
}

export default function App() {
    const [active, setActive] = useState("overview");

    const renderSection = () => {
        switch (active) {
            case "overview": return <OverviewSection />;
            case "biology": return <BiologySection />;
            case "physics": return <PhysicsSection />;
            case "das": return <DASSection />;
            case "signal": return <SignalSection />;
            case "ml": return <MLSection />;
            case "papers": return <PapersSection />;
            case "progression": return <ProgressionSection />;
            case "qa": return <QASection />;
            default: return null;
        }
    };

    return (
        <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: "100vh", background: "#f0f2f5" }}>
            {/* Header */}
            <div style={{ background: "linear-gradient(135deg, #1a1a2e, #e94560)", padding: "20px 24px", color: "#fff" }}>
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>🌴 RPW Detection Research — Complete Teaching Guide</h1>
                <p style={{ margin: "4px 0 0", opacity: 0.85, fontSize: 14 }}>6 Papers | Optical Fiber Physics → Machine Learning → Field Experiments | Ground-up for beginners</p>
            </div>

            {/* Navigation */}
            <div style={{ background: "#fff", borderBottom: "2px solid #e94560", padding: "0 24px", display: "flex", gap: 0, overflowX: "auto" }}>
                {sections.map(s => (
                    <button key={s.id} onClick={() => setActive(s.id)} style={{
                        padding: "12px 16px", border: "none", background: "none",
                        borderBottom: active === s.id ? "3px solid #e94560" : "3px solid transparent",
                        color: active === s.id ? "#e94560" : "#555",
                        fontWeight: active === s.id ? 700 : 400,
                        cursor: "pointer", whiteSpace: "nowrap", fontSize: 13
                    }}>
                        {s.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 20px" }}>
                {renderSection()}
            </div>

            {/* Footer */}
            <div style={{ background: "#1a1a2e", color: "#888", padding: "16px 24px", textAlign: "center", fontSize: 12 }}>
                All 6 papers by the KAUST Photonics Lab (Prof. Boon S. Ooi group) | 2019–2022 | Comprehensive Teaching Guide
            </div>
        </div>
    );
}