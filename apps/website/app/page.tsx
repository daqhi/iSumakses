import { ArrowRight } from "lucide-react";

import "./globals.css";


export default function Home() {
  return (
    <div>
      <HeroBanner />
      <Stats />
      <WhatWeDo />
      <Question />
    </div>
  );
}

function HeroBanner() {
  return (
    <div className="flex flex-row bg-gradient-to-tr from-color2 to-color1 p-20 h-145">
      <div className="w-4/9">
        <h1 className="text-[70px] font-bold mb-4 text-white leading-none">
          Empowering Filipino Youth for a Digital Future
        </h1>
        <p className="text-white w-120 text-lg">
          Building digitally smart and financially equipped youth
          who practice safe online habits, save their first peso,
          and spark change in their communities.
        </p>

        <div className="flex space-x-4 mt-5">
          <button className="bg-white text-color3 font-bold py-3 px-6 rounded-xl mt-6 hover:shadow-lg hover:bg-gray-100 transition duration-300">
            Get Involved
            <ArrowRight className="ml-2 inline h-5" strokeWidth={"2.5px"} />
          </button>
          <button className="bg-[#ffffff00] border-2 text-white text-color1 font-bold py-3 px-6 rounded-xl mt-6 hover:bg-[#ffffff33] hover:shadow-md transition duration-300">
            View Programs
          </button>
        </div>
      </div>

      <div className="w-5/9 flex items-center justify-end">
        <img src="/images/herobannerpic.jpg" alt="Hero Image" className="w-4/5 h-auto rounded-2xl" />
      </div>
    </div>
  )
}

function Stats() {
  const stats = [
    { label: "Youth Empowered", value: "10,000+" },
    { label: "Programs Conducted", value: "25" },
    { label: "Communities Reached", value: "10+" },
    { label: "Partner Organizations", value: "10" },
  ];
  
  return (
    // to fix shadow  
    <div className="bg-white h-40 shadow-lg"> 
      <div className="flex justify-center space-x-30 py-5">
        {stats.map((stat, index) => (
          <div key={index} className="text-center my-4">
            <div className="text-[70px] font-bold text-color3 leading-none">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// TO FIXX: ui and content
function WhatWeDo() {
  const whatWeDoItems = [
    {
      title: "Digital Literacy Workshops",
      description: "Interactive sessions that teach youth how to navigate the digital world safely and effectively.",
      image: "/images/whatwedo1.avif",
    },
    {
      title: "Financial Literacy Programs",
      description: "Educational programs that equip youth with essential financial skills for a secure future.",
      image: "/images/whatwedo1.avif",
    },
    {
      title: "Community Engagement",
      description: "Initiatives that encourage youth to apply their digital and financial skills to create positive change in their communities.",
      image: "/images/whatwedo1.avif",
    }
  
  ]
  return (
    <div className="bg-gray-100 pb-10">
      <h3>TO FIXX</h3>
      <img src='/branding/LOGO.png' alt="iSumakses Logo" className="h-50 w-auto mx-auto" />
      <h2 className="text-4xl font-bold text-center ">What We Do</h2>
      <p className="text-center max-w-2xl mx-auto w-120 text-gray-500"> With i-SUMAKSES, Learning happens offline and face-to-face.</p>

      <div className="flex justify-center space-x-10 px-20 mt-10">
        {whatWeDoItems.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-md">
            <img src={item.image} alt={item.title} className="w-60 h-80 object-cover rounded-2xl" />
            <div>
              <h3 className="text-2xl font-bold mt-4">{item.title}</h3>
              <p className="text-gray-600 mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      
    </div>
  )
}


function Question() {
  return (
    <div className="py-10 bg-gradient-to-r from-color1 to-color2 text-white">
      <h1 className="text-4xl font-bold text-center">Ready to make a difference?</h1>
      <p className="text-center max-w-2xl mx-auto leading-tight mt-4 text-lg">
        Join us in empowering youth and transforming communities across the Philippines.
        Step by step, we build a generation that is digitally aware,
        scam proof, and smart with money.
      </p>
    </div>
  )
}
