'use client'

import AddButton from "@/app/components/AddButton";

export default function AddPartnerButton() {
    return (
        <AddButton 
            title="Partner"
            onClick={() => console.log("vibes")}
        />
    )
}