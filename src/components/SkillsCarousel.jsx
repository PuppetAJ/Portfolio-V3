import {
  SiApache,
  SiAstro,
  SiCss,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGitlab,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiVercel,
  SiNetlify,
} from 'react-icons/si';

const ROW_A = [
  { name: 'HTML5', Icon: SiHtml5 },
  { name: 'CSS', Icon: SiCss },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'Python', Icon: SiPython },
  { name: 'React', Icon: SiReact },
  { name: 'Next.js', Icon: SiNextdotjs },
  { name: 'Astro', Icon: SiAstro },
  { name: 'Tailwind', Icon: SiTailwindcss },
  { name: 'Three.js', Icon: SiThreedotjs },
  { name: 'Figma', Icon: SiFigma },
];

const ROW_B = [
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'Express', Icon: SiExpress },
  { name: 'PostgreSQL', Icon: SiPostgresql },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Docker', Icon: SiDocker },
  { name: 'Kubernetes', Icon: SiKubernetes },
  { name: 'Linux', Icon: SiLinux },
  { name: 'Nginx', Icon: SiNginx },
  { name: 'Apache', Icon: SiApache },
  { name: 'Git', Icon: SiGit },
  { name: 'GitHub', Icon: SiGithub },
  { name: 'GitLab', Icon: SiGitlab },
  { name: 'Vercel', Icon: SiVercel },
  { name: 'Netlify', Icon: SiNetlify },
];

function StackRow({ items, reverse = false }) {
  const slides = [...items, ...items];

  return (
    <div
      className={reverse ? 'about-stack__row is-reverse' : 'about-stack__row'}
    >
      <div className="about-stack__track">
        {slides.map(({ name, Icon }, index) => (
          <div
            key={`${name}-${index}`}
            className="about-stack__item cursor-target"
          >
            <Icon className="about-stack__icon" aria-hidden="true" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SkillsCarousel() {
  return (
    <div className="about-stack__carousel">
      <StackRow items={ROW_A} />
      <StackRow items={ROW_B} reverse />
    </div>
  );
}
