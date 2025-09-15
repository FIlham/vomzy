"use server"
import { formatDuration } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import YTMusic from "ytmusic-api"

export default async function page({
    searchParams,
}: {
    searchParams: Promise<{ query: string }>
}) {
    const query = (await searchParams).query
    const music = new YTMusic()
    await music.initialize()
    const results = await music.searchSongs(query)

    return (
        <section id="search" className="px-6 py-4">
            <h1 className="text-4xl font-bold text-center">Result for {query}</h1>
            <hr className="my-4 text-foreground" />
            <div className="flex flex-col">
                {results.map((x, i) => {
                    return <Link href={"/music/" + x.videoId} className="flex gap-2 py-4 border-b-1 border-foreground/70" key={i}>
                        <Image alt="music thumbnail" unoptimized src={x.thumbnails.slice(-1)[0].url} width={0} height={0} className="w-24 h-24 rounded-sm" />
                        <div className="flex flex-col gap-2">
                            <h3 className="text-xl font-semibold">{x.name}</h3>
                            <p>{x.artist.name}</p>
                            <p>{formatDuration(x.duration||0)}</p>
                        </div>
                    </Link>
                })}
            </div>
        </section>
    )
}