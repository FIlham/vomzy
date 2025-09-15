"use client"
import { Input } from "@/components/ui/input";
import { redirect, RedirectType } from "next/navigation";
import React, { useState } from "react";

export default function page() {
    const [query, setQuery] = useState("")
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        redirect("/search?query=" + query, RedirectType.push)
    }
    return (
        <section id="home" className="flex flex-col max-w-96 h-screen justify-center items-center text-center mx-auto">
            <div>
                <h1 className="font-bold text-4xl mb-2">Vomzy</h1>
                <p>Free Ads, Free Listening</p>
            </div>
            <form action="" onSubmit={handleSubmit}>
                <Input type="text" placeholder="Listening some musics..." className="mt-4 w-full" onChange={(e) => setQuery(e.target.value)} />
            </form>
        </section>
    )
}