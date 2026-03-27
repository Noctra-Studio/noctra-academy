"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { updateOnboardingProfile } from "@/lib/actions/profile";
import {
  CheckCircle2,
  ArrowRight,
  Clock,
  Calendar,
  Rocket,
  AlertCircle,
  Briefcase,
  Cpu,
  Target,
  ChevronLeft,
  Sparkles,
} from "lucide-react";
import { clsx } from "clsx";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ExperienceLevel = "beginner" | "intermediate";
type OnboardingPath = "beginner" | "devops-ai";
type ProfessionalRole = "frontend" | "backend" | "fullstack" | "other";

const DEVOPS_AI_PHASES_PREVIEW = [
  {
    id: "f0",
    num: "0",
    color: "#6366f1",
    emoji: "🐧",
    title: "Base de Supervivencia",
  },
  {
    id: "f05",
    num: "0.5",
    color: "#10b981",
    emoji: "⚙️",
    title: "Backend Development",
  },
  {
    id: "f1",
    num: "1",
    color: "#3b82f6",
    emoji: "🐳",
    title: "Containers y Deploy",
  },
  {
    id: "f2",
    num: "2",
    color: "#3b82f6",
    emoji: "☁️",
    title: "Cloud y Terraform",
  },
  { id: "f3", num: "3", color: "#3b82f6", emoji: "⚓", title: "Kubernetes" },
  {
    id: "f4",
    num: "4",
    color: "#10b981",
    emoji: "📊",
    title: "Observabilidad",
  },
  { id: "f5", num: "5", color: "#a855f7", emoji: "🔐", title: "DevSecOps" },
  {
    id: "f6",
    num: "6",
    color: "#10b981",
    emoji: "🏗️",
    title: "Platform Engineering",
  },
  {
    id: "f7",
    num: "7",
    color: "#a855f7",
    emoji: "🤖",
    title: "AI Engineering y LLMs",
  },
  { id: "f8", num: "8", color: "#a855f7", emoji: "🧠", title: "RAG y Agentes" },
];

const BEGINNER_PLAN_PREVIEW = [
  {
    id: "p0",
    emoji: "🌐",
    num: "0",
    color: "#10b981",
    title: "Fundamentos del Universo Web",
  },
  {
    id: "p1",
    emoji: "🛠️",
    num: "1",
    color: "#10b981",
    title: "Tus primeras herramientas",
  },
  {
    id: "p2",
    emoji: "⚡",
    num: "2",
    color: "#10b981",
    title: "No-Code y sitios profesionales",
  },
  {
    id: "p3",
    emoji: "✨",
    num: "3",
    color: "#10b981",
    title: "JavaScript — Dale vida a tu sitio",
  },
  {
    id: "p4",
    emoji: "🏗️",
    num: "4",
    color: "#10b981",
    title: "Full Stack Development",
  },
  { id: "p5", emoji: "🚀", num: "5", color: "#10b981", title: "DevOps" },
  {
    id: "p6",
    emoji: "🔐",
    num: "6",
    color: "#10b981",
    title: "Ciberseguridad",
  },
  {
    id: "p7",
    emoji: "💼",
    num: "7",
    color: "#10b981",
    title: "Tu carrera profesional",
  },
];

const PLAN_STATS = {
  beginner: { fases: 8, temas: 37, proyectos: "8+" },
  "devops-ai": { fases: 10, temas: 59, proyectos: "12+" },
};

const PLAN_HOURS = {
  beginner: 720,
  "devops-ai": 590,
};

const TECH_CATEGORIES = {
  frontend: [
    "React",
    "Next.js",
    "Vue",
    "Angular",
    "Tailwind CSS",
    "TypeScript",
  ],
  backend: [
    "Node.js",
    "Python",
    "Go",
    "Java",
    "PostgreSQL",
    "MongoDB",
    "Redis",
  ],
  fullstack: [
    "MERN / PERN",
    "Next.js + Supabase",
    "T3 Stack",
    "Laravel",
    "Django",
    "Ruby on Rails",
  ],
  other: ["No-Code", "UI/UX", "Mobile", "Testing", "Game Dev", "Cloud"],
};

