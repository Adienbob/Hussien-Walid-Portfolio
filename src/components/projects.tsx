
type ProjectTypes = {
   img: string
   viewProject: string
   viewCode: string
   name: string
   tech: string[]
}

function Project({img, viewProject, viewCode, name, tech}: ProjectTypes) {

   return(
      <article className="text-left [&_a]:leading-6.5 [&_a]:font-bold [&_a]:tracking-[2.29px]">
         <div className="mb-5">
            <img className="md:w-86.25 md:h-63.25 lg:w-full lg:h-[400px] lg:object-cover" src={img} loading="lazy" alt={`Image of ${name} project`} />
            <div className="hidden">
               <a href={viewProject} className="relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5 before:bg-(--green)">VIEW PROJECT</a>
               <a href={viewCode} className="relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-0.5 before:bg-(--green)">VIEW CODE</a>
            </div>
         </div>
         <h2 id="semantic-only" className="text-2xl leading-8 font-bold mb-1.75">{name}</h2>
         <div className="flex gap-5">
            {tech.map((element, index) => (
               <p key={index}>{element}</p>
            ))}
         </div>
         <div className="mt-5 mb-2.5 flex gap-7.5 ">
            <a href={viewProject} className="relative before:absolute before:-bottom-2.5 before:left-0 before:w-full before:h-0.5 before:bg-(--green)">VIEW PROJECT</a>
            <a href={viewCode} className="relative before:absolute before:-bottom-2.5 before:left-0 before:w-full before:h-0.5 before:bg-(--green)">VIEW CODE</a>
         </div>
      </article>
   )
}

function Projects() {

   return (
      <section className="my-20 md:my-25 w-full">
         <div className="flex justify-between w-full items-center mb-10 md:mb-15 lg:mb-20">
            <h1 className="heading-xl">Projects</h1>
            <a className="relative before:absolute before:-bottom-2.5 before:left-0 before:w-full before:h-0.5 before:bg-(--green)">CONTACT ME</a>
         </div>
         <div className="grid gap-10 md:grid-cols-2 md:gap-y-15 md:gap-x-5.5">
            <Project img="/projects/syncro.webp" viewProject="https://syncro-kanban.org/" viewCode="https://github.com/Adienbob/Syncro" name="Syncro" tech={["TypeScript", "Next", "Tailwind", "Clerk", "Supabase", "PostgreSQL" ]} />
            <Project img="/projects/dashboard.webp" viewProject="https://horizon-dashboard-clone.netlify.app/" viewCode="https://github.com/Adienbob/Horizon-Dashboard" name="Horizon Dashboard" tech={["TypeScript", "Next", "Tailwind", ]} />
            <Project img="/projects/audiophile.webp" viewProject="https://audiophile-e-commerce-zeta.vercel.app/" viewCode="https://github.com/Adienbob/Audiophile-E-Commerce" name="Audiophile E-Commerce" tech={["TypeScript", "Next", "SASS"]} />
            <Project img="/projects/clipboard.webp" viewProject="https://adienbob.github.io/Clipboard-Landing-Page/" viewCode="https://github.com/Adienbob/Clipboard-Landing-Page" name="Clipboard Landing Page" tech={["HTML", "CSS"]} />
            <Project img="/projects/products.webp" viewProject="https://adienbob.github.io/Product-list-with-cart/" viewCode="https://github.com/Adienbob/Product-list-with-cart" name="Product List" tech={["HTML", "CSS", "Javascript"]} />
            <Project img="/projects/extensions.webp" viewProject="https://adienbob.github.io/Browser-extension-manager-UI/" viewCode="https://github.com/Adienbob/Browser-extension-manager-UI" name="Browser Extensions manager" tech={["HTML", "CSS", "Javascript"]} />
         </div>
      </section>
   )
}

export default Projects