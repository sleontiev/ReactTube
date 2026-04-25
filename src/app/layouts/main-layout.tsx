import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import { SidebarProvider, SidebarTrigger } from "@/shared/ui/sidebar"
import { AppSidebar } from "@/widgets/app-sidebar/ui/app-sidebar"
import { Outlet } from "@tanstack/react-router"

export const MainLayout = () => {
    return (
        <SidebarProvider>
            <AppSidebar />
            <div className="flex flex-col w-full min-h-screen">
                <header className="flex items-center gap-2 py-2 px-2 w-full border-b">
                    <SidebarTrigger />
                    <Input placeholder="Поиск видео" className="ml-4" />
                    <Button className="ml-auto">
                        Найти
                    </Button>
                </header>
                <main className="flex-1 p-4">
                    <Outlet />
                </main>
            </div>
        </SidebarProvider>
    )
}