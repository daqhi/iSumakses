import CmsPage from "@/app/components/CmsPage"

export const metadata = {
    title: "Our History",
    description: "The journey of i-Sumakses: Empowering youth through digital and financial literacy in the Philippines.",
}

export default function History() {
    return <CmsPage slug="about/history" fallbackTitle="Our History" />
}