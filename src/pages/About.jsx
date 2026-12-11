
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { CTA } from "../components";
import {
  experiences,
  skills,
  achievements,
  certifications,
} from "../constants";

import "react-vertical-timeline-component/style.min.css";

const About = () => {
  return (
    <section className="max-container">
      {/* Introduction */}
      <h1 className="head-text">
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Tony Kumar Bhardwaj
        </span>{" "}
        👋
      </h1>

      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          Highly motivated Computer Science & Engineering student with a
          strong foundation in Full-Stack Development and Artificial
          Intelligence & Machine Learning (AI/ML). Passionate about building
          scalable web applications, intelligent systems, and innovative
          technology solutions. Experienced in developing real-world projects
          with a focus on problem-solving, clean code, and practical
          implementation. Possess strong leadership, teamwork, and analytical
          skills, with a continuous drive to learn and explore emerging
          technologies.
        </p>
      </div>

      {/* Skills */}
      <div className="py-10 flex flex-col">
        <h3 className="subhead-text">My Skills</h3>

        <div className="mt-16 flex flex-wrap items-start gap-12">
          {skills.map((skill) => (
            <div
              className="flex w-20 shrink-0 flex-col items-center"
              key={skill.name}
            >
              <div className="block-container w-20 h-20">
                <div className="btn-back rounded-xl" />

                <div className="btn-front rounded-xl flex justify-center items-center">
                  <img
                    src={skill.imageUrl}
                    alt={skill.name}
                    title={skill.name}
                    className="w-1/2 h-1/2 object-contain"
                    loading="lazy"
                  />
                </div>
              </div>

              <p className="mt-3 text-sm font-medium text-slate-700 text-center">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience & Achievements */}
      <div className="py-16">
        <h3 className="subhead-text">Experience & Achievements</h3>

        <div className="mt-12 flex">
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date || ""}
                iconStyle={{ background: experience.iconBg }}
                icon={
                  <div className="flex justify-center items-center w-full h-full">
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className="w-[60%] h-[60%] object-contain"
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: experience.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className="text-black text-xl font-poppins font-semibold">
                    {experience.title}
                  </h3>

                  <p
                    className="text-black-500 font-medium text-base"
                    style={{ margin: 0 }}
                  >
                    {experience.company_name}
                  </p>
                </div>

                {experience.points?.length > 0 && (
                  <ul className="my-5 list-disc ml-5 space-y-2">
                    {experience.points.map((point, index) => (
                      <li
                        key={`experience-point-${index}`}
                        className="text-black-500/50 font-normal pl-1 text-sm"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>

        {/* Achievements */}
        <h3 className="text-2xl font-semibold mt-12">
          Achievements
        </h3>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-5 flex items-center gap-3"
            >
              <span className="text-2xl">🏆</span>
              <p className="text-slate-700 font-medium">
                {achievement}
              </p>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* Certifications & Programs */}
      <div className="py-16">
        <h3 className="subhead-text">Certifications & Programs</h3>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((certification, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 border-l-4 border-blue-400"
            >
              <h4 className="text-lg font-semibold text-slate-800">
                {certification.name}
              </h4>

              {certification.provider && (
                <p className="mt-2 text-slate-500">
                  {certification.provider}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* Contact CTA */}
      <CTA />
    </section>
  );
};

export default About;
