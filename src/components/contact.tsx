

export default function Contact() {

   return (
      <section>
         <div>
            <h2>Contact</h2>
            <p>
               I would love to hear about your project and how I
               could help. Please fill in the form, and I’ll get back 
               to you as soon as possible.
            </p>
         </div>
         <div>
            <form action="">
               <input type="text" placeholder="NAME"/>
               <input type="email" placeholder="EMAIL"/>
               <label htmlFor="">
                  Message
                  <input type="text" />
               </label>
               <button type="submit"></button>
            </form>
         </div>
      </section>
   )
}