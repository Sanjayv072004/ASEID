import React, { useState, useEffect } from 'react';
import Ferrofluid from './components/Ferrofluid';

const questionsData = [
  {
    num: "01",
    theme: "Career & Experience",
    question: "Name, Designation and Current Organization of the company?",
    answer: "Mohammed Farhan, Software Engineer, VSM Software Private Limited.",
    signal: "VSM Software Private Limited"
  },
  {
    num: "02",
    theme: "Motivation",
    question: "What is your experience in these years and in which all organizations?",
    answer: "4+ years of experience as a Software Engineer, specializing in React.js, JavaScript, TypeScript, and modern frontend technologies. He began his career at Unifo Private Limited as an SDE L1, moved to 3Five8 Technologies Private Limited, and currently works at VSM Software Private Limited, where he leads frontend architecture for cross-platform healthcare applications.",
    signal: "4+ Years Enterprise tenure"
  },
  {
    num: "03",
    theme: "Current Work",
    question: "What motivated you to pursue a career in IT, and how has your passion for the field evolved over time?",
    answer: "He explained that his interest in web and application technologies developed into a passion for the area. He is well-versed in React and React Native and is learning AWS cloud technologies to gain more expertise in the field since he is now interested in moving beyond frontend development.",
    signal: "Driven by app curiosity & cloud evolution"
  },
  {
    num: "04",
    theme: "React",
    question: "What is your work profile in this company?",
    answer: "At VSM Software, he works with web and app technologies and is currently developing a medical/healthcare-related application to track and report expenses, which is integral to the medicinal and pharmaceutical field, and this fits right into the kinds of technologies and cross-industry apps he is passionate about.",
    signal: "PWA systems in healthcare"
  },
  {
    num: "05",
    theme: "Critical Skills",
    question: "Why React JS specifically — what draws you to this technology?",
    answer: "He noted that React's biggest advantage is its speed and the fact that it is component-based, something he feels sets it apart from other frontend frameworks and libraries. The latter quality makes for a better organized codebase which is easier to scale, maintain and update - a necessity when it comes to building production grade PWAs which have to support hundreds of users.",
    signal: "Speed & scalable component patterns"
  },
  {
    num: "06",
    theme: "Certifications",
    question: "What are the most critical skills for an IT professional to possess, and how have you developed them?",
    answer: "● Adaptability: He feels that adaptability is one of the most essential qualities in IT, as there is always something new and changing – be it tools, technologies, or expectations. He has learned that being able to navigate through an agile environment is crucial to professional development.\n● Component-oriented thinking: He learns React, which is primarily focused on helping one develop component-oriented thinking, which is applicable not only in frontend development but also in other areas of software development.\n● Continuous upskilling: He thinks that continuous learning is fundamental to the development as a professional in IT, and this mindset is what allows one to keep doing what they enjoy for as long as possible.",
    signal: "Adaptability, components & upskilling"
  },
  {
    num: "07",
    theme: "Projects",
    question: "What is your view on certifications — do you recommend them, and how should someone approach them?",
    answer: "This was one of the topics that he discussed in detail. His point was that certifications should not be undertaken in bad faith, to simply add credentials to a resume, because a certificate will not provide any value if the underlying knowledge is not there. He suggested approaching them with genuine interest and allocating specific time to studying for them instead of trying to cram for the exams. Something that he himself confessed to doing in the early years of his career, when he did not take them seriously. Once he realized how they could support one’s understanding of the subject matter, from the practical applications down to the nuances of the theoretical underpinnings, he became much more serious about them. The actual advice that he gave to those just starting out was to consider getting at least one certification in either Windows, Linux or VMware, one cloud certification (either AWS or Microsoft Azure) and one programming language, with the caveat to actually practice using the acquired skills.",
    signal: "Seek knowledge over resume badges"
  },
  {
    num: "08",
    theme: "AI & Jobs",
    question: "What is your advice on projects — what kind of projects do you recommend building?",
    answer: "This was the second common theme that he emphasized. He also mentioned that one should not leave the work “on paper”, meaning that a project should not be solely theoretical, but should be worked out into a prototype or even a complete working model in order to test whether the underlying ideas and theories are any good. The professor advocated taking one’s work beyond the point where most of one’s colleagues would stop, e.g., using the finished product in one’s day-to-day life to the extent possible, since that is the ultimate proof of concept. He then proceeded to give examples from his own professional and academic experience, such as the real-time chat application and the microblogging clone that he had developed for the purpose of this class and which he used as examples during the lecture. By his own account, the working models of these products involved real-time communication features and user authentication, which in turn required designing and implementing their own proprietary solutions rather than relying on existing ones. In my own experience, I have learned that it is important to build a product that one would actually want to use for a long time to come. The same goes for my colleagues’ work; in his own professional practice, the professor advised picking projects that would allow one to demonstrate one’s knowledge of a certain technology to the point of being able to implement it, e.g., by building a web application with a full stack, including design, rather than use an existing one and simply put one’s own design on top of the existing code.",
    signal: "Reject paper ideas; launch working systems"
  },
  {
    num: "09",
    theme: "Networking",
    question: "Do you think AI will take away jobs in the IT industry?",
    answer: "He responded to this concern in detail, explaining that this is a common question with which he is often asked and which he answers most reasonably. For example, he said that, in his opinion, AI will not take away work but instead change the focus of engineers. He recommended considering AI as an instrument and developing the ability to work intelligently with what is given. He used the expression “AI-integrated activities” and advised his colleagues not to treat AI as an option or try to avoid using it. Instead, they should develop skills and competencies to build products that include AI. He noted that the engineers who will lose their jobs are those who do not want to scale themselves with the development of technology. Moreover, he returned to the topic of projects and certificates, advising not to stop at the level of theory but to accumulate practical skills and experience in specific AI applications. In doing so, one should treat one’s own intelligence as equal to that of AI, thus approaching the technology as an assistant rather than an enemy.",
    signal: "Augment skills; avoid automation obsolescence"
  },
  {
    num: "10",
    theme: "Career Advice",
    question: "How important is networking, and what role does LinkedIn play in a career?",
    answer: "Networking was another topic he repeated several times while discussing his experience. He says that cultivating one’s professional network and maintaining an updated LinkedIn profile is an integral part of the professional development in this industry. He added that unless one is already at the top of the hierarchy in the company, networking opportunities will most probably be vital for future advancement. He noted that it is sometimes difficult to tell how and when a particular acquaintance would help, but he had personally benefited from referrals and recommendations, as well as having “his name out there” in the industry. He also talked about LinkedIn maintenance, saying that actively using the platform and keeping it updated is important, as is engaging with the rest of the community (he has a number of groups he participates in, ranging from full-stack development to AI/ML and cloud certifications).",
    signal: "Compounding professional network referrals"
  },
  {
    num: "11",
    theme: "Freshers",
    question: "What career advice can you give to the freshers?",
    answer: "Bringing together several of the pieces of advice, his main suggestions to freshers were to make sure their certifications were focused on skills rather than the certificate itself, build out their projects in such a way that they were completely built out or at least had been launched somewhere, utilize AI as an augmentation to their work instead of seeing it as something that should be feared and circumvented, and to heavily network early on and within LinkedIn in particular as the value of that was compounded greatly over time. In addition, he briefly mentioned keeping a resume that focused on relevant technologies and was always being updated rather than something that was put together once during graduation and then never touched again.",
    signal: "Skills focus, working apps, network early"
  },
  {
    num: "12",
    theme: "Final Advice",
    question: "Any other tips or advice for students entering the IT industry?",
    answer: "In addition to the above ideas, he also highlighted a few more tips, which were more general and applicable to any path in one’s professional development. First of all, it is necessary to avoid the trap of chasing trends. It is better to choose a platform that one is going to master intensively (in the speaker’s case, React and related technologies) and explore its depths rather than learn several different things at once at a moderate level. It is also important not to burn out during the learning process, studying something consistently but not intensively, giving oneself time to rest, and being committed to the continuous acquisition of new skills. In addition, one should always be prepared for the fact that the technologies that seem eternal at the moment will be forgotten in a few decades, and therefore humility and openness to changes are crucial for IT specialists.",
    signal: "Avoid trend chasing; master a core platform"
  }
];

