import React, { useState, useEffect, useRef } from 'react';

// --- Assets & Constants ---

const BOOT_SEQUENCE = [
  "[ OK ] Started ACPI Event Daemon.",
  "[ OK ] Starting TLP system startup/shutdown...",
  "[ OK ] Started TLP system startup/shutdown.",
  "[ OK ] Reached target System Initialization.",
  "[ OK ] Started CUPS Scheduler.",
  "[ OK ] Listening on D-Bus System Message Bus Socket.",
  "[ OK ] Reached target Sockets.",
  "[ OK ] Reached target Basic System.",
  "[ OK ] Started Network Manager.",
  "[ OK ] Reached target Network.",
  "Loading graphical interface...",
  "Welcome to Linux Portfolio OS v1.0.0"
];

// Content Data
const CONTENT = {
  es: {
    role: "Full Stack Developer | Entusiasta Linux | Impulsado por IA",
    uptimeLabel: "TIEMPO ACTIVO",
    navHint: "# Comandos disponibles (Haz clic para ejecutar):",
    welcomeCmd: 'echo "Iniciando sesión..."',
    welcomeMsg: "Bienvenido a mi terminal. Utiliza el menú superior para navegar.",
    notFound: "zsh: comando no encontrado:",
    commands: {
      'cat about.md': (
        <div className="p-4 border-l-2 border-cyan-500 bg-gray-900/50 my-2 animate-fade-in">
          <h3 className="text-xl font-bold text-white mb-2"># SOY DESARROLLADOR</h3>
          <p className="mb-2">Desarrollador Full Stack apasionado por la eficiencia y el código limpio. Mi filosofía combina la solidez de la ingeniería tradicional con la potencia de la Inteligencia Artificial.</p>
          <p className="text-cyan-300 italic">"Construyo la arquitectura manualmente; uso IA para romper los límites de lo posible."</p>
          <p className="mt-2">No uso IA para escribir mi código por mí, sino para potenciar las funcionalidades, optimizar algoritmos y crear experiencias de usuario que antes eran inalcanzables.</p>
        </div>
      ),
      './show-projects.sh': (
        <div className="grid grid-cols-1 gap-4 my-4 animate-fade-in">
          {/* Regalando */}
          <div className="border border-green-600 p-4 hover:bg-green-900/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-cyan-400">./Regalando</h4>
              <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">PRODUCCIÓN</span>
            </div>
            <p className="text-sm text-gray-300 mb-2">Plataforma web para gestión de intercambios de regalos.</p>
            <div className="mb-3 p-2 bg-gray-900/80 border-l border-purple-500 text-xs text-gray-400">
              <strong className="text-purple-400">⚡ AI ENHANCED:</strong> El core está construido en React/Node, pero integra un módulo de IA para sugerir regalos personalizados basados en el análisis semántico de los intereses del usuario.
            </div>
            <div className="text-xs font-mono text-gray-500">
              <span className="mr-2">[STACK]</span> Node.js • React • MongoDB • Docker
            </div>
          </div>
          {/* NetSentinel */}
          <div className="border border-gray-600 p-4 hover:bg-gray-800/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-purple-400">./NetSentinel</h4>
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">OPEN SOURCE</span>
            </div>
            <p className="text-sm text-gray-300 mb-2">Daemon ligero en Rust para monitoreo de servidores.</p>
            <div className="mb-3 p-2 bg-gray-900/80 border-l border-purple-500 text-xs text-gray-400">
              <strong className="text-purple-400">⚡ AI ENHANCED:</strong> Implementa detección de anomalías en tiempo real usando modelos predictivos ligeros, identificando patrones de ataque que las reglas estáticas (firewalls) no ven.
            </div>
            <div className="text-xs font-mono text-gray-500">
              <span className="mr-2">[STACK]</span> Rust • eBPF • Linux Kernel API
            </div>
          </div>
          {/* BashAutomator */}
          <div className="border border-gray-600 p-4 hover:bg-gray-800/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-yellow-400">./BashAutomator</h4>
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">CLI TOOL</span>
            </div>
            <p className="text-sm text-gray-300 mb-2">Orquestador de despliegues para VPS.</p>
            <div className="mb-3 p-2 bg-gray-900/80 border-l border-purple-500 text-xs text-gray-400">
              <strong className="text-purple-400">⚡ AI ENHANCED:</strong> Analiza logs de error durante el despliegue y utiliza IA para sugerir fixes automáticos o rollbacks inteligentes.
            </div>
            <div className="text-xs font-mono text-gray-500">
              <span className="mr-2">[STACK]</span> Bash • Python • SSH
            </div>
          </div>
        </div>
      ),
      'htop --skills': (
        <div className="font-mono text-sm my-4 animate-fade-in">
          {[
            { name: "React/Next.js", val: "95%", bars: "||||||||||||||||||||" },
            { name: "TypeScript", val: "90%", bars: "||||||||||||||||||  " },
            { name: "Tailwind CSS", val: "85%", bars: "||||||||||||||||    " },
            { name: "AI Integration", val: "80%", bars: "|||||||||||||||     " },
            { name: "Linux/DevOps", val: "70%", bars: "||||||||||||||      " }
          ].map((skill, idx) => (
            <div key={idx} className="flex items-center mb-1">
              <span className="w-28 text-cyan-400">{skill.name}</span>
              <span className="text-white">[{skill.bars}] {skill.val}</span>
            </div>
          ))}
          <br />
          <div className="text-gray-400">
            <p>Processes: 142 running, 1 sleeping</p>
            <p>Load average: 0.89, 0.45, 0.22</p>
          </div>
        </div>
      ),
      'curl contact-info': (
        <div className="my-4 text-green-300 animate-fade-in">
          <p className="mb-2">HTTP/1.1 200 OK</p>
          <p className="mb-2">Content-Type: application/json</p>
          <br />
          <pre className="text-white bg-gray-900 p-4 rounded border border-gray-700 font-mono">
            {`{
  "name": "Daniel Ojeda",
  "role": "AI-Enhanced Full Stack Dev",
  "email": "dev@linux-portfolio.com",
  "github": "github.com/tu-usuario",
  "status": "Open to work"
}`}
          </pre>
        </div>
      )
    }
  },
  en: {
    role: "Full Stack Developer | Linux Enthusiast | AI-Driven",
    uptimeLabel: "UPTIME",
    navHint: "# Available commands (Click to execute):",
    welcomeCmd: 'echo "Session started..."',
    welcomeMsg: "Welcome to my terminal. Use the menu above to navigate.",
    notFound: "zsh: command not found:",
    commands: {
      'cat about.md': (
        <div className="p-4 border-l-2 border-cyan-500 bg-gray-900/50 my-2 animate-fade-in">
          <h3 className="text-xl font-bold text-white mb-2"># I AM A DEVELOPER</h3>
          <p className="mb-2">Full Stack Developer passionate about efficiency and clean code. My philosophy blends traditional engineering solidity with the power of Artificial Intelligence.</p>
          <p className="text-cyan-300 italic">"I build the architecture by hand; I use AI to break the boundaries of what's possible."</p>
          <p className="mt-2">I don't use AI to write my code for me, but to enhance features, optimize algorithms, and create user experiences that were previously out of reach.</p>
        </div>
      ),
      './show-projects.sh': (
        <div className="grid grid-cols-1 gap-4 my-4 animate-fade-in">
          <div className="border border-green-600 p-4 hover:bg-green-900/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-cyan-400">./Regalando</h4>
              <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded">PRODUCTION</span>
            </div>
            <p className="text-sm text-gray-300 mb-2">Smart web platform for gift exchanges and management.</p>
            <div className="mb-3 p-2 bg-gray-900/80 border-l border-purple-500 text-xs text-gray-400">
              <strong className="text-purple-400">⚡ AI ENHANCED:</strong> Core built on React/Node, but integrates an AI module to suggest personalized gifts based on semantic analysis of user interests.
            </div>
            <div className="text-xs font-mono text-gray-500">
              <span className="mr-2">[STACK]</span> Node.js • React • MongoDB • Docker
            </div>
          </div>
          <div className="border border-gray-600 p-4 hover:bg-gray-800/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-purple-400">./NetSentinel</h4>
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">OPEN SOURCE</span>
            </div>
            <p className="text-sm text-gray-300 mb-2">Lightweight Rust daemon for server monitoring.</p>
            <div className="mb-3 p-2 bg-gray-900/80 border-l border-purple-500 text-xs text-gray-400">
              <strong className="text-purple-400">⚡ AI ENHANCED:</strong> Implements real-time anomaly detection using lightweight predictive models, identifying attack patterns that static firewall rules miss.
            </div>
            <div className="text-xs font-mono text-gray-500">
              <span className="mr-2">[STACK]</span> Rust • eBPF • Linux Kernel API
            </div>
          </div>
          <div className="border border-gray-600 p-4 hover:bg-gray-800/20 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-yellow-400">./BashAutomator</h4>
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded">CLI TOOL</span>
            </div>
            <p className="text-sm text-gray-300 mb-2">Deployment orchestrator for VPS.</p>
            <div className="mb-3 p-2 bg-gray-900/80 border-l border-purple-500 text-xs text-gray-400">
              <strong className="text-purple-400">⚡ AI ENHANCED:</strong> Analyzes error logs during deployment and uses AI to suggest automatic fixes or intelligent rollbacks.
            </div>
            <div className="text-xs font-mono text-gray-500">
              <span className="mr-2">[STACK]</span> Bash • Python • SSH
            </div>
          </div>
        </div>
      ),
      'htop --skills': (
        <div className="font-mono text-sm my-4 animate-fade-in">
          {[
            { name: "React/Next.js", val: "95%", bars: "||||||||||||||||||||" },
            { name: "TypeScript", val: "90%", bars: "||||||||||||||||||  " },
            { name: "Tailwind CSS", val: "85%", bars: "||||||||||||||||    " },
            { name: "AI Integration", val: "80%", bars: "|||||||||||||||     " },
            { name: "Linux/DevOps", val: "70%", bars: "||||||||||||||      " }
          ].map((skill, idx) => (
            <div key={idx} className="flex items-center mb-1">
              <span className="w-28 text-cyan-400">{skill.name}</span>
              <span className="text-white">[{skill.bars}] {skill.val}</span>
            </div>
          ))}
          <br />
          <div className="text-gray-400">
            <p>Processes: 142 running, 1 sleeping</p>
            <p>Load average: 0.89, 0.45, 0.22</p>
          </div>
        </div>
      ),
      'curl contact-info': (
        <div className="my-4 text-green-300 animate-fade-in">
          <p className="mb-2">HTTP/1.1 200 OK</p>
          <p className="mb-2">Content-Type: application/json</p>
          <br />
          <pre className="text-white bg-gray-900 p-4 rounded border border-gray-700 font-mono">
            {`{
  "name": "Daniel Ojeda",
  "role": "AI-Enhanced Full Stack Dev",
  "email": "dev@linux-portfolio.com",
  "github": "github.com/your-username",
  "status": "Open to work"
}`}
          </pre>
        </div>
      )
    }
  }
};

