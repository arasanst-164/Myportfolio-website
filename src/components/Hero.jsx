import DevImg from '../assets/img1.png';
import { AiOutlineTwitter, AiOutlineLinkedin, AiOutlineInstagram, AiOutlineGithub } from "react-icons/ai";

export default function Hero() {

  const config = {
    sub: "I'M A FULL-STACK DEVELOPER",
    soc: {
      twitter: 'https://x.com/TAMILARASA95203',
      link: 'https://www.linkedin.com/in/s-tamil-arasan-89a50427b',
      insta: 'https://www.instagram.com/tamilarasan_official_one/',
      github: 'https://github.com/arasanst-164',
    }
  }

  return (
    <section className='flex flex-col md:flex-row px-5 py-32 bg-primary text-white justify-center items-center'>

      {/* Left */}
      <div className='md:w-1/2 flex flex-col'>

        <h1 className='text-6xl font-hero-font leading-tight'>
          Hi,<br />
          <span className='text-white'>I'M TAMILARSAN</span>
        </h1>

        <p className='text-2xl mt-2'>{config.sub}</p>

        {/* Social Icons */}
        <div className='flex py-5 gap-5'>

          <a href={config.soc.twitter} target="_blank" rel="noopener noreferrer" className='hover:text-black transition'>
            <AiOutlineTwitter size={40} />
          </a>

          <a href={config.soc.link} target="_blank" rel="noopener noreferrer" className='hover:text-black transition'>
            <AiOutlineLinkedin size={40} />
          </a>

          <a href={config.soc.insta} target="_blank" rel="noopener noreferrer" className='hover:text-black transition'>
            <AiOutlineInstagram size={40} />
          </a>

          <a href={config.soc.github} target="_blank" rel="noopener noreferrer" className='hover:text-black transition'>
            <AiOutlineGithub size={40} />
          </a>

        </div>

      </div>

      {/* Right */}
      <div className='md:w-1/3 flex justify-center mt-10 md:mt-0'>
        <img src={DevImg} alt="Developer" />
      </div>

    </section>
  )
}