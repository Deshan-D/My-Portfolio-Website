import { useState } from 'react';
import { FaLinkedin, FaGithub, FaMedium, FaEnvelope, FaFigma, FaPalette, FaTrello, FaDownload, FaEye, FaChevronDown } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { DiIntellij } from 'react-icons/di';
import { SiPostman } from 'react-icons/si';

const Hero = () => {
  const [showViewDropdown, setShowViewDropdown] = useState(false);
  const [showDownloadDropdown, setShowDownloadDropdown] = useState(false);
  
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-white shadow-sm rounded-xl mx-4 mt-6">
      
      <div className="md:w-1/2">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
          I'm Deshan. Crafting Digital <br/> Experiences with Purpose.
        </h1>
        
        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-3">About Me</h2>
        <p className="text-slate-600 leading-relaxed mb-6 text-lg">
          I am a professional UI/UX Designer and Frontend Developer. I specialize in taking complex problems and turning them into beautiful, user-friendly digital experiences.
        </p>

        {/* CV Buttons (View & Download Dropdowns) */}
        <div className="flex flex-wrap gap-4 mb-10">
          
          {/* VIEW CV Dropdown Container */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowViewDropdown(!showViewDropdown);
                setShowDownloadDropdown(false);
              }}
              className="bg-teal-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-teal-700 transition shadow-md flex items-center gap-2"
            >
              <FaEye className="text-xl" /> VIEW CV <FaChevronDown className="text-sm ml-1" />
            </button>

            {/* View CV - Dropdown Menu */}
            {showViewDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-10">
                <a 
                  href={`${baseUrl}UI UX CV.pdf`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition border-b border-slate-100"
                  onClick={() => setShowViewDropdown(false)}
                >
                  UI/UX Design CV
                </a>
                <a 
                  href={`${baseUrl}22CIS0262_Web developer CV.pdf`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  onClick={() => setShowViewDropdown(false)}
                >
                  Web Developer CV
                </a>
                <a 
                  href={`${baseUrl}22CIS0262_Full stack CV.pdf`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  onClick={() => setShowViewDropdown(false)}
                >
                  Full Stack Developer CV
                </a>
                <a 
                  href={`${baseUrl}22CIS0262_QA CV.pdf`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  onClick={() => setShowViewDropdown(false)}
                >
                  QA CV
                </a>
              </div>
            )}
          </div>

          {/* DOWNLOAD CV Dropdown Container */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowDownloadDropdown(!showDownloadDropdown);
                setShowViewDropdown(false);
              }}
              className="border-2 border-slate-900 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition shadow-md flex items-center gap-2"
            >
              <FaDownload className="text-xl" /> DOWNLOAD CV <FaChevronDown className="text-sm ml-1" />
            </button>

            {/* Download CV - Dropdown Menu */}
            {showDownloadDropdown && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-10">
                <a 
                  href={`${baseUrl}UI UX CV.pdf`} 
                  download="Deshan_UIUX_CV.pdf" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition border-b border-slate-100"
                  onClick={() => setShowDownloadDropdown(false)}
                >
                  UI/UX Design CV
                </a>
                <a 
                  href={`${baseUrl}22CIS0262_Web developer CV.pdf`} 
                  download="Deshan_WebDeveloper_CV.pdf" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  onClick={() => setShowDownloadDropdown(false)}
                >
                  Web Developer CV
                </a>
                <a 
                  href={`${baseUrl}22CIS0262_Full stack CV.pdf`} 
                  download="Deshan_FullstackDeveloper_CV.pdf" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  onClick={() => setShowDownloadDropdown(false)}
                >
                  Full Stack Developer CV
                </a>
                <a 
                  href={`${baseUrl}22CIS0262_QA CV.pdf`} 
                  download="Deshan_QA_CV.pdf" 
                  className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition"
                  onClick={() => setShowDownloadDropdown(false)}
                >
                  QA CV
                </a>
              </div>
            )}
          </div>

        </div>
        
        {/* Tools & Skills */}
        <div className="mb-10">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Tools I Use</h3>
          <div className="flex flex-wrap gap-5 text-4xl">
            <FaFigma className="text-[#F24E1E] hover:scale-110 transition-transform cursor-pointer" title="Figma" />
            <FaPalette className="text-[#00C4CC] hover:scale-110 transition-transform cursor-pointer" title="Canva" />
            <FaTrello className="text-[#0079BF] hover:scale-110 transition-transform cursor-pointer" title="Trello" />
            <VscVscode className="text-[#007ACC] hover:scale-110 transition-transform cursor-pointer" title="VS Code" />
            <DiIntellij className="text-[#FE315D] hover:scale-110 transition-transform cursor-pointer" title="IntelliJ IDEA" />
            <SiPostman className="text-[#FF6C37] hover:scale-110 transition-transform cursor-pointer" title="Postman" />
            <FaGithub className="text-slate-800 hover:scale-110 transition-transform cursor-pointer" title="GitHub" />
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Let's Connect</h3>
          <p className="text-sm text-slate-500 mb-4 uppercase tracking-wider font-semibold">Reach out & view my work</p>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/deshan-disanayaka-038baa288/" className="bg-[#0077b5] text-white p-3 rounded-xl text-3xl hover:bg-blue-700 transition shadow-md" title="LinkedIn">
              <FaLinkedin />
            </a>
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=deshanpavithra21@gmail.com&su=Contact+from+Portfolio+Website" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#EA4335] text-white p-3 rounded-xl text-3xl hover:bg-red-600 transition shadow-md" 
              title="Send an Email via Gmail"
            >
              <FaEnvelope />
            </a>
            <a href="https://medium.com/@deshanpavithra921" className="bg-black text-white p-3 rounded-xl text-3xl hover:bg-gray-800 transition shadow-md" title="Medium">
              <FaMedium />
            </a>
          </div>
        </div>
      </div>

      <div className="md:w-5/12 mt-12 md:mt-0 flex justify-center">
        <div className="w-80 h-96 bg-slate-200 rounded-3xl overflow-hidden shadow-xl border-8 border-white">
          <img 
            src={`${baseUrl}profile.png`} 
            alt="Deshan" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

    </section>
  );
};

export default Hero;