const App = () => {
  // --- State ---
  const [lang, setLang] = useState('es');
  const [booting, setBooting] = useState(true);
  const [bootLines, setBootLines] = useState([]);
  const [history, setHistory] = useState([]);
  const [currentTyped, setCurrentTyped] = useState("");
  const [uptime, setUptime] = useState("0 days, 00:00:00");
  const isTyping = useRef(false);
  const scrollRef = useRef(null);

  // --- Effects ---

  // Uptime Clock
  useEffect(() => {
    const startTime = new Date();
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now - startTime;
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);
      setUptime(`0 days, ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Boot Sequence
  useEffect(() => {
    const runBoot = async () => {
      for (const line of BOOT_SEQUENCE) {
        setBootLines(prev => [...prev, line]);
        await new Promise(r => setTimeout(r, Math.random() * 200 + 50));
      }
      await new Promise(r => setTimeout(r, 500));
      setBooting(false);
      // Initialize welcome message in history
      const t = CONTENT[lang];
      setHistory([{
        cmd: t.welcomeCmd.replace(/echo "|"/g, ''), // Strip echo " " for visual cleanliness if desired, or keep raw
        output: <div className="text-gray-300">{t.welcomeMsg}</div>,
        isWelcome: true
      }]);
    };
    runBoot();
  }, []);

  // Auto-scroll on content update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [bootLines, history, currentTyped, booting]);

  // --- Handlers ---

  const toggleLanguage = () => {
    const newLang = lang === 'es' ? 'en' : 'es';
    setLang(newLang);
    const cmdText = newLang === 'es' ? 'export LANG=es_ES.UTF-8' : 'export LANG=en_US.UTF-8';
    addToHistory(cmdText, null, true);
  };

  const addToHistory = (cmd, outputComponent, isSystemMsg = false) => {
    setHistory(prev => [
      ...prev,
      {
        cmd: cmd,
        output: outputComponent,
        isSystemMsg
      }
    ]);
  };

  const typeCommand = async (text) => {
    if (isTyping.current) return;
    isTyping.current = true;
    setCurrentTyped("");

    for (let i = 0; i < text.length; i++) {
      setCurrentTyped(prev => prev + text.charAt(i));
      await new Promise(r => setTimeout(r, 30));
    }

    await new Promise(r => setTimeout(r, 300)); // Pause before exec
    return true;
  };

  const handleCommand = async (cmdKey) => {
    if (isTyping.current) return;

    if (cmdKey === 'clear') {
      await typeCommand('clear');
      setHistory([]);
      setCurrentTyped("");
      isTyping.current = false;
      return;
    }

    await typeCommand(cmdKey);

    const t = CONTENT[lang];
    let output = null;

    if (t.commands[cmdKey]) {
      output = t.commands[cmdKey];
    } else {
      output = <div className="text-red-500">{t.notFound} {cmdKey}</div>;
    }

    addToHistory(cmdKey, output);
    setCurrentTyped("");
    isTyping.current = false;
  };

  // --- Render Helpers ---

  const t = CONTENT[lang];

  return (
    <>
      <style>{`
        :root {
            --terminal-bg: #0d1117;
            --terminal-text: #39ff14;
            --terminal-dim: #1b4f15;
            --accent-cyan: #00ffff;
            --accent-yellow: #f1fa8c;
            --accent-purple: #bd93f9;
            --cursor-color: #39ff14;
        }
        @keyframes flicker {
            0% { opacity: 0.02; }
            5% { opacity: 0.05; }
            10% { opacity: 0.02; }
            100% { opacity: 0.02; }
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.3s ease-out forwards;
        }
        .scanlines {
            background: linear-gradient(
                to bottom,
                rgba(255,255,255,0),
                rgba(255,255,255,0) 50%,
                rgba(0,0,0,0.2) 50%,
                rgba(0,0,0,0.2)
            );
            background-size: 100% 4px;
        }
        .flicker-anim {
            animation: flicker 0.15s infinite;
        }
        .cursor-blink {
            animation: blink 1s step-end infinite;
        }
        .glow-strong {
            text-shadow: 0 0 10px var(--terminal-text);
        }
        /* Custom Scrollbar */
        .custom-scroll::-webkit-scrollbar { width: 8px; }
        .custom-scroll::-webkit-scrollbar-track { background: var(--terminal-bg); }
        .custom-scroll::-webkit-scrollbar-thumb { 
            background-color: var(--terminal-dim); 
            border: 1px solid var(--terminal-text); 
        }
      `}</style>

      <div className="bg-black text-[#39ff14] font-mono h-screen w-screen flex justify-center items-center overflow-hidden">
        <div className="relative w-full h-full bg-[#0d1117] overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]">

          {/* Effects Layers */}
          <div className="absolute top-0 left-0 w-full h-full scanlines pointer-events-none z-50"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[rgba(18,16,16,0.1)] flicker-anim pointer-events-none z-50"></div>

          <div
            ref={scrollRef}
            className="h-full w-full p-5 overflow-y-auto custom-scroll relative z-10"
          >
            {/* Lang Switcher */}
            <div
              onClick={toggleLanguage}
              className="absolute top-5 right-5 z-50 text-xs text-[#00ffff] border border-[#00ffff] px-2 py-0.5 cursor-pointer hover:bg-[#00ffff] hover:text-black select-none"
            >
              [ LANG: {lang.toUpperCase()} / {lang === 'es' ? 'EN' : 'ES'} ]
            </div>

            {booting ? (
              <div className="mb-4">
                {bootLines.map((line, i) => (
                  <div key={i} className="text-[#888] text-sm leading-relaxed">
                    {line.includes('[ OK ]') ? (
                      <span><span className="text-green-500 font-bold">[ OK ]</span>{line.substring(6)}</span>
                    ) : (
                      line
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="animate-fade-in">
                {/* Header */}
                <div className="flex flex-col md:flex-row gap-6 mb-8 mt-4 border-b border-green-900 pb-4">
                  <div className="hidden md:block select-none text-xs leading-tight text-green-700 whitespace-pre font-mono">
                    {`   __ _ _ __  _   ___  __
  / _\` | '_ \\| | | \\ \\/ /
 | (_| | |_) | |_| |>  < 
  \\__,_| .__/ \\__,_/_/\\_\\
       |_|               `}
                  </div>
                  <div>
                    <h1 className="text-2xl md:text-4xl font-bold glow-strong text-white mb-2">
                      HAKAN <span className="text-sm font-normal text-green-500">[SUDOER]</span>
                    </h1>
                    <p className="text-sm md:text-base opacity-90">{t.role}</p>
                    <div className="mt-2 text-xs text-gray-400 font-mono">
                      <p>{t.uptimeLabel}: <span className="text-white">{uptime}</span></p>
                      <p>SHELL: /bin/zsh</p>
                      <p>KERNEL: Linux 6.8.0-generic</p>
                    </div>
                  </div>
                </div>

                {/* Nav Hints */}
                <div className="mb-6 border border-green-800 p-2 bg-green-900/10">
                  <p className="mb-2 text-[#00ffff]">{t.navHint}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                    {['cat about.md', './show-projects.sh', 'htop --skills', 'curl contact-info', 'clear'].map((cmd, i) => (
                      <button
                        key={cmd}
                        onClick={() => handleCommand(cmd)}
                        className="text-left px-2 py-1 border border-transparent hover:bg-[rgba(57,255,20,0.1)] hover:border-[#39ff14] hover:shadow-[0_0_8px_#39ff14] transition-all duration-200 text-[#39ff14]"
                      >
                        [{i + 1}] {cmd}
                      </button>
                    ))}
                  </div>
                </div>

                {/* History */}
                <div className="mb-4">
                  {history.map((entry, index) => (
                    <div key={index} className="mb-6">
                      <div className="mb-2">
                        <span className="text-[#00ffff] font-bold mr-2">➜</span>
                        <span className="text-[#bd93f9] mr-2">~</span>
                        <span className="text-[#f1fa8c]">{entry.cmd}</span>
                      </div>
                      {entry.output}
                    </div>
                  ))}
                </div>

                {/* Active Prompt */}
                <div className="mt-2 flex items-center mb-10">
                  <span className="text-[#00ffff] font-bold mr-2">➜</span>
                  <span className="text-[#bd93f9] mr-2">~</span>
                  <span className="text-[#f1fa8c]">{currentTyped}</span>
                  <span className="inline-block w-2.5 h-5 bg-[#39ff14] align-bottom cursor-blink ml-1"></span>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;