const takeawaysData = [
  {
    num: "01",
    title: "Adaptability is Essential",
    desc: "Technology tools and expectations shift continuously. Staying adaptive inside Agile workflows is crucial to survival and long-term professional development.",
    topic: "Critical Skills"
  },
  {
    num: "02",
    title: "Component-Oriented Thinking",
    desc: "Modular component engineering concepts developed in React are highly transferrable, helping structure architectural patterns across other areas of software design.",
    topic: "Critical Skills"
  },
  {
    num: "03",
    title: "Continuous Upskilling",
    desc: "Continuous learning acts as the cornerstone of career development. Dedicate focused time to learning while ensuring enough rest to avoid developer burnout.",
    topic: "Critical Skills"
  },
  {
    num: "04",
    title: "Knowledge Over Resume Badges",
    desc: "Certifications shouldn't be crammed or collected in bad faith simply to adorn a resume. Pursue them with genuine interest to build true theoretical and practical understanding.",
    topic: "Certifications"
  },
  {
    num: "05",
    title: "Working Prototypes Beat Theory",
    desc: "Never leave software designs solely on paper. Execute ideas into prototypes and working models to truly verify whether the underlying theories hold up.",
    topic: "Projects"
  },
  {
    num: "06",
    title: "Validate Through Daily Usability",
    desc: "Strive to build systems that you would use in your own day-to-day activities. Personal validation represents the ultimate proof of concept for a developer.",
    topic: "Projects"
  },
  {
    num: "07",
    title: "Treat AI as an Engineering Assistant",
    desc: "AI tools will not replace software engineers; instead, they shift the focus toward AI-integrated activities. Work intelligently alongside automated systems.",
    topic: "AI & Jobs"
  },
  {
    num: "08",
    title: "Build AI-Integrated Competencies",
    desc: "Avoid tech obsolescence by building practical software skills that directly deploy and integrate AI utilities rather than ignoring or avoiding them.",
    topic: "AI & Jobs"
  },
  {
    num: "09",
    title: "Compounding Network Referrals",
    desc: "Professional networks and direct referrals are critical for career advancement. Connect early and proactively inside target groups to put your name out there.",
    topic: "Networking"
  },
  {
    num: "10",
    title: "Maintain Active LinkedIn Circles",
    desc: "LinkedIn maintenance is vital. Actively participate in developer circles, share progress, and keep profiles updated with relevant, evolving technologies.",
    topic: "Networking"
  },
  {
    num: "11",
    title: "Master a Core Platform Deeply",
    desc: "Avoid the temptation to chase every passing trend. Select a robust core framework (like React) and master its depths intensively rather than learning many tools moderately.",
    topic: "Final Advice"
  },
  {
    num: "12",
    title: "Maintain a Living Resume",
    desc: "Treat your CV as a living, continuously updated representation of your technical stack rather than a static document assembled once during graduation.",
    topic: "Career Advice"
  }
];

