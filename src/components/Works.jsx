import React, { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Tilt } from "react-tilt";
import { motion, useAnimation, useInView } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import FrostedFolderLookbook from "./ui/frosted-folder-lookbook";

const projectSheets = [
  {
    image: projects[0].image,
    alt: projects[0].name,
    code: "Project 01",
    title: "HakyOff",
    detail: "Segurança da informação",
  },
  {
    image: projects[1].image,
    alt: projects[1].name,
    code: "Project 02",
    title: "Onewa Africa",
    detail: "Plataforma ONG",
  },
  {
    image: projects[2].image,
    alt: projects[2].name,
    code: "Project 03",
    title: "Fubex",
    detail: "Portal de bolsas",
  },
  {
    image: projects[3].image,
    alt: projects[3].name,
    code: "Project 04",
    title: "Vambazar",
    detail: "App de mobilidade",
  },
];

const ProjectCard = ({
  name,
  description,
  tags,
  image,
  source_code_link,
  live_project_link,
  animate,
}) => {
  return (
    <motion.div variants={animate}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt="project_image"
            className="w-full h-full object-cover rounded-2xl"
          />

          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <div
              onClick={() => window.open(source_code_link, "_blank")}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer transition-all duration-300 hover:shadow-[0_0_10px_rgba(128,0,128,0.7)]"
            >
              <img
                src={github}
                alt="source code"
                className="w-1/2 h-1/2 object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <p key={index} className={`text-[14px] ${tag.color}`}>
              #{tag.name}
            </p>
          ))}
        </div>

        {live_project_link && (
          <a href={live_project_link} target="_blank" rel="noopener noreferrer">
            <button className="mt-3 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-md font-medium transition-all duration-300 hover:shadow-[0_0_10px_rgba(128,0,128,0.7)]">
              Live Project
            </button>
          </a>
        )}
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" }); // Adjust amount as needed
  const mainControls = useAnimation();
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setSelected(null);
      }
    };
    document.addEventListener("keydown", onKey, true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  const selectedProject = selected === null ? null : projects[selected];

  return (
    <section ref={ref}>
      <motion.div
        initial="hidden"
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <h3 className={`${styles.sectionSubText} text-center`}>
          Innovative Creations
        </h3>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <h3 className={`${styles.sectionHeadText} text-center`}>Projects.</h3>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: 24 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.15 } },
        }}
        className="mt-10 mb-14 overflow-hidden rounded-3xl border border-white/10 shadow-card"
      >
        <FrostedFolderLookbook
          title="Projetos"
          subtitle="Portfólio selecionado"
          line="Mário Fernandes · 2026"
          footer="Arquivo de projetos"
          wordmark="Mário"
          openLabel="Abrir projetos"
          closeLabel="Fechar projetos"
          tint="#915eff"
          paper="#f3f5fb"
          background="#050816"
          sheets={projectSheets}
          onSheetSelect={(index) => setSelected(index)}
          height="clamp(560px, 78vh, 760px)"
        />
      </motion.div>

      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.name}
          >
            <div
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Fechar projeto"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-tertiary text-xl text-white transition-all duration-300 hover:border-[#915eff] hover:shadow-[0_0_14px_rgba(145,94,255,0.8)] sm:right-6 sm:top-6"
            >
              ✕
            </button>
            <div className="relative z-10 flex w-full justify-center px-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full max-w-[400px]"
              >
                <ProjectCard {...selectedProject} />
              </motion.div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
};

export default SectionWrapper(Works, "projects");
