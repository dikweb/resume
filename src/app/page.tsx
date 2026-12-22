import { FullResume } from "@/components/resume/full-resume";

export const metadata = {
  title: "丁凯 · 简历",
};

export default function HomePage() {
  return (
    <div className="resume-root min-h-svh">
      <FullResume />
    </div>
  );
}
