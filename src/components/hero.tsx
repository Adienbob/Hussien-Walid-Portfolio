
type Skills = {
   skill: string
   exp: string
}

function Skill({skill, exp}: Skills) {
   
   return (
      <div>
         <h2 className="md:mb-3.5">{skill}</h2>
         <p>{exp}</p>
      </div>
   )
}


function Hero() {

   return(
      <>
         <section className="flex flex-col items-center mb-20 md:mb-15 md:text-left md:items-start w-full">
            <img className="absolute top-[17.5%] left-[-265px] md:top-[86px]" width={"530"} height={"129"} fetchPriority="high" src="/circles26.png" alt="" />
            <div className="bg-[linear-gradient(180deg,transparent_0%,#242424_100%)] mask-[linear-gradient(to_bottom,black_90%,transparent)] md:absolute md:right-0 lg:right-[60px] xl:right-[165px] md:top-0">
               <img className="mt-10 grayscale-100 mask-[linear-gradient(to_bottom,black_80%,transparent)] md:mt-0 xl:not-[]:w-[400px] xl:h-[600px]" fetchPriority="high"   loading="eager" src="/me.png"  alt="" />
            </div>
            <div className="md:whitespace-pre-line md:z-20">
               <h1 className="heading-xl mt-10 md:mt-22.5 mb-[71px] lg:mb-11.25">
                  <span className="">
                     {`Nice to 
                     meet you! I'm 
                     `}
                  </span>
                  <strong className="relative inline before:absolute before:bottom-0 before:left-0 before:w-full before:h-1 before:bg-(--green)">Hussien Walid</strong>.
               </h1>
               <p className="mt-6 mb-6 md:mt-0 md:mb-8.5 lg:mb-16.5">
                  {`Based in EGYPT, I'm a front-end developer
                  passionate about building accessible web apps
                  that users love.`}
               </p>
               <a className="relative before:absolute before:-bottom-2.5 before:left-0 before:w-full before:h-0.5 before:bg-(--green) mb-2.5 md:block md:w-fit">CONTACT ME</a>
            </div>
         </section>
         <div className="h-px bg-(--grey) w-full"></div>
         <section className="w-full grid gap-6 mt-10 mb-10 md:grid md:grid-cols-2 md:gap-y-13 md:text-left xl:grid-cols-3">
            <img className="absolute top-[1047px] right-0" src="/circlesRight.png" alt="" />
            <h2 id="src-only" className="hidden">Skills</h2>
            <Skill skill="HTML" exp="2 years experience" />
            <Skill skill="CSS" exp="2 years experience" />
            <Skill skill="JavaScript" exp="2 years experience" />
            <Skill skill="TypeScript" exp="1 year experience" />
            <Skill skill="React" exp="1 year experience" />
            <Skill skill="Next" exp="1 year experience" />
            <Skill skill="SASS" exp="1 year experience" />
            <Skill skill="Tailwind CSS" exp="6 months" />
         </section>
         <div className="h-px bg-(--grey) w-full md:hidden"></div>
      </>
   )
}

export default Hero