const studentsData = [
  {
    id: "shiva",
    name: "Shiva Shankar S",
    reg: "253MCA04",
    role: "WEB DEVELOPMENT & QUESTIONNAIRE",
    image: "/shiva.jpg",
    linkedin: "https://www.linkedin.com/in/shiva-shankar-s1317?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    observation: "Certifications should be pursued for actual learning, one domain should be explored deeply, projects should be working and deployable, networking matters, and whatever we do should create genuine learning.",
    reflection: "We had a wonderful experience interviewing Mr. MD Farhan because it was an opportunity to understand how an actual software engineer works. We asked him multiple questions about certifications, projects, LinkedIn, and his overall experience.The one key takeaway that I learned is to make sure you do certifications not just for doing them, but actually to learn something from them. He also told us to pick one domain and work on it, and make sure you give your absolute best in that so that you are competing with that particular group of people, rather than putting your head in every place. He also emphasized building projects around the core technology that you are really good at and making sure you do working projects, not just projects. They should be deployed and available on GitHub. Another important takeaway was to network well in college and meet more people. Overall, the experience taught me to make sure that whatever I do, I should actually have learnings and takeaways from it for myself."
  },
  {
    id: "sanjay",
    name: "Sanjay V",
    reg: "253MCA51",
    role: "VIDEO & MEDIA",
    image: "/sanjay.jpg",
    linkedin: "https://www.linkedin.com/in/sanjay-v-8704102b3/",
    observation: "The interview gave him a clearer understanding of how industry works, the importance of meaningful certifications, practical technologies, Agile environments, and preparing for interviews.",
    reflection: "At first, he introduced himself and shared how the work is carried out in his company. He also spoke about his education and the problems he faced initially because he did not understand much in the beginning. Later, he understood what really happens when we focus on technology and related areas. He also explained that doing certifications randomly, just for the sake of having certifications and not for improving our skills, can affect our career later. He suggested doing certifications based on our own interests and with full interest. Then, he shared the tech stacks he used in his projects, such as React, JavaScript, and others. He explained that these are good tech stacks to use. They are neither low-end nor high-end, but they are good and suitable for projects. He also shared how Agile works in their company. Then, he gave some tips for attending interviews and answering interview questions. Overall, the experience was good. Not that great, but good."
  },
  {
    id: "visvajit",
    name: "D V Visvajit Chandran",
    reg: "253MCA48",
    role: "WEB DEVELOPMENT & SUBMISSION",
    image: "/visvajit.jpg",
    linkedin: "https://in.linkedin.com/in/d-v-visvajit-chandran",
    observation: "The industry demands adaptability, continuous learning, meaningful projects, practical use of AI as an assistant, and genuine professional connections.",
    reflection: "Reflecting on this interview, the biggest theme that remained with me was just how much this industry demands adaptability. The tech world moves so fast, and as Farhan sir pointed out, you can’t just stick to one thing forever you have to constantly evolve, whether that's going deeper into your main stack like React or branching out into cloud tools like AWS. What really impacted me was his take on projects and certifications. It’s not about just cramming for a badge to show off on a resume or leaving a cool idea as a half-done theoretical project. You actually have to build projects that works end-to-end, ideally something you'd use yourself, because that’s where the real learning happens. Plus, hearing him talk about AI was a relief. instead of worrying about tech taking over, it made me realize we just need to learn how to learn it as a daily assistant to level up our work. Combine that with keeping an active LinkedIn profile and putting yourself out early and it’s clear that growing in tech is just as much about continuous learning and genuine connections."
  },
  {
    id: "gopinath",
    name: "Gopinath G",
    reg: "253MCA03",
    role: "RESOURCE COORDINATION",
    image: "/gopinath.jpg",
    linkedin: "https://www.linkedin.com/in/gopinath-g-4aba28378?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    observation: "A project should go beyond being half-finished or theoretical. It should actually work, become usable, and demonstrate what it means for a project to be truly finished.",
    reflection: "As a part of Agile Software Engineering subject, I got an opportunity to meet and interact with industry person. It was actually a great experience while he was sharing his software industry experience and the projects that he was part of. I got to know to how software industry works and what are the relevant skills that are required to get into IT. Moreover he spoke lot about web technologies and frameworks that he learnt and had been using in his projects. He also insisted us to do lot of industry related certifications and also stressed the importance on real world projects and how it helps with getting into IT. Another thing is, We asked about how AI is useful and helping the developers in writing the code, debugging, rapid development. He said they make use of AI in order to minimise the time and to learn any new things that are required for project, he also stated that 'Adaptability becomes easier with the help of AI'. This interactive session helped me to know more about how the software industry works and prepare for better industry."
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('students'); // Tab 02 (THE STUDENTS) acts as homepage/main landing
  const [activeQA, setActiveQA] = useState(0);
  const [activeTakeaway, setActiveTakeaway] = useState("01");
  const [showFullConclusion, setShowFullConclusion] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'interviewee', label: 'INTERVIEWEE' },
    { id: 'students', label: 'THE STUDENTS' },
    { id: 'interview', label: 'THE INTERVIEW' },
    { id: 'learned', label: 'WHAT WE LEARNED' }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleQA = (index) => {
    setExpandedQA(expandedQA === index ? null : index);
  };

  return (
    <div className="page-top" style={{ backgroundColor: '#03010A', color: '#FFFFFF', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
      {/* Scroll indicator bar */}
      <div id="reading-progress" style={{ width: '100%', height: '2px', background: '#FFFFFF', position: 'fixed', top: 0, left: 0, zIndex: 1000 }} />

      {/* ══════════════════════════════════════════════════════════
           NAVIGATION
           ══════════════════════════════════════════════════════════ */}
      <nav id="nav" role="navigation" aria-label="Main Navigation">
        <div className="wrap">
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); handleTabChange('students'); }} 
            className="nav-wordmark" 
            style={{ color: '#FFFFFF', fontWeight: '800', letterSpacing: '-0.01em' }}
          >
            Freedom Fighters
          </a>
          
          <ul className="nav-links" role="list">
            {tabs.map((tab) => (
              <li key={tab.id}>
                <a
                  className={`nav-plain ${activeTab === tab.id ? 'active' : ''}`}
                  href={`#${tab.id}`}
                  onClick={(e) => { e.preventDefault(); handleTabChange(tab.id); }}
                  style={{ 
                    color: activeTab === tab.id ? '#FFFFFF' : 'var(--ink-2)', 
                    textTransform: 'uppercase', 
                    font: '600 11px var(--font-sans)',
                    letterSpacing: '0.05em',
                    transition: 'color var(--duration-xs)'
                  }}
                >
                  {tab.label}
                </a>
              </li>
            ))}
          </ul>

          <button 
            id="nav-toggle" 
            className={mobileMenuOpen ? 'active' : ''}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu" 
            aria-expanded={mobileMenuOpen} 
            aria-controls="nav-mobile"
          >
            <span style={{ backgroundColor: '#FFFFFF' }}></span>
            <span style={{ backgroundColor: '#FFFFFF' }}></span>
            <span style={{ backgroundColor: '#FFFFFF' }}></span>
          </button>
        </div>
      </nav>

      {/* Mobile navigation overlay */}
      <nav id="nav-mobile" className={mobileMenuOpen ? 'open' : ''} style={{ background: '#03010A' }} aria-label="Mobile Navigation">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={activeTab === tab.id ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); handleTabChange(tab.id); }}
          >
            {tab.label}
          </a>
        ))}
      </nav>

      {/* ══════════════════════════════════════════════════════════
           TAB 02 — THE STUDENTS (HOMEPAGE STORY LAYER)
           ══════════════════════════════════════════════════════════ */}
      {activeTab === 'students' && (
        <div style={{ background: 'var(--canvas)' }}>
          {/* Fullscreen Hero Cover */}
          <header className="cover-hero" style={{ backgroundColor: '#03010A', minHeight: '85vh', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
              <Ferrofluid
                colors={["#ffffff", "#ffffff", "#ffffff"]} // Clearly visible white magnetic fluid
                speed={0.2}
                scale={1.3}
                turbulence={0.5}
                fluidity={0.12}
                rimWidth={0.25}
                sharpness={3.2}
                shimmer={1.0}
                glow={2.5}
                flowDirection="down"
                opacity={0.8}
                mouseInteraction={true}
                mouseStrength={0.7}
                mouseRadius={0.25}
              />
            </div>
            
            <div className="wrap" style={{ position: 'relative', zIndex: 3, padding: '0 56px' }}>
              <div className="cover-hero__content" style={{ maxWidth: '800px', textAlign: 'center', margin: '0 auto' }}>
                <div className="eyebrow" style={{ color: 'var(--ink-2)', letterSpacing: '0.15em', font: '600 11px var(--font-mono)' }}>
                  INTERVIEW DOCUMENTATION
                </div>
                <h1 style={{ color: '#FFFFFF', fontSize: '64px', fontWeight: '800', lineHeight: '1.05', letterSpacing: '-0.02em', margin: '24px 0 32px 0' }}>
                  One Conversation.<br />
                  <span style={{ fontWeight: '300', color: 'var(--ink-2)' }}>Four Perspectives.</span>
                </h1>
                
                <p style={{ fontSize: '16px', color: 'var(--ink-2)', lineHeight: '1.65', maxWidth: '640px', margin: '0 auto 40px auto' }}>
                  Four students. One industry conversation. A documented study of what we asked, what we heard, and what we learned.
                </p>

                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '40px' }}>
                  AGILE SOFTWARE ENGINEERING
                </div>
                
                {/* Centered Buttons */}
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('team-intro');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn btn-primary"
                    style={{ 
                      background: '#FFFFFF', 
                      color: '#03010A', 
                      border: 'none',
                      padding: '14px 28px', 
                      borderRadius: '24px', 
                      font: '600 13px var(--font-sans)', 
                      cursor: 'pointer',
                      transition: 'opacity var(--duration-xs)'
                    }}
                    onMouseOver={(e) => e.target.style.opacity = '0.9'}
                    onMouseOut={(e) => e.target.style.opacity = '1'}
                  >
                    MEET THE STUDENTS
                  </button>
                  <button 
                    onClick={() => handleTabChange('learned')}
                    className="btn btn-secondary"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      color: '#FFFFFF', 
                      border: '1px solid var(--hairline)',
                      padding: '14px 28px', 
                      borderRadius: '24px', 
                      font: '600 13px var(--font-sans)', 
                      cursor: 'pointer',
                      transition: 'background var(--duration-xs)'
                    }}
                    onMouseOver={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.1)'}
                    onMouseOut={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.05)'}
                  >
                    EXPLORE THE LEARNING
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Cinematic Horizontal Research Index Strip */}
          <div className="meta-strip" style={{ background: '#03010A' }}>
            <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '840px', margin: '0 auto' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>04</span>
                <span style={{ fontSize: '9px', color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>STUDENTS</span>
              </div>
              <div style={{ width: '1px', background: 'var(--hairline)', height: '40px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>01</span>
                <span style={{ fontSize: '9px', color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>INTERVIEW</span>
              </div>
              <div style={{ width: '1px', background: 'var(--hairline)', height: '40px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>12</span>
                <span style={{ fontSize: '9px', color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>KEY TAKEAWAYS</span>
              </div>
              <div style={{ width: '1px', background: 'var(--hairline)', height: '40px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>04</span>
                <span style={{ fontSize: '9px', color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>STUDENT OBSERVATIONS</span>
              </div>
              <div style={{ width: '1px', background: 'var(--hairline)', height: '40px' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontSize: '32px', fontWeight: '800', color: '#FFFFFF', fontFamily: 'var(--font-mono)' }}>01</span>
                <span style={{ fontSize: '9px', color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '4px' }}>COLLECTIVE LEARNING</span>
              </div>
            </div>
          </div>

          {/* Horizontal transition band using white magnetic fluid */}
          <div style={{ height: '56px', position: 'relative', overflow: 'hidden', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)', background: '#03010A' }}>
            <Ferrofluid
              colors={['#ffffff', '#222222']}
              speed={0.1}
              scale={2.0}
              turbulence={0.2}
              opacity={0.35}
              mouseInteraction={false}
            />
          </div>

          {/* Chapter 01 — Why We Did This */}
          <section id="why" style={{ padding: '96px 0', borderBottom: '1px solid var(--hairline)' }}>
            <div className="wrap" style={{ maxWidth: '800px' }}>
              <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
                01 / THE PURPOSE
              </div>
              <h2 style={{ fontSize: '36px', fontWeight: '800', color: '#FFFFFF', marginBottom: '24px' }}>
                Why we had the conversation.
              </h2>
              <p style={{ fontSize: '16px', lineHeight: '1.75', color: 'var(--ink-2)', marginBottom: '40px' }}>
                This project was conducted as a CIA activity in Agile Software Engineering and involved documenting an interview with an industry software engineer.
              </p>

              <div className="purpose-flow-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0D0B14', border: '1px solid var(--hairline)', padding: '24px', borderRadius: '6px' }}>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>01</div>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF', display: 'block', marginTop: '4px' }}>CLASSROOM</strong>
                </div>
                <div className="purpose-flow-arrow" style={{ color: 'var(--ink-3)' }}>→</div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>02</div>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF', display: 'block', marginTop: '4px' }}>INDUSTRY</strong>
                </div>
                <div className="purpose-flow-arrow" style={{ color: 'var(--ink-3)' }}>→</div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>03</div>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF', display: 'block', marginTop: '4px' }}>CONVERSATION</strong>
                </div>
                <div className="purpose-flow-arrow" style={{ color: 'var(--ink-3)' }}>→</div>
                <div style={{ textAlign: 'center', flex: 1 }}>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>04</div>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF', display: 'block', marginTop: '4px' }}>REFLECTION</strong>
                </div>
              </div>
            </div>
          </section>

          {/* Chapter 02 — The Students */}
          <section id="team-intro" style={{ padding: '96px 0', borderBottom: '1px solid var(--hairline)' }}>
            <div className="wrap">
              <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>
                02 / THE PEOPLE
              </div>
              <h2 style={{ fontSize: '40px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
                The Students Behind the Conversation
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--ink-2)', marginBottom: '64px' }}>
                Four students. Four perspectives. One shared interview.
              </p>

              {/* Student Profiles composition */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', marginBottom: '96px' }} className="team-grid">
                {studentsData.map((student) => (
                  <div key={student.id} className="team-card" style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ background: '#03010A', paddingBottom: '110%', position: 'relative', overflow: 'hidden' }}>
                      {student.image ? (
                        <img 
                          src={student.image} 
                          alt={student.name} 
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                          className="student-portrait-img"
                        />
                      ) : (
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justify: 'center', color: 'var(--ink-3)' }}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: '32px', height: '32px', opacity: 0.4 }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                          <span style={{ fontSize: '9px', fontFamily: 'var(--font-mono)', marginTop: '8px' }}>Portrait placeholder</span>
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '20px' }}>
                      <h3 style={{ fontSize: '17px', fontWeight: '700', color: '#FFFFFF', margin: 0 }}>{student.name}</h3>
                      <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', display: 'block', marginTop: '2px' }}>{student.reg}</span>
                      
                      <div style={{ borderTop: '1px solid var(--hairline)', marginTop: '16px', paddingTop: '16px', fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div>
                          <strong style={{ display: 'block', color: 'var(--ink-3)', fontSize: '9px', fontFamily: 'var(--font-mono)' }}>CONTRIBUTION TO THE PROJECT</strong>
                          <span style={{ color: '#FFFFFF' }}>{student.role}</span>
                        </div>
                        <div>
                          <strong style={{ display: 'block', color: 'var(--ink-3)', fontSize: '9px', fontFamily: 'var(--font-mono)' }}>CURRENTLY</strong>
                          <span style={{ color: '#FFFFFF' }}>MCA Student</span>
                        </div>
                        <div>
                          <strong style={{ display: 'block', color: 'var(--ink-3)', fontSize: '9px', fontFamily: 'var(--font-mono)' }}>LINKEDIN</strong>
                          {student.linkedin ? (
                            <a 
                              href={student.linkedin} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              style={{ color: '#FFFFFF', textDecoration: 'none', borderBottom: '1px solid rgba(255, 255, 255, 0.2)', transition: 'border-color 0.2s' }}
                              onMouseOver={(e) => e.target.style.borderColor = '#FFFFFF'}
                              onMouseOut={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                            >
                              Connect ↗
                            </a>
                          ) : (
                            <span style={{ color: 'var(--ink-3)' }}>[Link Pending Verification]</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Separate Section: Four Key Observations (Exact reflections mapping) */}
              <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '80px' }}>
                <h3 style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px', textAlign: 'center' }}>
                  Four Key Observations
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--ink-2)', textAlign: 'center', marginBottom: '64px' }}>
                  What each of us noticed differently in the same conversation.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '64px', maxWidth: '800px', margin: '0 auto' }}>
                  {studentsData.map((student, index) => (
                    <div 
                      key={student.id} 
                      className="observation-row-custom"
                      style={{ 
                        display: 'grid', 
                        gridTemplateColumns: '80px 1fr', 
                        gap: '32px', 
                        alignItems: 'start',
                        borderBottom: '1px solid var(--hairline)',
                        paddingBottom: '48px'
                      }}
                    >
                      {/* Staggered Index Number & Placeholder */}
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <span style={{ fontSize: '48px', fontWeight: '800', color: '#FFFFFF', fontFamily: 'var(--font-mono)', lineHeight: 1 }}>
                          0{index + 1}
                        </span>
                        <div style={{ width: '40px', height: '40px', background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '50%', marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', color: 'var(--ink-3)' }}>
                          {student.image ? (
                            <img src={student.image} alt={student.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: '18px', height: '18px' }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                          )}
                        </div>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                          <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF' }}>{student.name}</h4>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--ink-3)' }}>{student.reg}</span>
                        </div>
                        <div style={{ fontSize: '14px', color: 'var(--ink-2)', lineHeight: 1.65, margin: '16px 0', borderLeft: '2px solid #FFFFFF', paddingLeft: '16px', whiteSpace: 'pre-line' }}>
                          "{student.reflection}"
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group Photograph Section: The Four of Us */}
              <div style={{ marginTop: '96px', borderTop: '1px solid var(--hairline)', paddingTop: '80px' }}>
                <h3 id="group-photo" style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px', textAlign: 'center' }}>
                  The Four of Us
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--ink-2)', textAlign: 'center', marginBottom: '40px' }}>
                  The team behind the interview and documentation.
                </p>

                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                  <div className="media-placeholder" style={{ background: '#0D0B14', border: '1px dashed var(--hairline-2)', borderRadius: '8px', padding: '64px 32px', textAlign: 'center', boxShadow: '0 4px 30px rgba(255, 255, 255, 0.02)' }}>
                    <svg className="media-placeholder-icon" viewBox="0 0 24 24" style={{ stroke: 'var(--ink-3)', width: '48px', height: '48px', margin: '0 auto 16px auto', display: 'block' }}>
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <circle cx="8.5" cy="8.5" r="1.5"></circle>
                      <polyline points="21 15 16 10 5 21"></polyline>
                    </svg>
                    <h4 style={{ fontSize: '18px', color: '#FFFFFF', fontWeight: '600', marginBottom: '8px' }}>Group Photograph Placeholder</h4>
                    <p style={{ fontSize: '13px', color: 'var(--ink-3)', maxWidth: '400px', margin: '0 auto 16px auto', lineHeight: 1.4 }}>
                      Reserved frame for the final project photograph containing Shiva Shankar S, Sanjay V, D V Visvajit Chandran, and Gopinath G.
                    </p>
                    <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: '#FFFFFF', fontWeight: '600' }}>
                      Shiva Shankar S · Sanjay V · D V Visvajit Chandran · Gopinath G
                    </span>
                  </div>
                </div>
              </div>

              {/* Dedicated Project Credits Section (Connected map, Dev details, Timeline) */}
              <div style={{ marginTop: '96px', borderTop: '1px solid var(--hairline)', paddingTop: '80px' }}>
                <h3 id="credits" style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px', textAlign: 'center' }}>
                  Project Credits
                </h3>
                <p style={{ fontSize: '15px', color: 'var(--ink-2)', textAlign: 'center', marginBottom: '48px' }}>
                  Who did what. Separated clearly from individual learnings.
                </p>

                {/* Web Developers Highlight */}
                <div style={{ border: '1px solid var(--hairline)', background: '#0D0B14', padding: '24px', borderRadius: '6px', maxWidth: '800px', margin: '0 auto 40px auto', textAlign: 'center' }}>
                  <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.1em' }}>WEB DEVELOPMENT TEAM</div>
                  <h4 style={{ fontSize: '18px', color: '#FFFFFF', fontWeight: '700', marginBottom: '8px' }}>Shiva Shankar S &amp; D V Visvajit Chandran</h4>
                  <p style={{ fontSize: '13px', color: 'var(--ink-2)', margin: 0 }}>Engineered and co-developed the technical structure of the project website.</p>
                </div>

                {/* SVG Contribution Map */}
                <div className="heard-network" style={{ border: '1px solid var(--hairline)', background: 'rgba(13, 11, 20, 0.4)', margin: '0 auto 56px auto', maxWidth: '380px', aspectRatio: 1, position: 'relative', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center' }}>
                  <svg className="heard-lines-overlay" viewBox="0 0 400 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                    <line x1="200" y1="200" x2="60" y2="80" stroke="#FFFFFF" strokeWidth="1" />
                    <line x1="200" y1="200" x2="340" y2="80" stroke="#FFFFFF" strokeWidth="1" />
                    <line x1="200" y1="200" x2="60" y2="320" stroke="#FFFFFF" strokeWidth="1" />
                    <line x1="200" y1="200" x2="340" y2="320" stroke="#FFFFFF" strokeWidth="1" />
                  </svg>

                  <div className="heard-center" style={{ background: '#03010A', border: '2px solid #FFFFFF', zIndex: 10 }}>
                    <span style={{ fontSize: '8px', color: 'var(--ink-3)', letterSpacing: '0.05em' }}>STRUCTURE</span>
                    <span style={{ fontSize: '11px', color: '#FFFFFF' }}>PROJECT</span>
                  </div>

                  {/* Gopinath */}
                  <div style={{ position: 'absolute', top: '20%', left: '15%', transform: 'translate(-50%, -50%)', background: '#0D0B14', border: '1px solid var(--hairline)', padding: '8px 12px', borderRadius: '4px', textAlign: 'center', zIndex: 5, width: 'max-content' }}>
                    <strong style={{ fontSize: '11px', color: '#FFFFFF', display: 'block' }}>Gopinath G</strong>
                    <span style={{ fontSize: '8px', color: 'var(--ink-3)', textTransform: 'uppercase' }}>Resource Coordination</span>
                  </div>

                  {/* Sanjay */}
                  <div style={{ position: 'absolute', top: '20%', left: '85%', transform: 'translate(-50%, -50%)', background: '#0D0B14', border: '1px solid var(--hairline)', padding: '8px 12px', borderRadius: '4px', textAlign: 'center', zIndex: 5, width: 'max-content' }}>
                    <strong style={{ fontSize: '11px', color: '#FFFFFF', display: 'block' }}>Sanjay V</strong>
                    <span style={{ fontSize: '8px', color: 'var(--ink-3)', textTransform: 'uppercase' }}>Video &amp; Media</span>
                  </div>

                  {/* Shiva */}
                  <div style={{ position: 'absolute', top: '80%', left: '15%', transform: 'translate(-50%, -50%)', background: '#0D0B14', border: '1px solid var(--hairline)', padding: '8px 12px', borderRadius: '4px', textAlign: 'center', zIndex: 5, width: 'max-content' }}>
                    <strong style={{ fontSize: '11px', color: '#FFFFFF', display: 'block' }}>Shiva Shankar S</strong>
                    <span style={{ fontSize: '8px', color: 'var(--ink-3)', textTransform: 'uppercase' }}>Web &amp; Questionnaire</span>
                  </div>

                  {/* Visvajit */}
                  <div style={{ position: 'absolute', top: '80%', left: '85%', transform: 'translate(-50%, -50%)', background: '#0D0B14', border: '1px solid var(--hairline)', padding: '8px 12px', borderRadius: '4px', textAlign: 'center', zIndex: 5, width: 'max-content' }}>
                    <strong style={{ fontSize: '11px', color: '#FFFFFF', display: 'block' }}>D V Visvajit C</strong>
                    <span style={{ fontSize: '8px', color: 'var(--ink-3)', textTransform: 'uppercase' }}>Web &amp; Submission</span>
                  </div>
                </div>

                {/* Stated Details of Credits */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', maxWidth: '800px', margin: '0 auto' }} className="subject-profile-grid">
                  <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '24px', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                      <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>Gopinath G</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>253MCA03</span>
                    </div>
                    <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', display: 'block', marginBottom: '16px', textTransform: 'uppercase' }}>RESOURCE COORDINATION</span>
                    <ul style={{ fontSize: '13px', color: 'var(--ink-2)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <li>Found and approached the resource person for the interview and arranged the interview with Mohammed Farhan.</li>
                      <li>Managed the acknowledgement process, obtained the required acknowledgement/signature, and provided it to the faculty member.</li>
                    </ul>
                  </div>

                  <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '24px', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                      <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>Sanjay V</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>253MCA51</span>
                    </div>
                    <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', display: 'block', marginBottom: '16px', textTransform: 'uppercase' }}>VIDEO &amp; MEDIA</span>
                    <ul style={{ fontSize: '13px', color: 'var(--ink-2)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <li>Managed the video recording of the interview.</li>
                      <li>Handled the video editing and the overall media-related work for the project.</li>
                    </ul>
                  </div>

                  <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '24px', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                      <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>Shiva Shankar S</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>253MCA04</span>
                    </div>
                    <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', display: 'block', marginBottom: '16px', textTransform: 'uppercase' }}>WEB DEVELOPMENT &amp; QUESTIONNAIRE</span>
                    <ul style={{ fontSize: '13px', color: 'var(--ink-2)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <li>Contributed to the development of the project website.</li>
                      <li>Designed and prepared the interview questionnaire.</li>
                    </ul>
                  </div>

                  <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '24px', borderRadius: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                      <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>D V Visvajit Chandran</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>253MCA48</span>
                    </div>
                    <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)', display: 'block', marginBottom: '16px', textTransform: 'uppercase' }}>WEB DEVELOPMENT &amp; SUBMISSION</span>
                    <ul style={{ fontSize: '13px', color: 'var(--ink-2)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <li>Contributed to the development of the project website.</li>
                      <li>Responsible for sending and submitting the final documentation to the faculty member.</li>
                    </ul>
                  </div>
                </div>

                {/* Project Responsibility Flow Timeline */}
                <div style={{ marginTop: '64px' }}>
                  <h4 style={{ fontSize: '16px', color: '#FFFFFF', marginBottom: '32px', textAlign: 'center', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>Project Responsibility Flow</h4>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '440px', margin: '0 auto' }}>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>RESOURCE FOUND</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Gopinath</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>INTERVIEW ARRANGED</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Gopinath</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>QUESTIONNAIRE PREPARED</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Shiva</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>INTERVIEW RECORDED</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Sanjay</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>VIDEO EDITED</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Sanjay</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>WEBSITE BUILT</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Shiva + D V Visvajit</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>ACKNOWLEDGEMENT / SIGNATURE</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>Gopinath</span>
                    </div>
                    <div style={{ textAlign: 'center', color: 'var(--ink-3)', font: '700 13px var(--font-mono)', margin: '2px 0' }}>↓</div>
                    <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', padding: '12px 20px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#FFFFFF' }}>DOCUMENTATION SUBMITTED</strong>
                      <span style={{ fontSize: '11px', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>D V Visvajit</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Project Closing */}
              <div style={{ marginTop: '120px', borderTop: '1px solid var(--hairline)', paddingTop: '80px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '48px', fontWeight: '800', lineHeight: 1.2, color: '#FFFFFF' }}>
                  Four people.<br />
                  One conversation.<br />
                  <span style={{ fontWeight: '300', color: 'var(--ink-3)' }}>One shared project.</span>
                </h2>
                <p style={{ maxWidth: '600px', margin: '24px auto 0 auto', fontSize: '14px', color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  Built, documented, reflected on, and submitted as part of our Agile Software Engineering CIA activity.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════
           TAB 01 — INTERVIEWEE (CONCISE CONTEXTUAL PROFILE)
           ══════════════════════════════════════════════════════════ */}
      {activeTab === 'interviewee' && (
        <section id="interviewee-section" style={{ padding: '96px 0', background: 'var(--canvas)' }}>
          <div className="wrap">
            <div className="shead" style={{ marginBottom: '64px' }}>
              <div className="eyebrow">TAB 01 / THE SUBJECT</div>
              <h2 style={{ fontSize: '44px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
                MOHAMMED FARHAN
              </h2>
              <p className="lead" style={{ color: 'var(--ink-2)' }}>Software Engineer · VSM Software Private Limited</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '56px', alignItems: 'flex-start' }} className="subject-profile-grid">
              {/* Detailed Context */}
              <div>
                {/* Large Editorial Portrait Area */}
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '8px', padding: '16px', marginBottom: '40px', boxShadow: '0 4px 30px rgba(255, 255, 255, 0.02)' }}>
                  <div style={{ background: '#03010A', width: '100%', height: '400px', borderRadius: '4px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ width: '48px', height: '48px', opacity: 0.4 }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', marginTop: '16px' }}>Editorial Portrait placeholder</span>
                  </div>
                  <div style={{ marginTop: '16px', textAlign: 'center' }}>
                    <strong style={{ fontSize: '16px', color: '#FFFFFF', display: 'block' }}>Mohammed Farhan</strong>
                    <span style={{ fontSize: '12px', color: 'var(--ink-3)', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>Software Engineer</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '22px', fontWeight: '800', color: '#FFFFFF', marginBottom: '16px' }}>Technical Profile</h3>
                <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--ink-2)', marginBottom: '20px' }}>
                  Mr. Mohammed Farhan is a Software Engineer with 4+ years of experience building full-stack and AI-powered applications, specializing in React.js, JavaScript, TypeScript, Python, Next.js, Node.js, Express.js, and MongoDB. He has delivered high-performance, offline-first, cross-platform Progressive Web Applications (PWAs) built with service workers, IndexedDB, and Vite, with measurable gains in load time and deployment efficiency for 200+ end users. His technical foundation spans REST APIs, Redux, SQL, AWS, Docker, CI/CD pipelines, and Agile development environments.
                </p>

                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', margin: '32px 0 16px 0' }}>Current Role</h3>
                <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--ink-2)', marginBottom: '20px' }}>
                  In his current role as Software Engineer at VSM Software Private Limited (May 2024–Present), Mr. Farhan has architected and led the frontend development of KEA Expense and KEA DCR, cross-platform PWAs serving over 200 pharmaceutical representatives across web, Android, and iOS. These applications support expense tracking and daily call reporting for the medicinal and pharmaceutical sector. He built the offline-first architecture using service workers and IndexedDB, improving load time by 35% and enabling uninterrupted functionality in low-network environments. He also developed a unified React.js codebase with PWABuilder that cut development time by 40% across platforms, and led the migration of project management from Jira to GitHub Projects for a team of 18–20 developers, saving the organization an estimated $2,000+ annually.
                </p>

                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', margin: '32px 0 16px 0' }}>Prior Experience</h3>
                <p style={{ fontSize: '15px', lineHeight: '1.75', color: 'var(--ink-2)', marginBottom: '20px' }}>
                  Prior to VSM Software, Mr. Farhan worked as a Software Engineer at 3Five8 Technologies Private Limited, where he built responsive web applications achieving 100% cross-device compatibility and improved page load times by 30% through code splitting and lazy loading. He began his professional journey as an SDE L1 at Unifo Private Limited, developing responsive web apps and landing pages while mentoring three junior frontend developers in JavaScript, React.js, and modern web development best practices.
                </p>

                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', margin: '32px 0 16px 0' }}>Technical Toolkit</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {["React.js", "JavaScript", "TypeScript", "Python", "Next.js", "Node.js", "Express.js", "MongoDB", "IndexedDB", "Vite", "REST APIs", "Redux", "SQL", "AWS", "Docker", "CI/CD", "Tailwind CSS", "Material UI", "Bootstrap", "Shadcn/UI", "Redux Toolkit", "JWT", "Jest", "Vitest", "GitHub Actions"].map((tech) => (
                    <span key={tech} style={{ fontSize: '11px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--hairline)', padding: '6px 12px', borderRadius: '4px', color: '#FFFFFF' }}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Verified Links */}
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', margin: '32px 0 16px 0' }}>Verified Resources</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <a 
                    href="https://www.linkedin.com/in/mdfarhan0203" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ fontSize: '14px', color: '#FFFFFF', textDecoration: 'none', borderBottom: '1px solid var(--hairline)', paddingBottom: '8px' }}
                  >
                    LinkedIn Profile ↗
                  </a>
                  <a 
                    href="https://drive.google.com/file/d/1EWSF_fRkLyKjv0xuc7yNeGnsLvRoYDLR/view" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ fontSize: '14px', color: '#FFFFFF', textDecoration: 'none', borderBottom: '1px solid var(--hairline)', paddingBottom: '8px' }}
                  >
                    Md_farhan_CV (Resume) ↗
                  </a>
                  <a 
                    href="https://drive.google.com/drive/folders/100Xlrcp_rNRxcjbJzlGRaLbpsdl5YLcV?usp=drive_link" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ fontSize: '14px', color: '#FFFFFF', textDecoration: 'none', borderBottom: '1px solid var(--hairline)', paddingBottom: '8px' }}
                  >
                    Recorded Interview Video material ↗
                  </a>
                </div>
              </div>

              {/* Education & Experience timeline */}
              <div>
                <h4 style={{ fontSize: '14px', color: '#FFFFFF', marginBottom: '24px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>Professional History</h4>
                
                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-node"></div>
                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <div className="timeline-year" style={{ color: '#FFFFFF' }}>May 2024 – Present</div>
                        <div className="timeline-tag">VSM Software</div>
                      </div>
                      <div className="timeline-desc">
                        <h4 style={{ color: '#FFFFFF' }}>Software Engineer</h4>
                        <div className="timeline-org">Healthcare PWAs (KEA Expense &amp; DCR)</div>
                      </div>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-node"></div>
                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <div className="timeline-year" style={{ color: '#FFFFFF' }}>Prior Role</div>
                        <div className="timeline-tag">3Five8 Technologies</div>
                      </div>
                      <div className="timeline-desc">
                        <h4 style={{ color: '#FFFFFF' }}>Software Engineer</h4>
                      </div>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-node"></div>
                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <div style={{ color: '#FFFFFF' }} className="timeline-year">Early Role</div>
                        <div className="timeline-tag">Unifo Private Ltd</div>
                      </div>
                      <div className="timeline-desc">
                        <h4 style={{ color: '#FFFFFF' }}>SDE L1</h4>
                      </div>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-node"></div>
                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <div style={{ color: '#FFFFFF' }} className="timeline-year">2018 – 2021</div>
                        <div className="timeline-tag">B.Tech IT</div>
                      </div>
                      <div className="timeline-desc">
                        <h4 style={{ color: '#FFFFFF' }}>Sathyabama Institute</h4>
                        <div className="timeline-org">B.Tech in Information Technology</div>
                      </div>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-node"></div>
                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <div style={{ color: '#FFFFFF' }} className="timeline-year">2014 – 2017</div>
                        <div className="timeline-tag">Paavai Polytechnic</div>
                      </div>
                      <div className="timeline-desc">
                        <h4 style={{ color: '#FFFFFF' }}>Diploma CS</h4>
                        <div className="timeline-org">Diploma in Computer Science</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════
           TAB 03 — THE INTERVIEW
           ══════════════════════════════════════════════════════════ */}
      {activeTab === 'interview' && (
        <section id="interview-section" style={{ padding: '96px 0', background: 'var(--canvas)' }}>
          <div className="wrap">
            <div className="shead" style={{ marginBottom: '64px' }}>
              <div className="eyebrow">TAB 03</div>
              <h2 style={{ fontSize: '44px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
                The Interview
              </h2>
              <p className="lead" style={{ color: 'var(--ink-2)' }}>12 conversation topics and their corresponding takeaways.</p>
            </div>

            {/* Split layout: Takeaways visualization + Transcript explorer */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '56px', alignItems: 'start' }} className="subject-profile-grid">
              
              {/* Layer 1: 12 Key Takeaways SVG Interactive Visualizer */}
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>12 Key Takeaways</h3>
                <p style={{ fontSize: '14px', color: 'var(--ink-3)', marginBottom: '32px' }}>
                  The ideas that emerged after looking across the entire conversation. Hover or click a node to inspect.
                </p>

                <div className="heard-network" style={{ border: '1px solid var(--hairline)', background: 'rgba(13, 11, 20, 0.4)', margin: '0 auto', maxWidth: '380px', aspectRatio: 1, position: 'relative', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center' }}>
                  <svg className="heard-lines-overlay" viewBox="0 0 400 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                    {takeawaysData.map((t, idx) => {
                      const angle = (idx * 2 * Math.PI) / 12;
                      const x2 = 200 + 140 * Math.cos(angle);
                      const y2 = 200 + 140 * Math.sin(angle);
                      return (
                        <line 
                          key={t.num} 
                          x1="200" y1="200" 
                          x2={x2} y2={y2} 
                          stroke={activeTakeaway === t.num ? '#FFFFFF' : 'rgba(255, 255, 255, 0.15)'} 
                          strokeWidth={activeTakeaway === t.num ? '2' : '1'}
                        />
                      );
                    })}
                  </svg>

                  <div className="heard-center" style={{ background: '#03010A', border: '2px solid #FFFFFF', zIndex: 10 }}>
                    <span className="heard-center-title" style={{ fontSize: '8px', color: 'var(--ink-3)' }}>SYNTHESIS</span>
                    <span className="heard-center-val" style={{ fontSize: '11px', color: '#FFFFFF' }}>CONVERSATION</span>
                  </div>

                  {takeawaysData.map((t, idx) => {
                    const angle = (idx * 2 * Math.PI) / 12;
                    const x = 200 + 140 * Math.cos(angle);
                    const y = 200 + 140 * Math.sin(angle);
                    return (
                      <div 
                        key={t.num} 
                        onClick={() => setActiveTakeaway(t.num)}
                        style={{ 
                          position: 'absolute', 
                          top: `${(y/400)*100}%`, 
                          left: `${(x/400)*100}%`, 
                          transform: 'translate(-50%, -50%)',
                          width: '32px', height: '32px', 
                          borderRadius: '50%',
                          background: activeTakeaway === t.num ? '#FFFFFF' : '#0D0B14',
                          border: '1px solid var(--hairline)',
                          color: activeTakeaway === t.num ? '#03010A' : '#FFFFFF',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '11px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer',
                          zIndex: 5,
                          boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
                          transition: 'all 0.2s'
                        }}
                      >
                        {t.num}
                      </div>
                    );
                  })}
                </div>

                {/* Takeaway Info display box */}
                {activeTakeaway && (
                  <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '6px', padding: '24px', marginTop: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                      <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>TAKEAWAY {activeTakeaway}</span>
                      <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: '#FFFFFF', background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '2px' }}>
                        FROM THE CONVERSATION: {takeawaysData.find(t => t.num === activeTakeaway).topic}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#FFFFFF', marginBottom: '12px' }}>
                      {takeawaysData.find(t => t.num === activeTakeaway).title}
                    </h4>
                    <p style={{ fontSize: '14px', color: 'var(--ink-2)', lineHeight: 1.6 }}>
                      {takeawaysData.find(t => t.num === activeTakeaway).desc}
                    </p>
                  </div>
                )}
              </div>

              {/* Layer 2: "WHAT WE ASKED" (Transcript explorer) */}
              <div>
                <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>What We Asked</h3>
                <p style={{ fontSize: '14px', color: 'var(--ink-3)', marginBottom: '32px' }}>
                  Click a topic link to jump directly to the original question and response.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {questionsData.map((qa, index) => (
                    <div 
                      key={index}
                      style={{ 
                        background: '#0D0B14', 
                        border: activeQA === index ? '1px solid #FFFFFF' : '1px solid var(--hairline)',
                        borderRadius: '6px',
                        padding: '20px',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onClick={() => setActiveQA(index)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>TOPIC 0{index + 1} // {qa.theme.toUpperCase()}</span>
                      </div>
                      <h4 style={{ fontSize: '15px', fontWeight: '700', color: activeQA === index ? '#FFFFFF' : 'var(--ink-2)', marginBottom: '12px' }}>
                        {qa.question}
                      </h4>
                      
                      {activeQA === index && (
                        <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: '16px', marginTop: '16px' }}>
                          <p style={{ fontSize: '14px', color: 'var(--ink-2)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                            {qa.answer}
                          </p>
                          <div style={{ marginTop: '12px', display: 'inline-block', borderLeft: '2px solid #FFFFFF', paddingLeft: '10px', fontSize: '12px', color: '#FFFFFF', fontWeight: '500' }}>
                            Signal: {qa.signal}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════
           TAB 04 — WHAT WE LEARNED (STUDENT LEARNING CENTER)
           ══════════════════════════════════════════════════════════ */}
      {activeTab === 'learned' && (
        <section id="learned-section" style={{ position: 'relative', overflow: 'hidden', padding: '96px 0', background: 'var(--canvas)' }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
            <Ferrofluid
              colors={["#ffffff", "#ffffff"]} // Pure white fluid configuration
              speed={0.15}
              scale={1.2}
              turbulence={0.4}
              opacity={0.15}
              mouseInteraction={true}
            />
          </div>

          <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
            <div className="shead" style={{ marginBottom: '64px' }}>
              <div className="eyebrow">TAB 04 / INTERPRETATIONS</div>
              <h2 style={{ fontSize: '44px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px' }}>
                What We Learned
              </h2>
              <p className="lead" style={{ color: 'var(--ink-2)' }}>The interview was the input. The learning was the outcome.</p>
            </div>

            {/* Individual Student Reflection Journal database logs */}
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#FFFFFF', marginBottom: '32px' }}>Four Student reflections</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                {studentsData.map((student) => (
                  <div 
                    key={student.id} 
                    style={{ 
                      background: '#0D0B14', 
                      border: '1px solid var(--hairline)', 
                      borderRadius: '8px', 
                      padding: '32px',
                      position: 'relative'
                    }}
                  >
                    <div style={{ position: 'absolute', top: '16px', bottom: '16px', left: '12px', width: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--hairline)', paddingBottom: '12px', marginBottom: '16px' }}>
                      <strong style={{ fontSize: '15px', color: '#FFFFFF' }}>{student.name}</strong>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--ink-3)' }}>{student.reg}</span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--ink-2)', lineHeight: 1.65, whiteSpace: 'pre-line' }}>
                      {student.reflection}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Large SVG Concept Learning Map */}
            <div style={{ marginTop: '96px', borderTop: '1px solid var(--hairline)', paddingTop: '80px' }}>
              <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px', textAlign: 'center' }}>
                Thematic Learning Map
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-3)', textAlign: 'center', marginBottom: '48px' }}>
                An SVG concept map organizing the central outcomes extracted from our collective reflections.
              </p>

              <div className="heard-network" style={{ border: '1px solid var(--hairline)', background: 'rgba(13, 11, 20, 0.4)', margin: '0 auto', maxWidth: '380px', aspectRatio: 1, position: 'relative', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center' }}>
                <svg className="heard-lines-overlay" viewBox="0 0 400 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <line x1="200" y1="200" x2="200" y2="40" stroke="#FFFFFF" strokeWidth="1"></line>
                  <line x1="200" y1="200" x2="350" y2="120" stroke="#FFFFFF" strokeWidth="1"></line>
                  <line x1="200" y1="200" x2="350" y2="280" stroke="#FFFFFF" strokeWidth="1"></line>
                  <line x1="200" y1="200" x2="200" y2="360" stroke="#FFFFFF" strokeWidth="1"></line>
                  <line x1="200" y1="200" x2="50" y2="280" stroke="#FFFFFF" strokeWidth="1"></line>
                  <line x1="200" y1="200" x2="50" y2="120" stroke="#FFFFFF" strokeWidth="1"></line>
                  <line x1="200" y1="200" x2="100" y2="200" stroke="#FFFFFF" strokeWidth="1"></line>
                </svg>
                
                <div className="heard-center" style={{ background: '#03010A', border: '2px solid #FFFFFF', zIndex: 10 }}>
                  <span style={{ fontSize: '8px', color: 'var(--ink-3)' }}>OUTCOME</span>
                  <span style={{ fontSize: '11px', color: '#FFFFFF' }}>OUR LEARNING</span>
                </div>
                
                <div className="heard-keyword-node node-1"><span className="heard-keyword-title" style={{ fontSize: '8px' }}>ADAPT</span></div>
                <div className="heard-keyword-node node-2"><span className="heard-keyword-title" style={{ fontSize: '8px' }}>REAL PROJ</span></div>
                <div className="heard-keyword-node node-3"><span className="heard-keyword-title" style={{ fontSize: '8px' }}>UPSKILL</span></div>
                <div className="heard-keyword-node node-4"><span className="heard-keyword-title" style={{ fontSize: '8px' }}>CERTIFY</span></div>
                <div className="heard-keyword-node node-5"><span className="heard-keyword-title" style={{ fontSize: '8px' }}>AI UTILS</span></div>
                <div className="heard-keyword-node node-6"><span className="heard-keyword-title" style={{ fontSize: '8px' }}>NETWORKS</span></div>
                <div style={{ position: 'absolute', top: '50%', left: '10%', transform: 'translateY(-50%)', width: '64px', height: '64px', background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '50%', display: 'flex', alignItems: 'center', justify: 'center' }}>
                  <span className="heard-keyword-title" style={{ fontSize: '8px', color: '#FFFFFF' }}>DEPTH</span>
                </div>
              </div>
            </div>

            {/* Flow diagram methodology: THE LEARNING FLOW */}
            <div style={{ marginTop: '96px', borderTop: '1px solid var(--hairline)', paddingTop: '80px' }}>
              <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#FFFFFF', marginBottom: '8px', textAlign: 'center' }}>
                The Learning Flow
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-3)', textAlign: 'center', marginBottom: '48px' }}>
                Flowchart tracking how qualitative interview insights translate into collective takeaways.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '480px', margin: '0 auto' }}>
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '4px', padding: '16px', textAlign: 'center' }}>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>INTERVIEW</strong>
                </div>
                <div style={{ textAlign: 'center', color: 'var(--ink-3)' }}>↓</div>
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '4px', padding: '16px', textAlign: 'center' }}>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>QUESTIONS (12 Topics)</strong>
                </div>
                <div style={{ textAlign: 'center', color: 'var(--ink-3)' }}>↓</div>
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '4px', padding: '16px', textAlign: 'center' }}>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>PERSPECTIVES (4 Observations)</strong>
                </div>
                <div style={{ textAlign: 'center', color: 'var(--ink-3)' }}>↓</div>
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '4px', padding: '16px', textAlign: 'center' }}>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>COMMON THEMES (Adaptive Growth)</strong>
                </div>
                <div style={{ textAlign: 'center', color: 'var(--ink-3)' }}>↓</div>
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '4px', padding: '16px', textAlign: 'center' }}>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>PERSONAL LEARNINGS</strong>
                </div>
                <div style={{ textAlign: 'center', color: 'var(--ink-3)' }}>↓</div>
                <div style={{ background: '#0D0B14', border: '1px solid var(--hairline)', borderRadius: '4px', padding: '16px', textAlign: 'center' }}>
                  <strong style={{ fontSize: '14px', color: '#FFFFFF' }}>COLLECTIVE TAKEAWAY</strong>
                </div>
              </div>
            </div>

            {/* Collective Takeaway findings */}
            <div style={{ marginTop: '96px', borderTop: '1px solid var(--hairline)', paddingTop: '80px' }}>
              <div className="shead" style={{ marginBottom: '40px' }}>
                <div className="eyebrow">SYNTHESIS</div>
                <h2 style={{ fontSize: '32px', color: '#FFFFFF' }}>Collective Learning Takeaways</h2>
              </div>
              
              <div className="conclusion-highlights">
                <div className="conclusion-highlight-item" style={{ borderTop: '2px solid var(--hairline)' }}>
                  <div className="conclusion-highlight-num">01</div>
                  <h4 className="conclusion-highlight-title" style={{ color: '#FFFFFF' }}>SKILLS OVER PAPER CREDENTIALS</h4>
                  <p className="conclusion-highlight-desc" style={{ color: 'var(--ink-2)' }}>
                    Certifications and class projects must represent real-world technical skills rather than badges to copy onto a resume. Deep interest beats exam preparation.
                  </p>
                </div>

                <div className="conclusion-highlight-item" style={{ borderTop: '2px solid var(--hairline)' }}>
                  <div className="conclusion-highlight-num">02</div>
                  <h4 className="conclusion-highlight-title" style={{ color: '#FFFFFF' }}>AI AS AUGMENTATION</h4>
                  <p className="conclusion-highlight-desc" style={{ color: 'var(--ink-2)' }}>
                    AI tools should be embraced as everyday assistants to accelerate coding, debugging, and learning, rather than feared as jobs-killers.
                  </p>
                </div>

                <div className="conclusion-highlight-item" style={{ borderTop: '2px solid var(--hairline)' }}>
                  <div className="conclusion-highlight-num">03</div>
                  <h4 className="conclusion-highlight-title" style={{ color: '#FFFFFF' }}>TECHNICAL EXPERTISE + NETWORKING</h4>
                  <p className="conclusion-highlight-desc" style={{ color: 'var(--ink-2)' }}>
                    Specializing intensively in one stack (e.g. React) builds true engineering authority. Pair depth with active professional circles for long-term growth.
                  </p>
                </div>
              </div>

              {/* Complete collective text dropdown */}
              <div className="conclusion-accordion accordion" style={{ marginTop: '40px' }}>
                <button 
                  className="accordion__trigger" 
                  onClick={() => setShowFullConclusion(!showFullConclusion)}
                  aria-expanded={showFullConclusion}
                  style={{ display: 'flex', width: '100%', alignItems: 'center', padding: '16px 0', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <span className="accordion__title" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px', color: '#FFFFFF' }}>
                    <span className="accordion__num">→</span>
                    Read complete collective observations
                  </span>
                  <svg 
                    className="accordion__icon" 
                    viewBox="0 0 24 24"
                    style={{ width: '18px', height: '18px', fill: 'none', stroke: 'var(--ink-3)', strokeWidth: 2, transform: showFullConclusion ? 'rotate(180deg)' : 'none', transition: 'transform var(--duration-xs)' }}
                  >
                    <path d="M6 9l6 6 6-6" stroke="currentColor"></path>
                  </svg>
                </button>
                
                {showFullConclusion && (
                  <div className="accordion__content" style={{ padding: '24px 0 16px 0', borderTop: '1px solid var(--hairline)', marginTop: '8px' }}>
                    <div className="accordion__body" style={{ fontSize: '15px', color: 'var(--ink-2)', lineHeight: 1.75 }}>
                      <p>
                        Overall, we found the interviewee, Mr. Mohammed Farhan, to be quite an honest and straightforward person, who provided useful insights into various aspects of the IT field, based on his own experience as a software developer. Coming from an entry-level position as an SDE, Mr. Farhan was able to grow in the field and eventually lead the team of developers who built frontend applications for cross-platform healthcare software used by hundreds of professionals every day. In his responses, we were able to identify three main themes, which stood out as particularly noteworthy. Firstly, the interviewee stated that it is essential to pursue certifications and projects that showcase real skills versus paper ones, to avoid looking unprepared or underqualified for the future position. Secondly, Mr. Farhan reiterated the importance of understanding artificial intelligence as something that can be incorporated into one’s skillset to complement one’s skills versus an existential threat to one’s profession. Finally, while technical expertise is important, the interviewee highlighted the significance of maintaining a strong network of contacts in the field, as well as cultivating one’s image as an expert with years of relevant experience.
                      </p>
                      <p style={{ marginTop: '16px' }}>
                        What we found particularly interesting about this interview is that the interviewee was quite critical of his own approach to the IT industry, acknowledging past shortcomings, which allowed him to highlight several key aspects that should not be overlooked by aspiring developers. From Mr. Farhan’s own experience, it is evident that it is essential to pursue meaningful projects and certifications that truly demonstrate one’s skills versus generic, empty certificates and half-baked projects that do not serve any real purpose. Likewise, while the interviewee is well aware of the potential dangers posed by artificial intelligence to various professions, he provided quite an interesting perspective on the matter, arguing that developers should embrace the opportunities presented by the emerging technologies instead of fearing their impact on their careers. Overall, the most important lessons we took with us from this interview include the importance of depth over breadth in terms of one’s technical expertise, the significance of impactful projects, and the necessity to embrace artificial intelligence, as well as the importance of networking.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════
           FOOTER
           ══════════════════════════════════════════════════════════ */}
      <footer style={{ background: '#03010A', borderTop: '1px solid var(--hairline)', padding: '40px 0' }}>
        <div className="wrap">
          <div className="footer-row">
            <div className="footer-wordmark" style={{ color: '#FFFFFF' }}>Student Research study dossier</div>
            <div className="footer-links">
              {tabs.map((tab) => (
                <a 
                  key={tab.id} 
                  href={`#${tab.id}`} 
                  onClick={(e) => { e.preventDefault(); handleTabChange(tab.id); }}
                  style={{ color: 'var(--ink-2)' }}
                >
                  {tab.label}
                </a>
              ))}
            </div>
          </div>
          <div style={{ marginTop: '24px', fontSize: '11px', color: 'var(--ink-3)', textAlign: 'center' }}>
            Academic Agile Software Engineering CIA report. Sourced from verified transcripts and reflection databases.
          </div>
        </div>
      </footer>
    </div>
  );
}
