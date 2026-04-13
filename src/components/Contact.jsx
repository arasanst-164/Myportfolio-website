export default function Contact() {
  return (
    <section className='flex flex-col bg-primary px-5 py-32 text-white' id='contact'>

      <div className='flex flex-col items-center text-center max-w-xl mx-auto'>

        <h1 className='text-4xl border-b-4 border-secondary mb-5 w-[130px] font-bold'>
          Contact
        </h1>

        <p className='pb-5'>
          If you want to discuss more in detail, please contact me.
        </p>

        <p className='py-2'>
          <span className='font-bold'>Email :</span>
          <a href="mailto:arasanst164@gmail.com" className="ml-2 hover:underline">
            arasanst164@gmail.com
          </a>
        </p>

        <p className='py-2'>
          <span className='font-bold'>Phone No :</span>
          <a href="tel:7806934740" className="ml-2 hover:underline">
            7806934740
          </a>
        </p>

      </div>

    </section>
  )
}