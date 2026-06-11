import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { SectionHeading } from "../SectionHeading";
import {
  ArrowUpRight,
  Play,
  X,
  Image as ImageIcon,
  Video as VideoIcon,
  Box,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type MediaType = "photo" | "video" | "3d";
type ProjectCategory = string;

type Project = {
  title: string;
  tag: string;
  year: string;
  desc: string;
  poster?: string;
  type: MediaType;
  category: ProjectCategory;
  src?: string; // video url or 3d embed url
};

const typeIcon = {
  photo: ImageIcon,
  video: VideoIcon,
  "3d": Box,
} as const;

function getCategoryIcon(category: string) {
  const key = category.toLowerCase();
  if (key.includes("3d") || key.includes("3-d") || key.includes("3d")) return Box;
  if (key.includes("video") || key.includes("film") || key.includes("production")) return VideoIcon;
  return ImageIcon;
}

function formatCategoryLabel(category: string) {
  return category
    .replace(/[-_]/g, " ")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
    videoRef.current?.pause();
  };

  const Icon = typeIcon[project.type];
  const isVideoPreview = project.src !== undefined && (project.type === "video" || project.type === "3d");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="snap-start shrink-0 w-[78vw] sm:w-[60vw] md:w-[420px] lg:w-[460px]"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onClick={onOpen}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
        className="group relative cursor-pointer"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl glass-strong">
          <div className="absolute inset-0 bg-aurora opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-40 z-10" />

          {isVideoPreview ? (
            <video
              ref={videoRef}
              src={project.src}
              poster={project.poster}
              muted
              autoPlay
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <img
              src={project.poster}
              alt={project.title}
              loading="lazy"
              width={1024}
              height={1280}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />

          <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 text-xs uppercase tracking-widest">
            <Icon className="h-3.5 w-3.5 text-neon-cyan" />
            <span>{project.type === "3d" ? "3D" : project.type}</span>
          </div>

          <div className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-full glass-strong transition-all group-hover:bg-neon-cyan group-hover:text-background">
            {isVideoPreview ? <Play className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
          </div>

          {isVideoPreview && (
            <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-neon-cyan/90 text-background shadow-[0_0_60px_rgba(34,211,238,0.6)]">
                <Play className="h-8 w-8 fill-current" />
              </div>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
            <div className="mb-2 flex items-center gap-3 text-xs uppercase tracking-widest text-neon-cyan">
              <span>{project.tag}</span>
              <span className="text-muted-foreground">{project.year}</span>
            </div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">{project.title}</h3>
            <p className="mt-2 max-h-0 overflow-hidden text-sm text-muted-foreground transition-all duration-500 group-hover:max-h-24 group-hover:mt-3">
              {project.desc}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CategoryRow({
  label,
  Icon,
  items,
  onOpen,
}: {
  label: string;
  Icon: typeof ImageIcon;
  items: Project[];
  onOpen: (p: Project) => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <div className="mb-20">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full glass-strong">
            <Icon className="h-4 w-4 text-neon-cyan" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Category</div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">{label}</h3>
          </div>
          <span className="ml-2 rounded-full glass-strong px-3 py-1 text-xs text-muted-foreground">
            {items.length}
          </span>
        </div>

        <div className="hidden gap-2 md:flex">
          <button
            onClick={() => scrollBy(-1)}
            aria-label={`Scroll ${label} left`}
            className="flex h-10 w-10 items-center justify-center rounded-full glass-strong transition-all hover:bg-neon-cyan hover:text-background"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scrollBy(1)}
            aria-label={`Scroll ${label} right`}
            className="flex h-10 w-10 items-center justify-center rounded-full glass-strong transition-all hover:bg-neon-cyan hover:text-background"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4"
      >
        {items.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} onOpen={() => onOpen(p)} />
        ))}
        <div className="shrink-0 w-1" aria-hidden />
      </div>
    </div>
  );
}

function MediaLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-xl md:p-10"
    >
      <button
        onClick={onClose}
        className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full glass-strong transition-all hover:bg-neon-cyan hover:text-background"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl"
      >
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-neon-cyan">
              {project.tag} · {project.year}
            </div>
            <h3 className="font-display text-3xl font-bold md:text-5xl">{project.title}</h3>
          </div>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-2xl glass-strong">
          {(project.type === "video" || project.type === "3d") && project.src && (
            <video
              src={project.src}
              poster={project.poster}
              controls
              autoPlay
              muted
              playsInline
              className="h-full w-full object-contain bg-black"
            />
          )}
          {project.type === "photo" && (
            <img src={project.poster} alt={project.title} className="h-full w-full object-contain bg-black" />
          )}
          {project.type === "3d" && !project.src && project.poster && (
            <img src={project.poster} alt={project.title} className="h-full w-full object-contain bg-black" />
          )}
          {project.type === "3d" && !project.src && !project.poster && (
            <div className="flex h-full w-full items-center justify-center text-muted-foreground">
              3D preview not available
            </div>
          )}
        </div>

        <p className="mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">{project.desc}</p>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/project.json")
      .then((res) => res.json())
      .then((data: Project[]) => setProjects(data))
      .catch(console.error);
  }, []);

  const categories = useMemo(
    () =>
      Array.from(new Set(projects.map((project) => project.category))).map((category) => ({
        category,
        label: formatCategoryLabel(category),
        icon: getCategoryIcon(category),
      })),
    [projects],
  );

  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Selected Work">
          Projects <br />
          <span className="text-gradient-magenta italic"></span>
        </SectionHeading>

        {categories.map(({ category, label, icon }) => (
          <CategoryRow
            key={label}
            label={label}
            Icon={icon}
            items={projects.filter((p) => p.category === category)}
            onOpen={setActive}
          />
        ))}
      </div>

      <AnimatePresence>
        {active && <MediaLightbox project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
