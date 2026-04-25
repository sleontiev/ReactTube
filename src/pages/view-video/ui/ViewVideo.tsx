import { VideoItem } from "@/shared/ui/video-item"

export const ViewVideo = () => {
    return (
        <div className="flex gap-2 items-start">
            <div className="w-3/4 border rounded-[var(--radius-lg)]">
                <iframe 
                    className="w-full aspect-video rounded-t-[var(--radius-lg)]"
                    allowFullScreen
                />
                <div className="p-3 text-gray-700 font-medium border-t">
                    Название
                </div>
            </div>
            <div className="w-1/4 gap-4 flex flex-col">
                <VideoItem />
                <VideoItem />
                <VideoItem />
                <VideoItem />
            </div>
        </div>
    )
}