export default function OnboardingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const t = useTranslations("onboarding");
  const router = useRouter();
  const [locale, setLocale] = useState("");

  useEffect(() => {
    params.then((p) => setLocale(p.locale));
  }, [params]);

  const [step, setStep] = useState(1);
  const [selectedLevel, setSelectedLevel] =
    useState<ExperienceLevel>("beginner");

  // Survey State
  const [professionalRole, setProfessionalRole] =
    useState<ProfessionalRole | null>(null);
  const [knownTech, setKnownTech] = useState<string[]>([]);
  const [learningObjectives, setLearningObjectives] = useState<string[]>([]);

  const [weeklyHours, setWeeklyHours] = useState(20);
  const [customHours, setCustomHours] = useState<string>("");
  const [useCustom, setUseCustom] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedPath: OnboardingPath =
    selectedLevel === "beginner" ? "beginner" : "devops-ai";
  const activeHours =
    useCustom && customHours ? parseInt(customHours) : weeklyHours;

  const { totalWeeks, gradMonth } = (() => {
    const totalHours = PLAN_HOURS[selectedPath];
    const weeks = Math.ceil(totalHours / activeHours);
    const today = new Date();
    const gradDate = new Date(
      today.getTime() + weeks * 7 * 24 * 60 * 60 * 1000,
    );
    const month = gradDate.toLocaleDateString(locale || "es-MX", {
      month: "long",
      year: "numeric",
    });
    return { totalWeeks: weeks, gradMonth: month };
  })();

  const handleFinish = async () => {
    setIsSaving(true);
    setErrorMsg(null);
    try {
      await updateOnboardingProfile({
        experienceLevel:
          selectedLevel === "beginner" ? "beginner" : "intermediate",
        weeklyHours: activeHours,
        onboardingPath: selectedPath,
        professionalRole: professionalRole || undefined,
        knownTech: knownTech.length > 0 ? knownTech : undefined,
        learningObjectives:
          learningObjectives.length > 0 ? learningObjectives : undefined,
      });

      router.push(
        selectedPath === "devops-ai"
          ? `/${locale}/learn/devops`
          : `/${locale}/dashboard`,
      );
    } catch (error: any) {
      console.error("Save error:", error);
      setErrorMsg(error.message || "Error inesperado al guardar.");
      setIsSaving(false);
    }
  };

  const nextStep = () => {
    if (step === 1 && selectedLevel === "intermediate") {
      setStep(1.5);
    } else if (step === 1.5 || step === 1) {
      setStep(2);
    } else {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step === 2 && selectedLevel === "intermediate") {
      setStep(1.5);
    } else if (step === 1.5) {
      setStep(1);
    } else {
      setStep(step - 1);
    }
  };

  const toggleTech = (tech: string) => {
    setKnownTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    );
  };

  const toggleObjective = (obj: string) => {
    setLearningObjectives((prev) =>
      prev.includes(obj) ? prev.filter((o) => o !== obj) : [...prev, obj],
    );
  };

  const ROLES: { id: ProfessionalRole; label: string; icon: any }[] = [
    { id: "frontend", label: t("survey.role.options.frontend"), icon: Cpu },
    { id: "backend", label: t("survey.role.options.backend"), icon: Target },
    {
      id: "fullstack",
      label: t("survey.role.options.fullstack"),
      icon: Sparkles,
    },
    { id: "other", label: t("survey.role.options.other"), icon: Briefcase },
  ];

  const OBJECTIVES = [
    { id: "devops", label: t("survey.objectives.options.devops") },
    { id: "ai", label: t("survey.objectives.options.ai") },
    { id: "logic", label: t("survey.objectives.options.logic") },
    { id: "architecture", label: t("survey.objectives.options.architecture") },
    { id: "cloud", label: t("survey.objectives.options.cloud") },
    { id: "career", label: t("survey.objectives.options.career") },
  ];

  const ProgressBanner = () => (
    <div className="fixed top-0 left-0 w-full h-1 bg-[#141928] z-50">
      <div
        className="h-full bg-accent transition-all duration-700 ease-in-out shadow-[0_0_10px_rgba(16,185,129,0.5)]"
        style={{ width: `${(step / 4) * 100}%` }}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0d14] text-white flex flex-col relative selection:bg-accent/30 selection:text-white">
      <ProgressBanner />

      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 lg:p-24 z-10 w-full max-w-7xl mx-auto">
        <div className="w-full max-w-4xl">
          {/* Step 1: Experience Level */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 flex flex-col items-center">
              <div className="text-center mb-16">
                <h1 className="text-5xl md:text-6xl font-black font-sora mb-6 tracking-tight text-white">
                  {t("level.title")}
                </h1>
                <p className="text-[#94a3b8] text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
                  {t("level.subtitle")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
                {["beginner", "intermediate"].map((id) => (
                  <Card
                    key={id}
                    role="button"
                    onClick={() => setSelectedLevel(id as ExperienceLevel)}
                    className={cn(
                      "group relative transition-all duration-500 overflow-hidden cursor-pointer p-0 gap-0 border-2 rounded-[32px] flex flex-col",
                      selectedLevel === id
                        ? "bg-[#141928] border-accent shadow-2xl shadow-accent/10"
                        : "bg-[#0f1420] border-white/5 hover:border-white/10 hover:bg-[#141928]",
                    )}>
                    <CardContent className="p-10 flex flex-col h-full items-start">
                      <div
                        className={cn(
                          "w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-10 transition-all duration-500",
                          selectedLevel === id
                            ? "bg-accent/10 text-accent scale-110"
                            : "bg-white/5 text-white/40 grayscale group-hover:grayscale-0 group-hover:scale-105",
                        )}>
                        {id === "beginner" ? "📖" : "⚙️"}
                      </div>

                      <h3
                        className={cn(
                          "text-2xl font-black mb-4 transition-colors",
                          selectedLevel === id
                            ? "text-white"
                            : "text-[#94a3b8] group-hover:text-white",
                        )}>
                        {t(`level.${id}Card.title` as any)}
                      </h3>

                      <p className="text-[#64748b] group-hover:text-[#94a3b8] transition-colors text-base leading-relaxed mb-6">
                        {t(`level.${id}Card.description` as any)}
                      </p>

                      {id === "intermediate" && (
                        <div className="flex flex-wrap gap-2">
                          {["DevOps", "AI", "Cloud", "K8s"].map((label) => (
                            <span
                              key={label}
                              className="px-3 py-1 bg-blue-500/5 border border-blue-500/10 rounded-full text-[10px] font-black text-blue-400/60 uppercase tracking-widest leading-none">
                              {label}
                            </span>
                          ))}
                        </div>
                      )}

                      {selectedLevel === id && (
                        <div className="absolute top-10 right-10 w-8 h-8 rounded-full bg-accent flex items-center justify-center animate-in zoom-in duration-300">
                          <CheckCircle2 size={18} className="text-[#0a0d14]" />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-20">
                <button
                  onClick={nextStep}
                  className="bg-accent hover:bg-emerald-500 text-white px-16 py-6 rounded-3xl font-black text-xl transition-all shadow-2xl shadow-accent/30 flex items-center gap-4 hover:scale-105 active:scale-95 group">
                  {t("level.confirmButton")}{" "}
                  <ArrowRight
                    size={24}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          )}

          {/* Step 1.5: Detailed Survey (Branching) */}
          {step === 1.5 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 w-full">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black font-sora mb-6 tracking-tight text-white">
                  {t("survey.title")}
                </h2>
                <p className="text-[#94a3b8] text-lg md:text-xl font-medium max-w-2xl mx-auto">
                  {t("survey.subtitle")}
                </p>
              </div>

              <div className="space-y-16 max-w-5xl mx-auto w-full flex flex-col items-center">
                {/* Role Section */}
                <div className="w-full">
                  <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-4 shadow-inner shadow-accent/20">
                      <Briefcase size={24} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#94a3b8] text-center">
                      {t("survey.role.title")}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    {ROLES.map((role) => (
                      <Card
                        key={role.id}
                        role="button"
                        onClick={() => {
                          setProfessionalRole(role.id);
                          setKnownTech([]);
                        }}
                        className={cn(
                          "group h-36 overflow-hidden cursor-pointer transition-all duration-300 border-2 rounded-[24px] p-0 flex flex-col justify-center",
                          professionalRole === role.id
                            ? "bg-[#141928] border-accent text-accent shadow-xl shadow-accent/5 backdrop-blur-sm"
                            : "bg-[#0f1420] border-white/5 text-[#94a3b8] hover:bg-[#141928] hover:border-white/10 hover:text-white",
                        )}>
                        <CardContent className="flex flex-col h-full items-center justify-center p-6 gap-0">
                          <role.icon
                            size={32}
                            className={cn(
                              "mb-4 transition-transform group-hover:scale-110",
                              professionalRole === role.id
                                ? "text-accent"
                                : "text-[#475569] group-hover:text-white",
                            )}
                          />
                          <span
                            className={cn(
                              "text-sm font-black text-center transition-colors px-2",
                              professionalRole === role.id ? "text-white" : "",
                            )}>
                            {role.label}
                          </span>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Tech Section */}
                {professionalRole && (
                  <div className="animate-in fade-in slide-in-from-top-10 duration-700 w-full pt-8 border-t border-white/5">
                    <div className="flex flex-col items-center mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-4 shadow-inner shadow-blue-500/20">
                        <Cpu size={24} />
                      </div>
                      <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#94a3b8] text-center">
                        {t("survey.tech.title")}
                      </h3>
                      <p className="text-[#64748b] text-xs font-bold mt-2 tracking-widest text-center">
                        {t("survey.tech.subtitle")}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                      {(
                        TECH_CATEGORIES[
                          professionalRole as keyof typeof TECH_CATEGORIES
                        ] || TECH_CATEGORIES.other
                      ).map((tech) => (
                        <button
                          key={tech}
                          onClick={() => toggleTech(tech)}
                          className={cn(
                            "px-6 py-4 rounded-xl border-2 text-sm font-black transition-all",
                            knownTech.includes(tech)
                              ? "bg-blue-500/20 border-blue-400 text-blue-100 shadow-lg shadow-blue-500/10 scale-105"
                              : "bg-[#0f1420] border-white/5 text-[#94a3b8] hover:border-white/10 hover:text-white hover:bg-[#141928]",
                          )}>
                          {tech}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Objectives Section */}
                <div className="w-full pt-8 border-t border-white/5">
                  <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 shadow-inner shadow-purple-500/20">
                      <Target size={24} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#94a3b8] text-center">
                      {t("survey.objectives.title")}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-jetbrains w-full max-w-4xl mx-auto">
                    {OBJECTIVES.map((obj) => (
                      <Card
                        key={obj.id}
                        role="button"
                        onClick={() => toggleObjective(obj.id)}
                        className={cn(
                          "rounded-[20px] overflow-hidden cursor-pointer border-2 transition-all p-0 h-24 flex flex-col justify-center",
                          learningObjectives.includes(obj.id)
                            ? "bg-purple-500/20 border-purple-400 text-purple-50 shadow-xl shadow-purple-500/10"
                            : "bg-[#0f1420] border-white/5 text-[#94a3b8] hover:border-white/10 hover:text-white hover:bg-[#141928]",
                        )}>
                        <CardContent className="flex items-center justify-between p-6 gap-0">
                          <span className="text-sm font-bold text-left">
                            {obj.label}
                          </span>
                          {learningObjectives.includes(obj.id) ? (
                            <CheckCircle2
                              size={24}
                              className="text-purple-300 flex-shrink-0"
                            />
                          ) : (
                            <div className="w-6 h-6 rounded-full border-2 border-white/10 flex-shrink-0 transition-colors group-hover:border-white/40" />
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-12 border-t border-white/5 w-full">
                  <button
                    onClick={prevStep}
                    className="group flex items-center gap-3 text-[#475569] hover:text-white font-black transition-colors uppercase tracking-[0.2em] text-xs">
                    <ChevronLeft
                      size={18}
                      className="group-hover:-translate-x-1 transition-transform"
                    />{" "}
                    {locale === "en" ? "Back" : "Regresar"}
                  </button>
                  <button
                    onClick={nextStep}
                    disabled={
                      !professionalRole || learningObjectives.length === 0
                    }
                    className="bg-accent hover:bg-emerald-500 disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed text-white px-12 py-5 rounded-2xl font-black transition-all flex items-center gap-3 shadow-2xl shadow-accent/10 hover:scale-105 active:scale-95">
                    {t("survey.continueButton")} <ArrowRight size={22} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Plan Preview */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 w-full">
              <div className="text-center mb-20">
                <h1 className="text-5xl md:text-6xl font-black font-sora mb-6 tracking-tight">
                  {t.rich("summary.title", {
                    path: (chunks) => (
                      <span
                        className={
                          selectedPath === "beginner"
                            ? "text-accent"
                            : "text-blue-500"
                        }>
                        {chunks}
                      </span>
                    ),
                    pathName:
                      selectedPath === "beginner"
                        ? "Full-Stack Dev"
                        : "DevOps + AI Engineer",
                  })}
                </h1>
                <p className="text-[#94a3b8] text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
                  {t("summary.subtitle", {
                    subtitle:
                      selectedPath === "beginner"
                        ? "De cero absoluto a profesional en ocho fases intensivas."
                        : "Domina la infraestructura moderna e integra IA en entornos productivos.",
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
                {(selectedPath === "beginner"
                  ? BEGINNER_PLAN_PREVIEW
                  : DEVOPS_AI_PHASES_PREVIEW
                ).map((phase: any) => (
                  <div
                    key={phase.id}
                    className="bg-[#0f1420] border border-[#1e2a42] rounded-3xl p-6 flex items-center gap-6 group hover:border-accent/30 transition-all duration-300">
                    <div
                      className="w-16 h-16 rounded-[20px] flex items-center justify-center text-2xl shadow-inner flex-shrink-0 transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: `${phase.color || "#10b981"}10`,
                        color: phase.color || "#10b981",
                      }}>
                      {phase.emoji}
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30 block mb-1">
                        Fase {phase.num}
                      </span>
                      <h4 className="font-bold text-white text-lg tracking-tight truncate">
                        {phase.title}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-8 p-12 bg-[#0f1420] rounded-[40px] border border-[#1e2a42] mb-20 shadow-2xl">
                {[
                  { val: PLAN_STATS[selectedPath].fases, lab: "Fases" },
                  { val: PLAN_STATS[selectedPath].temas, lab: "Temas" },
                  { val: PLAN_STATS[selectedPath].proyectos, lab: "Proyectos" },
                ].map(({ val, lab }) => (
                  <div key={lab} className="text-center">
                    <div className="text-5xl font-black text-white mb-2 tracking-tighter">
                      {val}
                    </div>
                    <div className="text-xs text-[#475569] uppercase tracking-[0.3em] font-black">
                      {lab}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-12 border-t border-white/5">
                <button
                  onClick={prevStep}
                  className="group flex items-center gap-3 text-[#475569] hover:text-white font-black transition-colors uppercase tracking-[0.2em] text-xs">
                  <ChevronLeft
                    size={18}
                    className="group-hover:-translate-x-1 transition-transform"
                  />{" "}
                  {locale === "en" ? "Back" : "Regresar"}
                </button>
                <button
                  onClick={nextStep}
                  className="bg-accent hover:bg-emerald-500 text-white px-16 py-6 rounded-3xl font-black text-xl transition-all shadow-2xl shadow-accent/30 flex items-center gap-4 hover:scale-105 active:scale-95 group">
                  {t("summary.continueButton")}{" "}
                  <ArrowRight
                    size={24}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Pace Customization */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 w-full">
              <div className="text-center mb-24">
                <h1 className="text-5xl md:text-6xl font-black font-sora mb-6 tracking-tight">
                  {t("customize.title")}
                </h1>
                <p className="text-[#94a3b8] text-xl font-medium">
                  {t("customize.subtitle")}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-12">
                  <div className="bg-[#0f1420] border border-[#1e2a42] p-12 rounded-[48px] shadow-2xl relative">
                    <div className="flex items-center justify-between mb-12">
                      <span className="text-sm font-black text-[#475569] uppercase tracking-[0.3em]">
                        {t("customize.hoursLabel")}
                      </span>
                      <div className="text-6xl font-black text-accent tracking-tighter">
                        {activeHours}h
                      </div>
                    </div>

                    <input
                      type="range"
                      min="1"
                      max="40"
                      value={activeHours > 40 ? 40 : activeHours}
                      onChange={(e) => {
                        setWeeklyHours(parseInt(e.target.value));
                        setUseCustom(false);
                        setCustomHours("");
                      }}
                      className="w-full h-3 bg-[#141928] rounded-full appearance-none cursor-pointer accent-accent mb-12"
                    />

                    <div className="grid grid-cols-3 gap-4">
                      {[10, 20, 40].map((h) => (
                        <button
                          key={h}
                          onClick={() => {
                            setWeeklyHours(h);
                            setUseCustom(false);
                            setCustomHours("");
                          }}
                          className={clsx(
                            "py-6 rounded-2xl border-2 font-black transition-all text-sm",
                            !useCustom && weeklyHours === h
                              ? "bg-accent/5 border-accent text-accent shadow-xl shadow-accent/5"
                              : "bg-[#0a0d14] border-transparent text-[#475569] hover:bg-[#141928]",
                          )}>
                          {h === 10 ? "Chill" : h === 20 ? "Steady" : "Focus"} ·{" "}
                          {h}h
                        </button>
                      ))}
                    </div>

                    <div className="mt-12 pt-12 border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs text-[#475569] font-black uppercase tracking-[0.2em]">
                        O ingresa exacto:
                      </span>
                      <div className="flex items-center gap-4 bg-[#0a0d14] border border-[#1e2a42] px-6 py-4 rounded-2xl transition-all hover:border-accent">
                        <input
                          type="number"
                          value={customHours}
                          onChange={(e) => {
                            setCustomHours(e.target.value);
                            setUseCustom(true);
                          }}
                          placeholder="8h"
                          className="bg-transparent border-none outline-none text-2xl font-black text-accent w-16 text-center"
                        />
                        <span className="text-[10px] font-black text-[#475569] uppercase tracking-widest">
                          horas
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-6 h-full">
                  <div className="bg-gradient-to-br from-accent/10 to-[#0f1420] border border-accent/20 rounded-[48px] p-12 relative overflow-hidden flex-1 shadow-2xl">
                    <div className="absolute top-0 right-0 p-12 text-accent opacity-5 rotate-12 -translate-y-4 translate-x-4">
                      <Rocket size={160} />
                    </div>

                    <h4 className="text-xs font-black text-accent uppercase tracking-[0.4em] mb-16">
                      Meta Data de Aprendizaje
                    </h4>

                    <div className="space-y-16">
                      <div className="flex items-center gap-8">
                        <div className="w-16 h-16 bg-accent/20 rounded-[24px] flex items-center justify-center text-accent shadow-xl shadow-accent/10">
                          <Clock size={32} />
                        </div>
                        <div>
                          <div className="text-xs font-black text-[#475569] uppercase tracking-[0.2em] mb-2">
                            Inversión Total
                          </div>
                          <div className="text-4xl font-black tracking-tighter">
                            {totalWeeks} semanas
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-8">
                        <div className="w-16 h-16 bg-blue-500/20 rounded-[24px] flex items-center justify-center text-blue-400 shadow-xl shadow-blue-500/10">
                          <Calendar size={32} />
                        </div>
                        <div>
                          <div className="text-xs font-black text-[#475569] uppercase tracking-[0.2em] mb-2">
                            Graduación
                          </div>
                          <div className="text-4xl font-black tracking-tighter uppercase">
                            {gradMonth}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="mt-12 bg-red-500/10 border border-red-500/20 p-6 rounded-3xl flex items-center gap-4 text-red-100 max-w-xl mx-auto shadow-2xl animate-bounce-subtle">
                  <AlertCircle
                    size={24}
                    className="text-red-500 flex-shrink-0"
                  />
                  <span className="text-sm font-bold leading-relaxed">
                    {errorMsg}
                  </span>
                </div>
              )}

              <div className="mt-32 flex items-center justify-between pt-12 border-t border-white/5 max-w-5xl mx-auto">
                <button
                  onClick={prevStep}
                  className="group flex items-center gap-3 text-[#475569] hover:text-white font-black transition-colors uppercase tracking-[0.2em] text-xs">
                  <ChevronLeft
                    size={18}
                    className="group-hover:-translate-x-1 transition-transform"
                  />{" "}
                  {locale === "en" ? "Back" : "Regresar"}
                </button>
                <button
                  onClick={handleFinish}
                  disabled={isSaving}
                  className="bg-accent hover:bg-emerald-500 disabled:opacity-20 text-white px-20 py-7 rounded-[32px] font-black text-2xl transition-all shadow-2xl shadow-accent/40 flex items-center gap-6 hover:scale-105 active:scale-95 group">
                  {isSaving ? "Finalizando..." : t("customize.startButton")}
                  {!isSaving && (
                    <Rocket
                      size={28}
                      className="group-hover:-translate-y-1 transition-transform"
                    />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full p-12 flex items-center justify-center z-10 opacity-30">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-[2px] bg-accent/50 rounded-full" />
          <p className="text-[10px] text-[#334155] font-black tracking-[0.4em] uppercase">
            Noctra Academy · Platform Engine 4.0
          </p>
        </div>
      </footer>
    </div>
  );
}
