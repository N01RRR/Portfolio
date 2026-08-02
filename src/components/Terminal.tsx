import React, { useState, useRef, useEffect } from "react";
// @ts-expect-error CSS module typing is not configured in this project
import styles from "./Hero.module.css"; // Uses your existing Hero CSS module styles

interface LineItem {
  type: "cmd" | "comment" | "ok" | "err" | "out" | "ascii" | "matrixText";
  text: string;
}

export default function Terminal() {
  // Pre-load terminal with your initial portfolio display lines
  const [history, setHistory] = useState<LineItem[]>([
    {
      type: "comment",
      text: '// Interactive Terminal initialized. Type "--help" for commands.',
    },
    { type: "cmd", text: "$ whoami" },
    { type: "out", text: "mekala_maruthi_yadav" },
    { type: "cmd", text: "$ cat role.txt" },
    {
      type: "out",
      text: "B.Tech CSE @ VIT-AP (2024-2028)\nSelf-Taught: Networking · Linux · DevOps",
    },
    { type: "cmd", text: "$ systemctl status project-k" },
    { type: "ok", text: "● project-k.service - ACTIVE (running)" },
    { type: "out", text: "Uptime: streaming platform in final dev" },
  ]);

  const [inputVal, setInputVal] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isMatrixActive, setIsMatrixActive] = useState<boolean>(false);

  const termBodyRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Smooth scroll contained inside .termBody
  useEffect(() => {
    if (termBodyRef.current) {
      termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
    }
  }, [history]);

  // Matrix Animation Loop
  useEffect(() => {
    if (!isMatrixActive) return;

    const chars =
      "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%^&*";
    const interval = setInterval(() => {
      let matrixLine = "";
      for (let i = 0; i < 45; i++) {
        matrixLine +=
          chars.charAt(Math.floor(Math.random() * chars.length)) + " ";
      }
      setHistory((prev) => [
        ...prev.slice(-30),
        { type: "matrixText", text: matrixLine },
      ]);
    }, 80);

    return () => clearInterval(interval);
  }, [isMatrixActive]);

  // Website sections data for `ls -la` and `cat -section_name`
  const SECTIONS: Record<string, string> = {
    name: `<section id="hero">\n  <h1>MEKALA MARUTHI YADAV</h1>\n  <p>Software Engineer // Systems Builder</p>\n</section>`,
    about: `<section id="about">\n  <h2>About Me</h2>\n  <p>Computer Science student focused on systems engineering, database architecture, and network security.</p>\n</section>`,
    skills: `<section id="skills">\n  <h2>Technical Stack</h2>\n  <ul>\n    <li>Languages: Python, Java, C/C++, TypeScript</li>\n    <li>Tools: Arch Linux (Hyprland), Kali Linux, Proxmox</li>\n  </ul>\n</section>`,
    projects: `<section id="projects">\n  <h2>Projects</h2>\n  <article name="Project Osiris">3D Global Intelligence Dashboard & Offline Reconnaissance Hub</article>\n  <article name="Project K">Self-Hosted Streaming Platform</article>\n</section>`,
    contact: `<section id="contact">\n  <h2>Get In Touch</h2>\n  <a href="mailto:maruthiyadav5000@gmail.com">Email</a>\n  <a href="https://github.com/N01RRR">GitHub</a>\n</section>`,
  };

  const handleCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    // Stop matrix animation if user types a new command or hits enter
    if (isMatrixActive) {
      setIsMatrixActive(false);
    }

    const parts = trimmed.split(" ");
    const cmd = parts[0].toLowerCase();

    const newLines: LineItem[] = [{ type: "cmd", text: `$ ${trimmed}` }];

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "--help") {
      newLines.push(
        { type: "out", text: "Available commands:" },
        {
          type: "out",
          text: "  --help             - Display all available terminal commands",
        },
        {
          type: "out",
          text: "  ls -la             - List all website section files",
        },
        {
          type: "out",
          text: "  cat                - Render HTML content of a section",
        },
        {
          type: "out",
          text: "  time               - Show current system time",
        },
        {
          type: "out",
          text: "  date               - Show current system date",
        },
        { type: "out", text: "  ascii              - Display ASCII artwork" },
        {
          type: "out",
          text: "  matrix             - Toggle animated Matrix digital rain stream",
        },
        {
          type: "out",
          text: "  whoami             - Display identity details",
        },
        { type: "out", text: "  clear              - Clear terminal window" },
      );
    } else if (cmd === "ls" && parts[1] === "-la") {
      newLines.push(
        { type: "out", text: "drwxr-xr-x 2 noir noir 4096 Aug  3 03:32 ." },
        { type: "out", text: "-rw-r--r-- 1 noir noir  120 Aug  3 03:32 hero" },
        { type: "out", text: "-rw-r--r-- 1 noir noir  240 Aug  3 03:32 about" },
        {
          type: "out",
          text: "-rw-r--r-- 1 noir noir  310 Aug  3 03:32 skills",
        },
        {
          type: "out",
          text: "-rw-r--r-- 1 noir noir  450 Aug  3 03:32 projects",
        },
        {
          type: "out",
          text: "-rw-r--r-- 1 noir noir  180 Aug  3 03:32 contact",
        },
      );
    } else if (cmd.startsWith("cat") && parts[0].includes("-")) {
      const sectionName =
        cmd.split("-")[1] || (parts[1] && parts[1].replace("-", ""));
      if (sectionName && SECTIONS[sectionName]) {
        newLines.push({ type: "out", text: SECTIONS[sectionName] });
      } else {
        newLines.push({
          type: "err",
          text: `cat: -${sectionName || ""}: No such section file. Use "ls -la" to view sections.`,
        });
      }
    } else if (cmd === "time") {
      const currentTime = new Date().toLocaleTimeString();
      newLines.push({ type: "ok", text: `Current Time: ${currentTime}` });
    } else if (cmd === "date") {
      const currentDate = new Date().toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      newLines.push({ type: "ok", text: `Current Date: ${currentDate}` });
    } else if (cmd === "ascii") {
      const asciiArt = `
%@@%%%%%%%%%##%%%%%%###############%##############%#%%###%%%%%%%%%%####%%%%%%%%@%%%%%%@%%%%%%%%%%%%%@@@@%%%%%%@%%#####%
%%@@@%%%%##%%%%%##%%%%############+=------:::..:--=-=+*########%%%%%%%%%%%%@%%%@%%%%%%%%%%%%%%%%%%@@@@%%%%%%%%%%%######
%%%%%%@%%%%%%%%%%%%%%%%#####+-----::::.:..........:-:------=*##%%###%%%%%%%%%@@@@%%%%%%%%%%%%%%%%@@@@@%%%%%%%%%%%%%%%%%
@%%%%%%%%%%%#%##%%%%#%#=-----------:::...      . ........:::----=#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@%%%%%%%%%%%%%%%%%%%
%%@%%%%%%%%%%%%%%%*=-------::--::::.:....            .........::-.-=*%%%%%%%%%%%@%@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@%
%%%%%%%%%%####%#+=-------::::::........               .........:..-===+#%%%%@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@%%%%@@%#%
#####%%%%%%%#*==-==-------:::.:::......                  ....::....:=-:=+#%%%%%%%%%%%%%@%%%%%%%%%%%%%%%%%%@@@@@%%%%%%@%
##########**===---=---------::........ .....               ....:...:.::--=*%%%%%%%%%%@%%%%%%@@%%%%%%%%%%@@@%%%%%%%%%%%%
%###%###*++*=-------------=-=:::.......:::.....           ...-.......::::=+**%%%%%%%%%%%@@@@%%@@@%%%%%%@@%%%%%%%%%%%%%%
%#%#%%##=++---=*+-=**+==--=++----::::....:..::::.:...---:.... ..:.::=--==--++*%%%%%%%%%%%%%%%%%%%%@@%%%%%%%%%%%%%%%%%%%
####*## ===*####%##*******+**++=---::::::::::.:.........:::-....+++=:.:-==+++*+#%%%%%%%%%%%%%%%%%@@@%%%@%@%%%%%%##%%%#%
%#--#%-#############***######*+++=++++==-:::::::..:..::..:..-:.:-:==+++-:-===++-=+%%%%%@@@@%%%%%%%%%%%%%%@@%%%%%%%%%%%%
++*##%=###########%%###%%#######**=-:-:-===-=:.-:...::::....--..::==++++: ..-+*+::++%%%%%%%%%%%%%%%%%%%%%%%%%%%%#%%%%%%
#%%%#%*#####################**##%##*==-+++===::.:.::.:..........-:-*=+*+-  -=.:+++-::=*%%%%%%%%%%%%%%%%%#%%%%%%%%%%%%%%
#*%#+%%##################*##*####%%##*:.=+++++++=--:::::..   .:-+-.=-:----::-....==+===-+*%%%###%%#####%#%%%%%#%%######
%%#%%%%%***###############*#**########*--=+=--==:::::::...  . .....--++=++:-+****#+**+==++++-*####%%####%%%%%%%%%%####*
#%#%#%%##**#%###***###****###*********##=-:=--==+:---::::....::...-:=+*++##+*#%@%%%%%%%#%@%###*#######%%%%%%%%%%%######
%##%%%%%%%%%%#*##*##################**##*+=-.:=--=-:::--+==+-**++##*=##%%##**#%@@@@@@@@@@@@@@#########%%%%%%%%%%%%#####
##%%%%%#******#%%###**%#*#***###**#***##*==-. :==+:..:.:++**##*+++#*#%****#%#%@@@@@@@@@@@@@@@%#%######%%%%%%%%%%%%#####
#%%%%+#%%%%%%%%%%%%%%##%#*#**#######*####+++-:....::--=*****++**#+#%=+- =*-:#*@%@@@@@@@@@@@@@@#%%%%%%%%%%%%%@%%%%%%%%%@
#%%#%%%#%###############***%#**###*#**##*=--.:.   :+***#%%@@@%###*%#%*====-:=-+%###%@@@@@@@@@@#%%%%%#%%%%%%%%%%%%%%%%%%
##%#######################%%##%###*#%##**+=-:. :+***#%%@@@@@@@%%##**##%#%###=.+.++*%@@@@@@@@@@#*%##%#%%%%%%%%%#%%%%%%%%
#########################%##%%%##%###%#-==:+-:*#*%%@@@@@@@@@@@@%##%#*#**#####*%%%%#%@@@@@@@@@@@##%###########%%%%%%%%%%
##############*#########%%#####%%%#%%%#%%%##*#%@%@@@@@@@@@@@@@@%#%###%####-+*%%%@@@**%@@@@%%%%#%+*#####*+*%%%%%%%%%%%%%
############**#****#*###%#######%%%%%%%#####%@@@@@@@@@@@@@@@@@@%#%#****+***+#%%@@@@@**+##==-:=++-=+%####*=*%%%%%%%%%%%%
###########****#***#*#*##########%%%%%#####%@@@@@@@@@@@@@@@@@%%%%%%+#**#*#*+%%%@@@@@@**-+##########*%%##%%%%%%%%%%%%%%%
#######*****************#%#####%%#%%%###**#@@@@@@@@@@@@@@@@@@@@%#%--:+#####*%#*@@@@@%%=+#%%#%%#%###**%%%@%#%%%%%%%%%%%%
#####*******************#%#####%%%###****+%@@@@@@@@@@@@@@@@@@%%###::+=####*:##%@@@@@%%%+*%***#***#+*#+%%%%%%%%%%%%#%%#%
##***********#*********%%%########%%#%#*#*%@@@@@@@@@@@@@@@@%#%%##:.==##%%#*+%%%*%%%@%%%%*#####***+*==*-+%%%%###%%%%%%%#
###*****%%###%%%%%#***#%%%%######%%%%%****=%@@@@@@@@@@@@@%#####+ --:+##**##+%%%###:%#=*%%#*##***####***#%%%#####%######
***##%%*####**##%%%%##%%%%%#####%%%%#%##***-%%@@%%%%%%%%%%#+--+*%%%%+#***#*+%%#%%#####*%%+-*****###**##%%%%###%#%######
####*#####****##***###%%%%%##%###%%%#*#*##*=:-#%%%#+=..--+*####==*##+##*+#*+%%%%%%%%#*+*+=:-*#%####+**%%%%%%#%%########
%########*****#*****%%#%%%%%#*#%#*#######****=:..:.==***###**#%%%#%#+##*###***%%**#****-*+==+*##%%%%%%@%%%%%%%%%%######
#%#######****##%%#*#%%#*#%%%%%%###%####%#***+--==-:*#**###******########***#*+-.::-*#+*--=-:+*##%%%%%%@%%%%%%%%%%%####%
%###*#*##++**####%#%%%##**#%%%%######*###*###*****=*=+##***######******##**###+:=-:-+-:::=-.--+-#%%#%%%%%%%%%%%%%%%%%%%
###**+#%%%%%#*####%%%%%#######*##++***##**#*%%#***#****#***#######**#**+*#*****---..--:.:-.:.+-=+##**%@%%%%%%%%%%%%%%%%
###*%%#*#%%##%%%#%#%%#%%#*#%####***+***+*#%%%##%*#****%#########**%#%%#**==#*==*==:  -=##+==*==***=+#%%%%%%%%%%%%%%%%%%
#%#%%%#*#%#%%%%%%%%%%%#****+*#*++#******###*#####%#++*######*#####*###%###**#*:.=+-**=+#+..+*+ =#.+*%%%@%%%%%%%%%%%%%%%
#%%@%#%%%%%%%%%%%%%%#+****+****++*###***+#***#*###*#**###**#%%%#%%##%#####*+*#-:=+**+.=##+::=##=-====%@%%%%%%%%%%%%%%%%
#%%@%%@%#**#%%%#*##%%####***#***###***++***#####**#*+*#%%%%%%####*#######***=+##*-=%#-::*++=-+*+==+=+#%%%%%%%%%%%%%%%%%
%%@@@@%##***##%##**###**##***##***###+*#%%%%#+++++#%%%%@@%#%%%#####**#**#########=::**+--**+*#%%%#+##%%@%%%%%%%%%%%%%%%
%%@@@@@%%#*#####%##%*%%%#*#**##**#######%@@@@%%%%%%%%%%@@@@%%#%####*####**######%##--+*+#%%#-===*==*++*%%%%%%%%%%%%%%%%
%%@@@@@@%%#*#*####*###*#%%#***###*%####%%%%%%#%#%%%%%%#%@@@@@%%%###**##***##########=+%#*==*#+=+%#++#+#*%%@@%%%%%%%%%%%
%%%@@@@@@%%#***#%#%###**#%%%%###%%%%%#%%%%#%%###*%#%%###@@@@@@%%%*##*#*##*##*##*+#%%%#*#*+==%##+#+*+=*+==#%%%%%%%%%%%%%
%%@@@@@%%%%%####%#%##*%%%%%#%%%%%%%%%#######%%#*##%###+%#@@@@@@%%%#%*##%#####*#%%#%#**=-%##++:--...: ::.=-%%%%#:=%+-:=#
#%@%%%#%%%%%%*%%%%%%%%%#%%@@%%%%%%%%@*******####**###***%%%@@@@@%%%##%#%#**#%#%########+=-+#+.:.. :-=-=-++*-::   +: .--
+#%%%%%#%%%%%%%%%%%%%%%%#%@%%%%%#%%%%@%#*****####***##***%##%@@@@@@#*####%#%%%##%%#**-+*=:--:**--===-=+=::--=++*#: :-:-
##%%%%%%%%%%%%%@%%%%%%%%%%#%%%#%##%%%%@@@%******##********%##%@@@@@##*%%%%####%##**#----:.::=*====--.-=******#=...=#***
%%%%%%%%%%%%%%%%%%%@@%#%#%%%%%%%*+*#%%@@@@@%#****##*******+####%@@@@@@%%*#%##%****#**+++----++=..-=+****###====+*#*****
@@@@%%%%%%@@@%###*%%%%@@%%#%%%@%%#**#%%%@@@@@%%#***#******#**##%%%%%%#*%%%#######*##+-:::-....++=##**+-#**==*****::. ..
@%%@@@@@%%%%@#%#%###%@@@%%@%#%%@@%#*+*#%%%@@@@%%%%**##*****#*+##%###%*++*#*****###=:.=:.--+*#####=+=-==:-:.   ..:+*####
%@@@@@@@@%%%%%*###**%%@@%%%%%#%##@%#***##%%%@@@%%%%#++*######*+++***##***#**#**#-:.+#===*#*###%++===:.----=-=+**#####**
%%%%%%@@@@@%%%#%%%%%%%@%%###%%%%%#@%%***#*#%%@@%%%%%##***#####+***#**#%#***#:    .=.-*=*#%%#*##+:#**:--+*##*####*##****
%%%%%%%@@@@%%%%%%%%%%%@%%%*#%%%%%%%@%%#*+#**%#%@%%%%%##****###%***++***%#**=..-=-..**+#***-+*+=: --+-*##**##****###***#
%%%%%%%%@@@%%%@@%%**#%%%#%#%%%%%%%%%%@%#*+*#####@%%%%%###***##*#####*++**#+=+***#***=-+*--    .--##*+=+###**#**##%%#***
%@%%%%%%%@@%%%@%%%*##%%%%@%%%%%%%%#%@%@%#**+#####%%%%%#####*%###*####*++*=*#####*=.=*##*=:=+=-:-*###%###*#%%%%%##*-:.--
%@@@%%%%%%@%%@@%#%%%%%%%@@%%@%%%%%%#%%@@%%#*+###%#%%%%%%###%%%##**##++*-=####***%*%%%#=+*###*#**%%%%#%%%%%%%+*%#-::::--
#%%%%%%%%%@@%%@%%%%%*%%@@@%%%%%%%%%%%#%@%%%#**##*%%#%%%%##%###*####*#-:+###***##*#%#==+###**####*#*%#*#%%%%#%##=::....-
*###%@%%%%%%%@@%%%%%%%%@@@@%%%@%%%%##%#%%%%%##*##*#%*%%#**#***####*+.=*#*******###*==*##**##*****%%%#####*##*:..+===-=*
*####%%%%%@%%%@@%%%%%#%%@@@%%%%@%#@%#*%#%%%#%##**#**#%###%*####**=.-+##*****+:##*-+********##%%%%@@#####+-..-++-+##-+#*
%%%%%%%%%%%%%%%@%#%#%*%%%@@@%%%%%%%%%##%#*%#%%###*#####%%%***##* .-*##****+..-+-++####****#%%%%%###**##*+=--=:+###%*%%#
@@%%%%%%%@@%%%%%%%#%%%*%%%@@%%%%%%%%%%*#%#***%%%##****#%#%%##*..:=##****+: :=--+********%@%@%#*#%%%#*+**######*###%%#%%
%%%%%%%%%%%%%%%%%%%#%%%###%%@@%%%%%%%%%*#%%*+#%%%###****#*%+:.:-+##****:=++:.=+******+%%%%%%%%%%%%+===###*#######%%%###
@%%%%#:#%%%%%#*#***#*#%%%%####%%%%%%#%%#*%%%#**#%%##****#+...-+*##***=-=*-.-+###***+##%%%%%%%%%#-:.-=#####****##%%%%##*
%@%%%%%%**=-.-=:... .==*%%%%%%%%%%%%%##%##%%%#**#%%#*--...-=+*###*#*-*+.:-*********##%%%%%%%##- .-+####*****#%%#%%##+==
%%%%%%%#+=-*===**.    .:-+*###%%%#%%%%#*%#%%%%%#*#::-. .-=-=+=**###*. .-=+*******%@%%%%%%%%#: .-=#*#**###%%###%%%#+####
%%%#%###%%*+*+*---::...  .-****###%%%@%%%#%%%%%%%-+*=-**+==*:=-*=    -=+*##*****%%@%%%%%%%=.:=+#*#*+*#**+*%%*##%%%#%#%%
%%%%@%%***#*##++=+==---:.. :++*##**#%%%%%%#%%%#+##++*##*#***+==-  .::=*#*####**#%%%%%%%%::=+*#*+++***#%#*+#%*#%######**
@@%%@%%@%%+##==%%#*=+==---::..+*####**###%%%%%%#+....=:+**###=####*=-**###+-#*%###%%%#..=*##******#%%%%##+#%#%***+=+##*
%%%%%#%##*##%%##%%%%#*+---=---:::*********#%%%%*.  .::::+**: .::+*#*####*****%%####-.:=*********#%#######*#+.:::-+##***
%%%%@%#%#%%#%%%%%###%%%#+=-:=+=---:-+*#########*: :+=++*#*: :+*=:*#%##*#%%#*###*: ::-******#**%%%####%%%+..:-:=******##
      `;
      newLines.push({ type: "ascii", text: asciiArt });
    } else if (cmd === "matrix") {
      newLines.push({
        type: "comment",
        text: "// Initializing Matrix stream... Press Enter or type a command to stop.",
      });
      setIsMatrixActive(true);
    } else if (cmd === "whoami") {
      newLines.push({
        type: "out",
        text: "mekala_maruthi_yadav // Software Engineer",
      });
    } else {
      newLines.push({
        type: "err",
        text: `bash: command not found: ${cmd}. Type "--help" for available commands.`,
      });
    }
    setHistory((prev) => [...prev, ...newLines]);
    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();

      handleCommand(inputVal);
      setInputVal("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx =
        historyIndex === -1
          ? cmdHistory.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInputVal("");
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div className={styles.terminal} onClick={() => inputRef.current?.focus()}>
      {/* Header Bar */}
      <div className={styles.termHeader}>
        <span className={styles.termTitle}>noir@system — bash</span>
        <div className={styles.termDots}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
      </div>

      {/* Terminal Content Body */}
      <div className={styles.termBody} ref={termBodyRef}>
        {history.map((line, i) => (
          <div key={i} style={{ whiteSpace: "pre-wrap" }}>
            <span className={styles[line.type] || styles.out}>{line.text}</span>
          </div>
        ))}

        {/* Active Input Line */}
        <div
          style={{ display: "flex", alignItems: "center", marginTop: "4px" }}
        >
          <span className={styles.cmd}>$&nbsp;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "inherit",
              fontFamily: "inherit",
              fontSize: "inherit",
              width: "100%",
              padding: 0,
              margin: 0,
            }}
            autoFocus
            spellCheck={false}
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

