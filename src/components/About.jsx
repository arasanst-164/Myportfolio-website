import aboutImg from '../assets/img2.png'

export default function About() {

  const config = {
    line1: "HI, MY NAME IS TAMILARSAN.S I AM A FULL-STACK WEB DEVELOPER. I BUILT BEAUTIFUL WEBSITES WITH REACT.JS AND TAILWIND CSS",
    line2: "I AM PROFICIENT IN FRONTEND SKILLS LIKE HTML, CSS, JS, REACT.JS, TAILWIND",
    line3: "I AM PROFICIENT IN BACKEND SKILLS LIKE PYTHON, SQL",
  }

  return (
    <section className='flex flex-col md:flex-row bg-secondary px-5 text-white items-center' id='about'>

      <div className='py-5 md:w-1/2'>
        <img src={aboutImg} alt="about me" />
      </div>

      <div className='md:w-1/2 flex justify-center'>
        <div className='flex flex-col justify-center font-hero-font'>

          <h1 className='text-4xl border-b-4 border-primary mb-5 w-[190px] font-bold'>
            ABOUT ME
          </h1>

          <p className='pb-6'>{config.line1}</p>
          <p className='pb-6'>{config.line2}</p>
          <p>{config.line3}</p>

        </div>
      </div>

    </section>
  )
}