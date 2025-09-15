"use server"

import axios from "axios"
import Innertube from "youtubei.js"

export default async function page({params}:{params:Promise<{id:string}>}) {
    const id = await (await params).id
    const yt = await Innertube.create()
    const info = (await yt.getInfo(id))
    axios.post(info.streaming_data?.server_abr_streaming_url!)
    .then((res) => console.log(res))

    return <h1>Your music ID is {id}</h1>
}