/*// Command handlers
  const COMMANDS: Record<string, (args: string[]) => LineItem[]> = {
    help: () => [
      { type: "out", text: "Available commands:" },
      { type: "out", text: "  whoami       - Display identity" },
      { type: "out", text: "  skills       - View tech stack" },
      { type: "out", text: "  projects     - List active projects" },
      { type: "out", text: "  contact      - Reach out channels" },
      { type: "out", text: "  clear        - Clear screen" },
    ],
    whoami: () => [
      {
        type: "out",
        text: "mekala_maruthi_yadav // Software Engineer & Systems Builder",
      },
    ],
    skills: () => [
      {
        type: "out",
        text: "Languages    : Python, Java, C/C++, JavaScript/TypeScript",
      },
      { type: "out", text: "Frameworks   : React, React Native, Spring Boot" },
      {
        type: "out",
        text: "Environments : Arch Linux (Hyprland), Kali Linux, Proxmox",
      },
    ],
    projects: () => [
      { type: "ok", text: "● project-k  - Streaming Platform" },
      { type: "ok", text: "● project-osiris - Global Intelligence Dashboard" },
    ],
    contact: () => [
      { type: "out", text: "Email  : maruthiyadav5000@gmail.com" },
      { type: "out", text: "GitHub : https://github.com/N01RRR" },
    ],
  };

  const handleCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const parts = trimmed.split(" ");
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const newLines: LineItem[] = [{ type: "cmd", text: `$ ${trimmed}` }];

    if (COMMANDS[cmd]) {
      newLines.push(...COMMANDS[cmd](args));
    } else {
      newLines.push({
        type: "err",
        text: `bash: command not found: ${cmd}. Type "help" for a list of commands.`,
      });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Prevents page reload/scroll jumps on Enter
      handleCommand(inputVal);
      setInputVal("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx =
        historyIndex === -1
          ? cmdHistory.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInputVal(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInputVal("");
      } else {
        setHistoryIndex(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div className={styles.terminal} onClick={() => inputRef.current?.focus()}>
      {/* Top Header with Dots */ /*}
      <div className={styles.termHeader}>
        <span className={styles.termTitle}>noir@system — bash</span>
        <div className={styles.termDots}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
      </div>

      {/* Terminal Content Body */ /*}
      <div className={styles.termBody}>
        {history.map((line, i) => (
          <div key={i} style={{ whiteSpace: "pre-wrap" }}>
            <span className={styles[line.type] || styles.out}>{line.text}</span>
          </div>
        ))}

        {/* Active Input Line */ /*}
        <div
          style={{ display: "flex", alignItems: "center", marginTop: "4px" }}
        >
          <span className={styles.cmd}>$&nbsp;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "inherit",
              fontFamily: "inherit",
              fontSize: "inherit",
              width: "100%",
              padding: 0,
              margin: 0,
            }}
            autoFocus
            spellCheck={false}
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
*/
