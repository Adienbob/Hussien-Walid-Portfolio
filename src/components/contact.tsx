

export default function Contact() {

   return (
      <>
      
         <section className="bg-(--dark-grey) -mx-4 px-4 md:-mx-7.5 pb-22 md:pb-23 md:px-[161px] lg:flex lg:justify-between lg:w-screen lg:pt-[84px] lg:px-[60px] xl:px-[165px]">
            <img className="absolute top-[3304px] left-[-365px]" width={"530"} height={"129"} src="/circles26.png" alt="" aria-hidden />
            <div className="lg:text-left">
               <h1 className="heading-l mt-15 mb-5 lg:m-0 lg:mb-9">Contact</h1>
               <p className="paragh mb-12.5 lg:whitespace-pre-line">
                  {`I would love to hear about your project and how I
                  could help. Please fill in the form, and I’ll get back 
                  to you as soon as possible.`}
               </p>
            </div>
            <div className="lg:w-[445px]">
               <form action="" className="grid gap-8">
                  <label htmlFor="name" className="sr-only">Name</label>
                  <input 
                     id="name"
                     type="text" 
                     placeholder="NAME"
                     className="border-b border-(--white) bg-transparent outline-none pb-4 pl-6 pt-1"
                  />
                  <label htmlFor="email" className="sr-only">Email</label>
                  <input 
                     id="email"
                     type="email" 
                     placeholder="EMAIL"
                     className="border-b border-(--white) bg-transparent outline-none pb-4 pl-6 pt-1"
                  />
                  <label htmlFor="message" className="text-left p">
                     <span className="text-white/50 block pl-6 w-full mb-17.5 md:mb-20">
                        MESSAGE
                     </span>
                     <input 
                        id="message"
                        type="text" 
                        className="w-full border-b border-(--white) bg-transparent outline-none pb-4 pl-6 pt-1"
                     />
                  </label>
                  <button type="submit" aria-label="Send message" className="ml-auto relative w-fit mb-2.5 before:absolute before:-bottom-2.5 before:left-0 before:w-full before:h-0.5 before:bg-(--green)" >SEND MESSAGE</button>
               </form>
            </div>
         </section>
         <footer className="bg-(--dark-grey) w-screen px-4 pb-15 pt-10 relative md:pb-10 md:pt-7.5 md:px-7.5 md:flex md:justify-between md:items-center lg:px-[60px] lg:pb-[92px] xl:px-[165px]">
            <div className="h-px bg-(--grey) w-[calc(100%-32px)] left-4 md:w-[calc(100%-60px)] md:left-7.5 lg:w-[calc(100%-120px)] lg:left-15 absolute top-0"></div>
            <span className="text-[24px] font-bold leading-8 tracking-[-0.33px] block mb-5 md:mb-0 md:text-[32px] md:tracking-[-0.44px]">HussienWalid</span>
            <nav className="flex justify-center" aria-label="Social media links">
               <ul className="w-[50%] flex justify-between items-center md:gap-8 md:w-fit ">
                  <li>
                     <a href="https://github.com/Adienbob" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                        <svg aria-hidden="true" focusable="false" width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g id="akar-icons_github-fill">
                        <path id="Path" fillRule="evenodd" clipRule="evenodd" d="M12.3035 0C5.50583 0 0 5.50583 0 12.3035C0 17.7478 3.52188 22.3463 8.41254 23.9765C9.02771 24.0842 9.2584 23.715 9.2584 23.3921C9.2584 23.0999 9.24302 22.131 9.24302 21.1005C6.15176 21.6696 5.35203 20.347 5.10596 19.6549C4.96755 19.3012 4.36775 18.2092 3.84485 17.917C3.41423 17.6863 2.79905 17.1173 3.82947 17.1019C4.79838 17.0865 5.49045 17.9939 5.72114 18.363C6.82846 20.2239 8.59709 19.701 9.30454 19.3781C9.4122 18.5783 9.73516 18.04 10.0889 17.7325C7.35136 17.4249 4.49079 16.3637 4.49079 11.6576C4.49079 10.3196 4.96755 9.21227 5.7519 8.35102C5.62886 8.04343 5.19824 6.78232 5.87493 5.09058C5.87493 5.09058 6.90535 4.76762 9.2584 6.3517C10.2427 6.07487 11.2885 5.93645 12.3343 5.93645C13.3801 5.93645 14.4259 6.07487 15.4102 6.3517C17.7632 4.75224 18.7936 5.09058 18.7936 5.09058C19.4703 6.78232 19.0397 8.04343 18.9167 8.35102C19.701 9.21227 20.1778 10.3042 20.1778 11.6576C20.1778 16.3791 17.3018 17.4249 14.5643 17.7325C15.0103 18.1169 15.3948 18.8552 15.3948 20.0086C15.3948 21.6542 15.3794 22.9768 15.3794 23.3921C15.3794 23.715 15.6101 24.0995 16.2253 23.9765C18.6676 23.1519 20.79 21.5821 22.2936 19.4882C23.7972 17.3941 24.6063 14.8814 24.6071 12.3035C24.6071 5.50583 19.1012 0 12.3035 0Z" fill="currentColor"/>
                        </g>
                        </svg>
                     </a>
                  </li>
                  <li>
                     <a href="https://www.frontendmentor.io/profile/Adienbob" target="_blank" rel="noopener noreferrer" aria-label="Frontend Mentor profile">
                        <svg aria-hidden="true" focusable="false" width="25" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g id="simple-icons_frontendmentor">
                        <path id="Shape" fillRule="evenodd" clipRule="evenodd" d="M5.33927 3.3042C4.19961 3.3042 3.27244 4.23017 3.27244 5.36833C3.27244 6.50724 4.19961 7.4338 5.33927 7.4338C6.47669 7.4338 7.40204 6.50724 7.40204 5.36833C7.40204 4.23017 6.47669 3.3042 5.33927 3.3042ZM3.55451 8.99818V20.4515H7.11712L7.11847 8.99818H3.55451ZM9.35261 8.99713V20.4503L12.9071 20.4517L12.9085 14.7845C12.9085 13.3298 13.1619 11.8429 15.0414 11.8429C16.8923 11.8429 16.8923 13.5976 16.8923 14.879V20.4503L20.4509 20.449V14.1689C20.4509 11.3348 19.9335 8.71224 16.1809 8.71224C14.4183 8.71224 13.2649 9.70851 12.8126 10.5618H12.7626L12.7627 8.99713H9.35261ZM22.2235 24H1.76983C0.793944 24 0 23.223 0 22.268V1.73068C0 0.776376 0.793944 0 1.76983 0H22.2235C23.2031 0 24 0.776376 24 1.73068V22.268C24 23.223 23.2031 24 22.2235 24Z" fill="currentColor"/>
                        </g>
                        </svg>
                     </a>
                  </li>
                  <li>
                     <a href="https://www.linkedin.com/in/hussien-walid-127513319/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                        <svg aria-hidden="true" focusable="false" width="25" height="22" viewBox="0 0 25 22" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <g id="simple-icons_frontendmentor">
                        <path id="Shape" fillRule="evenodd" clipRule="evenodd" d="M12.4771 0.000222286C12.2805 0.00398716 12.0933 0.0847106 11.9556 0.225057C11.818 0.365403 11.7409 0.554152 11.7409 0.750737V15.0166C11.7409 15.2157 11.82 15.4067 11.9607 15.5474C12.1015 15.6882 12.2924 15.7672 12.4914 15.7672C12.6905 15.7672 12.8814 15.6882 13.0222 15.5474C13.1629 15.4067 13.2419 15.2157 13.2419 15.0166V0.750737C13.242 0.651054 13.2221 0.552355 13.1836 0.460423C13.1451 0.368479 13.0886 0.285147 13.0175 0.215276C12.9464 0.145404 12.862 0.0904071 12.7694 0.0534842C12.6768 0.0165614 12.5778 -0.00154942 12.4781 0.000222286H12.4771ZM23.8333 4.27365C23.7352 4.27648 23.6388 4.29842 23.5492 4.33825L17.1083 7.21316C16.9765 7.2727 16.8648 7.36898 16.7863 7.49046C16.7079 7.61195 16.6662 7.75347 16.6662 7.89806C16.6662 8.04266 16.7079 8.18418 16.7863 8.30567C16.8648 8.42715 16.9765 8.52343 17.1083 8.58296L23.5492 11.4671C23.646 11.5106 23.7507 11.5334 23.8568 11.5338C24.0284 11.5333 24.1946 11.4738 24.3278 11.3657C24.461 11.2574 24.553 11.1068 24.5886 10.939C24.6243 10.7711 24.6013 10.5962 24.5235 10.4432C24.4457 10.2902 24.3179 10.1685 24.1613 10.0983L19.2543 7.89909L24.1613 5.70804C24.3425 5.62646 24.484 5.47655 24.5551 5.29101C24.6262 5.10546 24.6211 4.89934 24.5407 4.7176C24.4798 4.58201 24.3802 4.46748 24.2542 4.38848C24.1283 4.30947 23.9818 4.26951 23.8333 4.27365ZM0.429273 9.50503C0.533841 9.45551 0.648443 9.43083 0.764126 9.43293V9.43395C0.927639 9.43714 1.08563 9.49366 1.21408 9.59489C1.34252 9.69613 1.43438 9.83655 1.47568 9.99479C2.26122 13.0039 4.02274 15.6674 6.48428 17.568C8.94582 19.4687 11.9683 20.4991 15.0782 20.4979C15.2773 20.4979 15.4682 20.577 15.609 20.7177C15.7497 20.8585 15.8287 21.0494 15.8287 21.2484C15.8287 21.4474 15.7497 21.6384 15.609 21.7791C15.4682 21.9199 15.2773 21.9989 15.0782 21.9989C7.99552 21.9989 1.80377 17.217 0.0238639 10.3711C-0.00508066 10.2591 -0.00773299 10.1418 0.0161141 10.0286C0.0399612 9.91541 0.0896619 9.80925 0.161333 9.71841C0.233005 9.62758 0.324707 9.55455 0.429273 9.50503Z" fill="currentColor"/>
                        </g>
                        </svg>
                     </a>
                  </li>
               </ul>
            </nav>
         </footer>
      </>
   )
}