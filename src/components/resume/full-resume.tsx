import Image from "next/image";
import { fullResume } from "./resumeData.full";

const mediaBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="resume-section-title">
      <span className="resume-section-badge">{children}</span>
      <span className="resume-section-line" />
    </div>
  );
}

function EntryHead({
  left,
  middle,
  right,
}: {
  left: string;
  middle: React.ReactNode;
  right: string;
}) {
  return (
    <div className="resume-entry-head">
      <span>{left}</span>
      <span className="resume-entry-mid">{middle}</span>
      <span className="resume-entry-right">{right}</span>
    </div>
  );
}

export function FullResume() {
  return (
    <article className="full-resume">
      <section>
        <SectionTitle>基本信息</SectionTitle>
        <div className="resume-basic">
          <div className="resume-basic-grid">
            <div>
              <span className="resume-label">姓　　名：</span>
              {fullResume.basic.name}
            </div>
            <div>
              <span className="resume-label">求职岗位：</span>
              {fullResume.basic.role}
            </div>
            <div>
              <span className="resume-label">工作年限：</span>
              {fullResume.basic.experience}
            </div>
            <div>
              <span className="resume-label">学　　历：</span>
              {fullResume.basic.degree}
            </div>
            <div>
              <span className="resume-label">联系电话：</span>
              {fullResume.basic.phone}
            </div>
            <div>
              <span className="resume-label">邮　　箱：</span>
              {fullResume.basic.email}
            </div>
          </div>
          <div className="resume-photo">
            <Image
              src={`${mediaBasePath}${fullResume.basic.photo}`}
              alt={fullResume.basic.name}
              width={150}
              height={210}
            />
          </div>
        </div>
      </section>

      <section className="resume-section">
        <SectionTitle>教育背景</SectionTitle>
        <div className="resume-stack">
          {fullResume.education.map((edu) => (
            <div key={edu.school} className="resume-entry">
              <EntryHead
                left={edu.range}
                middle={
                  <>
                    {edu.school}
                    {edu.badge && (
                      <span className="resume-tag">{edu.badge}</span>
                    )}
                  </>
                }
                right={`${edu.major}（${edu.degree}）`}
              />
              {edu.note && (
                <p className="resume-note">重要经历：{edu.note}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <SectionTitle>个人优势</SectionTitle>
        <p className="resume-summary">{fullResume.summary}</p>
      </section>

      <section className="resume-section">
        <SectionTitle>技术栈</SectionTitle>
        <ul className="resume-list">
          {fullResume.skills.map((skill) => (
            <li key={skill.name}>
              <strong>{skill.name}：</strong>
              {skill.desc}
            </li>
          ))}
        </ul>
      </section>

      <section className="resume-section">
        <SectionTitle>工作经历</SectionTitle>
        <div className="resume-stack">
          {fullResume.jobs.map((job) => (
            <div key={job.company} className="resume-entry">
              <EntryHead
                left={job.range}
                middle={job.company}
                right={job.role}
              />
              <ul className="resume-list">
                {job.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section">
        <SectionTitle>项目经历</SectionTitle>
        <div className="resume-stack">
          {fullResume.projects.map((project) => (
            <div key={project.title} className="resume-entry">
              <EntryHead
                left={project.range ?? ""}
                middle={project.title}
                right={project.role}
              />
              <p className="resume-intro">{project.intro}</p>
              <p className="resume-tech">
                <strong>技术栈：</strong>
                {project.techStack}
              </p>
              <ul className="resume-list">
                {project.achievements.map((item, index) => (
                  <li key={index}>
                    {item.title ? (
                      <>
                        <strong>{item.title}：</strong>
                        {item.desc}
                      </>
                    ) : (
                      item.desc
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
