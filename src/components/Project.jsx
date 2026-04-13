import projectImg from '../assets/projectf.png';
import proEcommerce from '../assets/E-commerce.png'

export default function Project() {

  const projects = [
    {
      title: "Student Management System",
      image: projectImg,
      link: "https://github.com/arasanst-164/Student-Management-System.git",
      description: [
        "Built a Student Management System using Django to manage student records and courses.",
        "Implemented CRUD operations and search functionality using Django ORM.",
        "Responsive UI using Tailwind CSS.",
        "Used Django Admin for authentication and backend management."
      ]
    },

    {
      title: "E-Commerce Product Page",
      image: proEcommerce, 
      link: "https://github.com/arasanst-164/E-commerce.git",
      description: [
        "Developed a multi-page e-commerce web application with modern UI.",
        "Integrated product data using DummyJSON API with fetch and useEffect.",
        "Features: product listing, search filter, product details page, cart & wishlist.",
        "Used Context API for global state management (Cart & Wishlist).",
        "Implemented React Router for navigation between pages.",
        "Added login UI and payment page flow."
      ]
    }
  ];

  return (
    <section className="flex flex-col py-20 px-5 justify-center bg-primary text-white" id='project'>

      {/* Title */}
      <div className="flex justify-center">
        <h1 className='text-4xl border-b-4 border-secondary mb-10 w-[150px] font-bold font-hero-font'>
          Projects
        </h1>
      </div>

      {/* Projects */}
      <div className="grid md:grid-cols-2 gap-10 px-10">

        {projects.map((project, index) => (
          <div key={index} className="bg-secondary p-5 rounded-xl shadow-lg">

            {/* Image */}
            <img
              className="h-[250px] w-full object-cover rounded-lg"
              src={project.image}
              alt={project.title}
            />

            {/* Title */}
            <h2 className="text-2xl font-bold mt-4">
              {project.title}
            </h2>

            {/* Description */}
            <ul className="mt-3 space-y-2 text-sm text-gray-200">
              {project.description.map((item, i) => (
                <li key={i}>➡️ {item}</li>
              ))}
            </ul>

            {/* Button */}
            <div className="mt-5">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-block"
              >
                View Project
              </a>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}