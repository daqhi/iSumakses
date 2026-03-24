import EyeAnimation from "@/app/components/icon-animations/EyeAnimation";
import TargetAnimation from "@/app/components/icon-animations/TargetAnimation";


export default function Overview() {
    return (
        <div className="flex w-full flex-col items-center  py-10 sm:px-8 lg:px-20 space-y-5">
            <section className="flex w-full max-w-5xl flex-col sm:flex-row items-center gap-2 sm:gap-5 sm:gap-10 bg-green-100/80 px-4 sm:px-10 py-5 rounded-2xl">
                <div className="flex items-center justify-center w-30 h-30 sm:w-60 sm:h-60 flex-shrink-0">
                    <EyeAnimation />
                </div>
                <div className="flex w-full flex-1 flex-col items-center sm:items-start gap-2">
                    <h3 className="text-4xl font-semibold text-green-500 sm:pb-5">Our Vision</h3>
                    <p className="text-sm sm:text-lg text-center sm:text-left">
                        A generation of digitally smart and financially empowered youth who are resilient,
                        responsible, and ready to build a sustainable and secure digital future.
                    </p>
                </div>
            </section>
            <section className="flex w-full max-w-5xl flex-col sm:flex-row items-center gap-2 sm:gap-5 sm:gap-10 bg-blue-100/80 px-4 sm:px-10 py-5 rounded-2xl">
                <div className="flex items-center justify-center w-50 h-50 -my-5 sm:w-60 sm:h-60 flex-shrink-0">
                    <TargetAnimation />
                </div>
                <div className="flex w-full flex-1 flex-col items-center sm:items-start gap-2 sm:py-10">
                    <h3 className="text-4xl font-semibold text-blue-500 sm:pb-5">Our Mission</h3>
                    <p className="text-sm sm:text-lg text-center sm:text-left">
                        To empower youth with the digital and financial literacy skills needed for safe, responsible, 
                        and informed participation in today’s connected world. We cultivate digital resilience and 
                        financial confidence through creative education, interactive learning, and inclusive 
                        partnerships that promote awareness, savings, and sustainability.
                    </p>

                    <p className="font-bold text-blue-500 pt-10">We achieve this by:</p>
                    <div className="list-disc pl-5 text-sm sm:text-lg">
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