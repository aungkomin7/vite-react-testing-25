import React, { useState } from "react";

const ActiveTab = () => {
  const [active, setActive] = useState("google");

  const jobs = {
    google: {
      title: "Frontend Developer",
      company: "Google",
      desc: "Responsible for building fast, scalable UI interfaces using React, TypeScript, and modern web APIs.",
    },
    amazon: {
      title: "Full Stack Engineer",
      company: "Amazon",
      desc: "Develop end-to-end features, optimize cloud services, and create seamless user experiences.",
    },
    meta: {
      title: "UI/UX Engineer",
      company: "Meta",
      desc: "Design and develop user-centric interfaces focusing on accessibility and performance.",
    },
    netflix: {
      title: "JavaScript Developer",
      company: "Netflix",
      desc: "Build high-performance UI components for millions of users worldwide.",
    },
  };

  return (
    <div className="border grid grid-cols-3 p-5 gap-5 bg-gray-50">
      {/* LEFT SIDEBAR */}
      <div className="col-span-1 flex flex-col gap-3">
        <button
          onClick={() => setActive("google")}
          className={`border p-3 rounded-lg text-left ${
            active === "google" ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          Google
        </button>

        <button
          onClick={() => setActive("amazon")}
          className={`border p-3 rounded-lg text-left ${
            active === "amazon" ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          Amazon
        </button>

        <button
          onClick={() => setActive("meta")}
          className={`border p-3 rounded-lg text-left ${
            active === "meta" ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          Meta
        </button>

        <button
          onClick={() => setActive("netflix")}
          className={`border p-3 rounded-lg text-left ${
            active === "netflix" ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          Netflix
        </button>
      </div>

      {/* RIGHT CONTENT */}
      <div className="col-span-2 bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-2">{jobs[active].title}</h1>
        <h2 className="text-lg font-semibold text-gray-600 mb-4">
          {jobs[active].company}
        </h2>
        <p className="text-gray-700">{jobs[active].desc}</p>
      </div>
    </div>
  );
};

export default ActiveTab;
