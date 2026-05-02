import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
    
    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);
    
    useGSAP(() => {
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];
        
        projects.forEach((card, index) => {
        gsap.fromTo(
            card,
            {
                y: 50, opacity: 0
            },
            {
                y:0,
                opacity: 1,
                duration: 1,
                delay: 0.3 * (index + 1),
                scrollTrigger: {
                    trigger: card,
                    start: 'top bottom-=100'
                }
            }
        )
    })
        gsap.fromTo(
            sectionRef.current, 
            { opacity: 0 }, 
            { opacity: 1, duration: 1.5 }
        )
    }, [])
    
  return (
    <section id="work" className='app-showcase' >
        <div className="w-full">
            <div className="showcaselayout">
                {/* LEFT */}
                <a href='https://merry-match-nine.vercel.app/' className="first-project-wrapper hover:bg-black-50 hover:transition-all duration-300  p-5 rounded-2xl" ref={project1Ref}>
                    <div className="image-wrapper">
                        <img src="/images/merry-match.jfif" alt="Merry Match" className='rounded-2xl' />
                    </div>
                    <div className="text-content">
                        <h2>Real Time Datting Chat, User-Friendly App called <br /> "Merry Match"</h2>
                        <p className='text-white-50 md:text-xl'>
                            An app built with NextJS, Supabase, & TailwindCSS for a fast, user-friendly experience.
                        </p>
                    </div>
                </a>
                {/* RIGHT */}
                <div className="project-list-wrapper overflow-hidden">
                    <a href='https://e-commerce-eight-tawny-74.vercel.app/' className="project hover:bg-black-50 hover:transition-all duration-300  p-5 rounded-2xl" ref={project2Ref}>
                        <div className='image-wrapper bg-[#ffefdb]'>
                            <img src="/images/e-commerce.png" alt="E-Commerce" className='rounded-2xl' />
                        </div>
                        <h2>E-Commerce Store Website</h2>
                    </a>

                    <a href='https://trave-app-client.vercel.app/' className="project hover:bg-black-50 hover:transition-all duration-300  p-5 rounded-2xl" ref={project3Ref}>
                        <div className='image-wrapper bg-[#ffe7eb]'>
                            <img src="/images/travel-app.png" alt="Travel APP" className='rounded-2xl' />
                        </div>
                        <h2>Where To Go - A Travel App</h2>
                    </a>
                </div>
            </div>
        </div>
    </section>
  )
}

export default ShowcaseSection