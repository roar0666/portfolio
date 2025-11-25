import React from 'react';

const ExperienceSec = () => {
    const experiences = [
  {
    year: "Apr 2022 - Apr 2023",
    title: "Junior UI Developer",
    company: "Enpointe IO",
    type: "Fulltime",
    description:
      "Worked on UI development across multiple projects, implementing modern interfaces and improving user experience.",
  },
  {
    year: "Apr 2023 - Apr 2024",
    title: "Frontend Developer",
    company: "Enpointe IO",
    type: "Fulltime",
    description:
      "Developed responsive and scalable frontend components while collaborating with product, design, and backend teams.",
  },
  {
    year: "Apr 2024 - 2025",
    title: "Senior Frontend Developer",
    company: "Enpointe IO",
    type: "Fulltime",
    description:
      "Led frontend architecture improvements, optimized performance, and mentored junior developers.",
  },
  {
    year: "Apr 2025 - Present",
    title: "Fullstack Developer",
    company: "Enpointe IO",
    type: "Fulltime",
    description:
      "Building full-stack features using React, Next.js, Node.js, and PostgreSQL, while enhancing system scalability and performance.",
  },
];


    return (
        <section>
            <div className="py-16 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16">
                        <h2>Experience</h2>
                        <p className="text-xl text-primary">( 02 )</p>
                    </div>

                    <div className="space-y-7 md:space-y-12">
                        {experiences.map((exp, index) => (
                            <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative">
                                <div className="">
                                    <h3 className="font-bold mb-2 text-black">{exp.year}</h3>
                                    <h4 className="text-lg font-normal">{exp.title}</h4>
                                </div>

                                <div className=" relative">
                                    {index < experiences.length && (
                                        <div className={`absolute left-0 top-3 w-px ${index < experiences.length - 1 ? 'h-40' : 'h-30'} bg-softGray`}></div>
                                    )}

                                    <div className="no-print absolute left-0 top-0 transform -translate-x-1/2">
                                        <div className={`no-print w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${index === 1 ? 'border-primary' : 'border-black'
                                            }`}>
                                            {index === 1 && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-4 lg:pl-7">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xl text-black font-normal">{exp.company}</span>
                                        </div>
                                        <p className="text-base font-normal">{exp.type}</p>
                                    </div>
                                </div>

                                <div className="pl-8 sm:pl-0">
                                    <p className="leading-relaxed text-base">{exp.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSec;