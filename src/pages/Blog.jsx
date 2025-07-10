// src/pages/Blog.jsx

import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { CalendarDays, FileText, GraduationCap } from "lucide-react";
import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { blogPosts } from "../data/blogPosts"; // ✅ ĐÚNG FILE

const timelineEvents = [
  {
    id: 1,
    title: "Sinh viên ĐH Duy Tân",
    date: "2022 - Nay",
    desc: "Học chuyên ngành Kỹ thuật Phần mềm, tập trung Frontend, ReactJS & NodeJS.",
  },
  {
    id: 2,
    title: "Tự học Lập trình Web",
    date: "2021 - 2022",
    desc: "Tự học HTML, CSS, JavaScript, Bootstrap, xây dựng các dự án đầu tay.",
  },
  {
    id: 3,
    title: "Tốt nghiệp THPT",
    date: "2021",
    desc: "Hoàn thành chương trình phổ thông và bắt đầu định hướng ngành Công nghệ Thông tin.",
  },
];

const Blog = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#0b0f19] text-white">
      <Header />

      <main className="flex-grow px-6 py-20 max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">My Blog</h1>

        <h2 className="text-3xl font-bold mb-8 text-center">My Education Timeline</h2>

        <VerticalTimeline>
          {timelineEvents.map((event) => (
            <VerticalTimelineElement
              key={event.id}
              contentStyle={{
                background: "#111827",
                color: "#fff",
                borderTop: "4px solid #22c55e",
              }}
              contentArrowStyle={{ borderRight: "7px solid  #111827" }}
              date={event.date}
              iconStyle={{ background: "#22c55e", color: "#fff" }}
              icon={<GraduationCap />}
            >
              <h3 className="text-xl font-semibold">{event.title}</h3>
              <p className="text-gray-300">{event.desc}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>

        <h2 className="text-3xl font-bold mt-16 mb-8 text-center">Blog Posts</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#111827] rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden flex flex-col border border-green-600/20 hover:border-green-600"
            >
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-semibold mb-2 flex items-center gap-2">
                  <FileText size={20} /> {post.title}
                </h2>
                <div className="flex items-center text-sm text-gray-400 mb-4 gap-2">
                  <CalendarDays size={16} /> {post.date}
                </div>
                <p className="text-gray-300 flex-grow">{post.excerpt}</p>
                <Link
                  to={`/blog/${post.id}`}
                  className="mt-4 inline-block bg-green-600 hover:bg-green-700 transition text-white py-2 px-4 rounded"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
