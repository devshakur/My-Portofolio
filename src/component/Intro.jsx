import { useEffect, useRef, useState } from "react";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import portrait from "../assest/images/mypic.png";
import { TECHNOLOGIES } from "./techStack";
import TechIcon from "./TechIcon";

const STATS = [
  { value: "3+", label: "Years Experience", Icon: WorkOutlineOutlinedIcon },
  { value: "15+", label: "Projects Completed", Icon: LayersOutlinedIcon },
  { value: "10+", label: "Technologies Mastered", Icon: CodeOutlinedIcon },
  { value: "100%", label: "Focus on Quality", Icon: VerifiedOutlinedIcon },
];

const ABOUT_QA = [
  {
    id: "who",
    question: "Who is Abdulshakur?",
    answer:
      "He is a fullstack engineer with over 3 years of experience turning ideas into interactive experiences and building modern web applications.",
  },
  {
    id: "stack",
    question: "What does he build with?",
    answer:
      "He builds across the stack — from responsive React and Next.js interfaces to Node.js APIs and PostgreSQL data layers.",
  },
  {
    id: "enjoy",
    question: "What kind of work does he enjoy?",
    answer:
      "He enjoys solving real problems and working with great teams to ship thoughtful digital products.",
  },
  {
    id: "ux",
    question: "How does he approach user experience?",
    answer:
      "He focuses on creating seamless experiences for users, from the first click all the way to the database query behind it.",
  },
  {
    id: "deliver",
    question: "Can he deliver?",
    answer:
      "He has delivered several projects and worked with several top clients — I'm sure he will deliver if entrusted.",
  },
];

function Intro() {
  const [messages, setMessages] = useState([
    { id: "intro-q", role: "user", text: ABOUT_QA[0].question },
    { id: "intro-a", role: "assistant", text: ABOUT_QA[0].answer },
  ]);
  const [askedIds, setAskedIds] = useState(() => new Set([ABOUT_QA[0].id]));
  const [isTyping, setIsTyping] = useState(false);
  const threadRef = useRef(null);
  const replyTimerRef = useRef(null);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(
    () => () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    },
    []
  );

  const handleAsk = (item) => {
    if (isTyping) return;
    const stamp = Date.now();
    setMessages((prev) => [...prev, { id: `${item.id}-q-${stamp}`, role: "user", text: item.question }]);
    setAskedIds((prev) => new Set(prev).add(item.id));
    setIsTyping(true);

    replyTimerRef.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `${item.id}-a-${stamp}`, role: "assistant", text: item.answer },
      ]);
      setIsTyping(false);
    }, 320);
  };

  const scrollToTechnologies = () => {
    document.getElementById("technologies")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="about" className="scroll-mt-24 bg-[#070b12] text-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-center lg:gap-10">
          <div className="w-full max-w-xl shrink-0">
            <p className="text-sm font-medium text-emerald-400">About Me</p>
            <h1 className="mt-3 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Turning ideas into interactive experiences
            </h1>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#101820]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                    <AutoAwesomeOutlinedIcon sx={{ fontSize: 16 }} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-none text-white">
                      Abdulshakur Assistant
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/50">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Ask a question below
                    </p>
                  </div>
                </div>
              </div>

              <div
                ref={threadRef}
                className="flex min-h-[260px] max-h-80 flex-col gap-3 overflow-y-auto px-5 py-5"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "rounded-br-sm bg-[#3DFF8A] font-medium text-[#062014]"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.04] text-white/80"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.04] px-3.5 py-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:240ms]" />
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 px-5 py-3.5">
                <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-white/40">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ABOUT_QA.map((item) => {
                    const asked = askedIds.has(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAsk(item)}
                        disabled={isTyping}
                        className={`rounded-full border px-3 py-1.5 text-left text-xs transition disabled:opacity-50 ${
                          asked
                            ? "border-emerald-400/40 bg-emerald-400/10 text-white"
                            : "border-white/10 bg-white/[0.03] text-white/70 hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-white"
                        }`}
                      >
                        {item.question}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTechnologies}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white transition hover:border-white/30 hover:bg-white/5"
            >
              More About Me
              <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </button>
          </div>

          <div className="flex w-full flex-row items-start gap-3 sm:gap-6 lg:w-auto">
            <div className="relative w-[42%] max-w-[280px] shrink-0 sm:w-[240px] lg:w-[280px]">
              <div className="absolute -inset-3 rounded-[32px] bg-emerald-500/25 blur-2xl" />
              <img
                src={portrait}
                alt="Abdulshakur Dauda"
                className="relative aspect-[4/5] w-full rounded-[28px] object-cover object-top"
              />
            </div>

            <ul className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3 lg:w-[230px] lg:flex-none">
              {STATS.map(({ value, label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#101820] px-2.5 py-2 sm:gap-3 sm:px-4 sm:py-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400 sm:h-10 sm:w-10 sm:rounded-xl">
                    <Icon sx={{ fontSize: 18 }} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold leading-none sm:text-lg">{value}</span>
                    <span className="mt-1 block text-[10px] leading-tight text-white/50 sm:text-xs">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="technologies" className="scroll-mt-24 border-t border-white/10">
        <div className="w-full px-5 py-16 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-400">Skills</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Technologies I Work With
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/50">
              A combination of modern tools and frameworks to build fast, scalable and
              user-friendly applications.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {TECHNOLOGIES.slice(0, 5).map((tech) => (
              <li
                key={tech.name}
                className="rounded-2xl border border-white/10 bg-[#101820] p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04]">
                  <TechIcon name={tech.name} accent={tech.accent} />
                </span>
                <h3 className="mt-4 text-base font-semibold">{tech.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/45">{tech.description}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {TECHNOLOGIES.slice(5).map((tech) => (
              <li
                key={tech.name}
                className="rounded-2xl border border-white/10 bg-[#101820] p-5"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04]">
                  <TechIcon name={tech.name} accent={tech.accent} />
                </span>
                <h3 className="mt-4 text-base font-semibold">{tech.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/45">{tech.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

export default Intro;
