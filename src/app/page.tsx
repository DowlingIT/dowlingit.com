import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <header className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white py-8 text-center">
        <div className="container mx-auto px-5">
          <div className="logo mb-2">
            <Image
              src="/DIT%20logo%202025inverted_v2.png"
              alt="Dowling IT Logo"
              width={100}
              height={100}
              className="mx-auto mb-2 mt-6"
              priority
            />
          </div>
          <div className="text-2xl font-bold mb-2">Enterprise Software Development & Consulting</div>
          <p className="mb-4">Expert full-stack development, cloud architecture, and technical leadership for modern enterprises</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <Link href="#services" className="btn bg-blue-700 text-white px-6 py-3 rounded font-bold hover:bg-blue-900 transition">Available for Projects</Link>
            <Link href="#about" className="btn border-2 border-white text-white px-6 py-3 rounded font-bold hover:bg-white hover:text-blue-900 transition">Learn More</Link>
          </div>
        </div>
      </header>

      <main className="py-12">
        <div className="container mx-auto px-5">
          <section id="services" className="bg-white rounded-lg shadow p-8 mb-12">
            <h2 className="text-3xl font-bold text-[#2c3e50] border-b-4 border-[#3498db] pb-2 mb-6">Professional Software Development Services</h2>
            <p className="mb-6">Expert software development and technology consulting services for modern enterprises, with specialized expertise in laboratory operations and complex technical requirements.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="service-card bg-[#f8f9fa] p-6 rounded border-l-4 border-[#3498db]">
                <h3 className="text-xl font-bold text-[#2c3e50] mb-2">Enterprise Software Development</h3>
                <p>Full-stack web applications using modern technologies including C#/.NET, Node.js, GraphQL, RESTful APIs and more. Expertise in scalable architecture, cloud platforms, and enterprise integration.</p>
              </div>
              <div className="service-card bg-[#f8f9fa] p-6 rounded border-l-4 border-[#3498db]">
                <h3 className="text-xl font-bold text-[#2c3e50] mb-2">Cloud Architecture & Technical Leadership</h3>
                <p>AWS cloud infrastructure, system design, legacy modernization, API development, and database optimization for complex enterprise environments.</p>
              </div>
              <div className="service-card bg-[#f8f9fa] p-6 rounded border-l-4 border-[#3498db]">
                <h3 className="text-xl font-bold text-[#2c3e50] mb-2">Scientific & Laboratory Software</h3>
                <p>LIMS development, laboratory automation, analytical data management, and software solutions capable of supporting regulated environments.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-8">
              {['C#/.NET','Node.js','Typescript','GraphQL / REST','Docker','AWS','SQL Server','PostgreSQL','TypeScript','OAuth 2','SAML','NHibernate','Entity Framework','sequelize'].map((tech) => (
                <span key={tech} className="bg-[#3498db] text-white px-3 py-1 rounded-full text-sm">{tech}</span>
              ))}
            </div>
          </section>

          <div className="bg-gradient-to-r from-[#f39c12] to-[#e67e22] text-white rounded-lg p-8 text-center mb-12">
            <h3 className="text-2xl font-bold mb-2">🚀 Coming: Educational Technology Innovation</h3>
            <p>We're developing innovative educational technology solutions, starting with an interactive chromatography simulator for laboratory sciences. Expanding into comprehensive educational platforms that transform how students and professionals learn complex technical subjects.</p>
          </div>

          <section id="about" className="bg-white rounded-lg shadow p-8 mb-12">
            <h2 className="text-3xl font-bold text-[#2c3e50] border-b-4 border-[#3498db] pb-2 mb-6">About Dowling IT</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div>
                <h3 className="font-bold text-lg mb-2">Enterprise Software Development Excellence</h3>
                <p>Dowling IT delivers enterprise software solutions with a focus on scalable architecture, modern development practices, and technical leadership. Founded in 2008, we specialize in building mission-critical systems for organizations requiring robust, compliant software solutions.</p>
                <h3 className="font-bold text-lg mt-6 mb-2">The Difference</h3>
                <p>Deep enterprise software expertise combined with domain knowledge in laboratory operations provide exceptional value for complex technical projects requiring coding excellence, industry understanding and effective communication.</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Recent Achievements</h3>
                <ul className="list-disc ml-6 mb-4">
                  <li>Led complete AWS cloud infrastructure migration</li>
                  <li>Architected SciCloud dockerized platform for enterprise applications</li>
                  <li>Implemented GraphQL APIs for complex enterprise systems</li>
                  <li>Modernized legacy date/time handling to UTC while maintaining backwards compatibility across diverse client customizations</li>
                  <li>Designed and delivered NIST 800-53 compliant security framework</li>
                  <li>Managed development teams and technology strategy for growing organizations</li>
                </ul>
                <h3 className="font-bold text-lg mb-2">Industry Experience</h3>
                <p>Proven track record with enterprises across multiple sectors including healthcare, government, and specialized industries mission-critical reliability.</p>
              </div>
            </div>
          </section>

          <section id="vision" className="bg-white rounded-lg shadow p-8 mb-12">
            <h2 className="text-3xl font-bold text-[#2c3e50] border-b-4 border-[#3498db] pb-2 mb-6">Strategic Vision</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div>
                <h3 className="font-bold text-lg mb-2">Short-Term: Enterprise Consulting</h3>
                <p>Currently available for selective software development contracts, focusing on enterprise applications, cloud architecture, and technical leadership roles. Well rounded technical expertise, Specializing in modern web technologies and scalable systems solutions.</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Long-Term: Platform Development</h3>
                <p>Developing ChromSim, an advanced chromatography simulation platform serving both industry professionals and educational markets. The platform provides method development tools, troubleshooting capabilities, and training resources. Educational technology applications will leverage the ChromSim API to create comprehensive learning experiences for students and professionals.</p>
              </div>
            </div>
          </section>

          <section id="experience" className="bg-white rounded-lg shadow p-8 mb-12">
            <h2 className="text-3xl font-bold text-[#2c3e50] border-b-4 border-[#3498db] pb-2 mb-6">Jeremy Dowling - Senior Software Developer & Technical Architect</h2>
            <div className="flex flex-col md:flex-row gap-8 items-start mb-6">
              <div className="flex-1">
                <p className="font-bold">Jeremy Dowling, Founder & Principal Consultant</p>
                <p>Senior Software Developer and Technical Architect with extensive experience building and leading enterprise software development and technology initiatives.</p>
                <h3 className="font-bold text-lg mt-6 mb-2">Key Qualifications</h3>
                <ul className="list-disc ml-6 mb-4">
                  <li><strong>Experience:</strong> 15+ years enterprise software development, CTO/ISO/Technical Leadership roles</li>
                  <li><strong>Education:</strong> Bachelor of Science in Chemistry, Cum Laude - Binghamton University</li>
                  <li><strong>Publications:</strong> Multiple technical publications and industry presentations</li>
                  <li><strong>Specializations:</strong> Enterprise architecture, cloud platforms, regulatory compliance, domain expertise</li>
                </ul>
              </div>
              <div className="flex-shrink-0">
                <Image
                  src="/jeremy_headshot.jpg"
                  alt="Jeremy Dowling - Principal Consultant"
                  width={180}
                  height={200}
                  className="rounded shadow"
                />
              </div>
            </div>
            <div className="mt-6">
              <Link href="https://linkedin.com/in/jeremy-dowling-8ab7579/" target="_blank" className="btn bg-blue-700 text-white px-6 py-3 rounded font-bold hover:bg-blue-900 transition">View Full LinkedIn Profile</Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-[#2c3e50] text-white text-center py-8">
        <div className="container mx-auto px-5">
          <div className="mb-4">
            <p className="font-bold">Ready to discuss your project?</p>
            <p>Connect with me on LinkedIn to get started:</p>
            <p className="mt-4">
              <Link href="https://linkedin.com/in/jeremy-dowling-8ab7579/" target="_blank" className="btn bg-blue-700 text-white px-6 py-3 rounded font-bold hover:bg-blue-900 transition">Contact via LinkedIn</Link>
            </p>
          </div>
          <p className="opacity-80 mt-4">&copy; 2025 Dowling IT, Inc. | Upstate New York | Available for Remote Consulting Engagements</p>
        </div>
      </footer>
    </>
  );
}
