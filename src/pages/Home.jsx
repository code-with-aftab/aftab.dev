import { Button } from "@/components/ui/button";
import React from "react";
import { blogs, techBlogs, deepDiveGroup1 } from "./content.js";
import { Link } from "react-router-dom";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";

const Home = () => {
  return (
    <div className="text-foreground flex flex-col justify-center px-1">

      {/* Hero Section */}
      <section className="flex items-center">
        <div>
          <h1 className="md:text-[2.7rem] text-[2.2rem] text-accent font-bold">
            Hey, I'm Aftab!
          </h1>

          <p className="mt-4 text-[17px]">
            I work at the intersection of UI/UX design and technical content creation,
            crafting visually structured, user-focused digital experiences.
            <br /><br />
            With a strong understanding of layout, readability, and engagement,
            I design clean UI-based educational carousels, write structured tech blogs,
            and create professional social media content.
          </p>

          <div className="mt-8 gap-4 flex">
            <Link to={"/me"}>
              <Button size={"xl"} variant={"secondary"}>
                About me
              </Button>
            </Link>
            <Link to={"/newsletter"}>
              <Button size={"xl"} variant={"secondary"}>
                Newsletter
              </Button>
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center w-full h-full">
          <img src="/image.png" className="md:h-44 h-44 lg:h-52" alt="" />
        </div>
      </section>

      {/* Notes Section */}
      <section className="mt-10">
        <h2 className="text-[32px] text-accent font-semibold">Notes</h2>
        <p className="mt-2 text-[16px]">
          Thoughts, insights, creative ideas, and reflections.
        </p>

        <div className="mt-8 flex flex-col gap-0">
          {blogs.slice(0, 3).map((blog) => (
            <Link key={blog.id} to={`/blog/${blog.slug}`}>
              <div className="hover:bg-muted px-3 flex flex-col justify-center shadow-sm rounded-3xl cursor-pointer">
                <span className="text-primary-foreground font-semibold text-[16px] mt-4">
                  {blog.title}
                </span>
                <p className="mb-4">{blog.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Blogs Section */}
      <section className="mt-10">
        <h2 className="text-[32px] text-accent font-semibold">
          Technical Blogs
        </h2>
        <p className="mt-2 text-[16px]">
          Structured design insights and UX breakdowns.
        </p>

        <div className="mt-8 flex flex-col gap-0">
          {techBlogs.slice(0, 3).map((blog) => (
            <Link key={blog.id} to={`/tech/${blog.slug}`}>
              <div className="hover:bg-muted px-3 flex flex-col justify-center shadow-sm rounded-3xl cursor-pointer">
                <span className="text-primary-foreground font-semibold text-[16px] mt-4">
                  {blog.title}
                </span>
                <p className="mb-4">{blog.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Deep Dives */}
      <section className="mt-10">
        <h2 className="text-[32px] text-accent font-semibold">Deep Dives</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          {deepDiveGroup1.map((blog) => (
            <Link key={blog.id} to={`/deep-dive/${blog.slug}`}>
              <div className="hover:bg-muted px-3 shadow-sm rounded-md bg-secondary border border-gray-700 cursor-pointer">
                <div className="flex items-center gap-3 mt-4">
                  <img src={blog.img} className="h-8" alt="" />
                  <span className="font-semibold text-[16px]">
                    {blog.title}
                  </span>
                </div>
                <p className="mb-4">{blog.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= GALLERY SECTION ================= */}
      <section className="mt-20">
        <h2 className="text-[32px] text-accent font-semibold mb-8">
          Gallery
        </h2>

        <DraggableCardContainer className="relative flex min-h-[650px] w-full items-center justify-center overflow-hidden">

          {[
            {
              title: "LinkedIn Carousel Design",
              image: "/gallery1.jpeg",
              className: "absolute top-10 left-[15%] rotate-[-6deg]",
            },
            {
              title: "Mobile App UI Concept",
              image: "/gallery2.jpeg",
              className: "absolute top-40 left-[35%] rotate-[8deg]",
            },
            {
              title: "Dashboard UI Layout",
              image: "/gallery3.jpeg",
              className: "absolute top-20 right-[20%] rotate-[4deg]",
            },
            {
              title: "Landing Page Design",
              image: "/gallery4.jpeg",
              className: "absolute top-60 left-[25%] rotate-[-8deg]",
            },
            {
              title: "Me",
              image: "/aftab2.jpeg",
              className: "absolute top-32 right-[35%] rotate-[10deg]",
            },
            {
              title: "E-commerce UI Concept",
              image: "/gallery6.jpeg",
              className: "absolute top-48 left-[45%] rotate-[-4deg]",
            },
            {
              title: "E-commerce UI Concept",
              image: "/gallery7.jpeg",
              className: "absolute top-48 left-[45%] rotate-[-4deg]",
            },
            {
              title: "E-commerce UI Concept",
              image: "/gallery8.jpeg",
              className: "absolute top-48 left-[45%] rotate-[-4deg]",
            },
          ].map((item, index) => (
            <DraggableCardBody
              key={index}
              className={`${item.className}
                bg-white dark:bg-zinc-900
                border border-gray-200 dark:border-zinc-700
                shadow-xl dark:shadow-black/40
                rounded-xl p-3
                transition-all duration-300`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="pointer-events-none relative z-10 h-72 w-72 object-cover rounded-lg"
              />
              <h3 className="mt-4 text-center text-lg font-semibold text-gray-800 dark:text-gray-200">
                {item.title}
              </h3>
            </DraggableCardBody>
          ))}

        </DraggableCardContainer>
      </section>

    </div>
  );
};

export default Home;
