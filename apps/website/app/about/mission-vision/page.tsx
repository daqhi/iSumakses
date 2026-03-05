import EyeAnimation from "@/app/components/icon-animations/EyeAnimation";
import TargetAnimation from "@/app/components/icon-animations/TargetAnimation";


export default function Overview() {
    return (
        <div className="flex flex-col items-center px-20 py-10 space-y-5">
            <section className="flex flex-row items-center gap-10 bg-green-100/80 px-10 py-5 rounded-2xl w-5/6">
                <div className="flex items-center justify-center w-60 h-60 flex-shrink-0">
                    <EyeAnimation />
                </div>
                <div>
                    <h3 className="text-4xl font-semibold text-green-500 pb-5">Our Vision</h3>
                    <p className="text-lg">
                        A generation of digitally smart and financially empowered youth who are resilient,
                        responsible, and ready to build a sustainable and secure digital future.
                    </p>
                </div>
            </section>
            <section className="flex flex-row items-center gap-10 bg-blue-100/80 px-10 py-10 rounded-2xl w-5/6">
                <div className="flex items-center justify-center w-60 h-60 flex-shrink-0">
                    <TargetAnimation />
                </div>
                <div className="flex flex-col pr-5">
                    <h3 className="text-4xl font-semibold text-blue-500 pb-5">Our Mission</h3>
                    <p className="text-lg">
                        To empower youth with the digital and financial literacy skills needed for safe, responsible, 
                        and informed participation in today’s connected world. We cultivate digital resilience and 
                        financial confidence through creative education, interactive learning, and inclusive 
                        partnerships that promote awareness, savings, and sustainability.
                    </p>

                    <p className="font-bold text-blue-500 pt-10">We achieve this by:</p>
                    <div className="list-disc pl-5">
                        <li>Promoting safe and responsible digital behavior</li>
                        <li>Combating scams and misinformation</li>
                        <li>Strengthening youth financial literacy</li>
                        <li>Partnering with schools and cooperatives</li>
                        <li>Ensuring equal access to digital and financial learning for all youth</li>
                    </div>
                </div>
            </section>


        </div>
    )
}