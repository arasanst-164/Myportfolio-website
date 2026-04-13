import resume from '../assets/img1,3.png';
import resumePDF from '../assets/Tamilarasan-fr.pdf';

export default function Resume() {

  return (
    <section className='flex flex-col md:flex-row bg-secondary px-5 text-white' id='resume'> 

      <div className='py-5 md:w-1/2 flex justify-center'> 
        <img className='w-[300px]' src={resume} alt="resume" />
      </div>

      <div className='md:w-1/2 flex justify-center'>
        <div className='flex flex-col justify-center'>

          <h1 className='text-4xl border-b-4 border-primary mb-5 w-[120px] font-bold'>
            Resume
          </h1>

          <p className='pb-6'>
            You can View my Resume{" "}
            <a
              href={resumePDF}
              target="_blank"
              rel="noopener noreferrer"
              className='btn'
            >
              Download
            </a>
          </p>

        </div>
      </div>

    </section>
  );
}