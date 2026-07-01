import CourseHero from "../../components/course/CourseHero";
import CourseOverview from "../../components/course/CourseOverview";
import CourseTech from "../../components/course/CourseTech";
import CourseCurriculum from "../../components/course/CourseCurriculum";
import CourseProjects from "../../components/course/CourseProjects";
import CourseCareer from "../../components/course/CourseCareer";
import CourseFAQ from "../../components/course/CourseFAQ";
import CourseCTA from "../../components/course/CourseCTA";

function FullStack() {
  return (
    <main className="bg-white">

      <CourseHero
        title="Full Stack Development"
        subtitle="Master HTML, CSS, JavaScript, React, Next.js, Node.js, Express.js, MongoDB, APIs and build industry-level projects with 100% practical training, interview preparation and placement assistance."
        duration="6 Months"
        mode="Offline + Online"
        image="/Images/courses/fullstack-banner.jpg"
      />

      <CourseOverview />

      <CourseTech />

      <CourseCurriculum />

      <CourseProjects />

      <CourseCareer />

      <CourseFAQ />

      <CourseCTA />

    </main>
  );
}

export default FullStack;