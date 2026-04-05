
type Skills = {
   skill: string
   exp: string
}

function Skill({skill, exp}: Skills) {
   
   return (
      <div>
         <h3>{skill}</h3>
         <p>{exp}</p>
      </div>
   )
}


function Hero() {

   return(
      <>
         <section>
            <img src="" alt="" />
            <h1>
               Nice to meet you!
               I'm Hussien Walid.
            </h1>
            <p>
               Based in EGYPT, I'm a front-end developer
               passionate about building accessible web apps
               that users love.
            </p>
            <button>CONTACT ME</button>
         </section>
         <hr />
         <section>
            <h2 id="src-only">Skills</h2>
            <Skill skill="HTML" exp="2 years of experience" />
            <Skill skill="CSS" exp="2 years of experience" />
            <Skill skill="JavaScript" exp="2 years of experience" />
            <Skill skill="TypeScript" exp="1 year of experience" />
            <Skill skill="React" exp="1 year of experience" />
            <Skill skill="Next" exp="1 year of experience" />
            <Skill skill="SASS" exp="1 year of experience" />
            <Skill skill="Tailwind CSS" exp="6 months" />
         </section>
      </>
   )
}

export default Hero