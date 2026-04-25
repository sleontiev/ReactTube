import { VideoItem } from "@/shared/ui/video-item"

export const Main = () => {
    return (
        <div className="grid grid-cols-4 gap-4">
            <VideoItem />
            <VideoItem />
            <VideoItem />
            <VideoItem />
            <VideoItem />
            <VideoItem />
            <VideoItem />
        </div>
    )
}