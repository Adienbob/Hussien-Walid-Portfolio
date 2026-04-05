
type ProjectTypes = {
   img: string
   viewProject: string
   viewCode: string
   name: string
   tech: string[]
}

function Project({img, viewProject, viewCode, name, tech}: ProjectTypes) {

   return(
      <article>
         <div>
            <div></div>
            <img src={img} alt="" />
            <a href={viewProject}>VIEW PROJECT</a>
            <a href={viewCode}>VIEW CODE</a>
         </div>
         <h3>{name}</h3>
         <div>{tech}</div>
      </article>
   )
}

function Projects() {

   return (
      <section>
         <div>
            <h2>Projects</h2>
            <a href="">CONTACT ME</a>
         </div>
         <div>
            <Project img="" viewProject="" viewCode="" name="" tech={[]} />
            <Project img="" viewProject="" viewCode="" name="" tech={[]} />
            <Project img="" viewProject="" viewCode="" name="" tech={[]} />
            <Project img="" viewProject="" viewCode="" name="" tech={[]} />
         </div>
      </section>
   )
}

export default Projects