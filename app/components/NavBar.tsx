import { Menu } from "lucide-react"

export function NavBar() {
    return (
        <div className="flex h-20 justify-center items-center text-2xl p-5 shadow-sm bg-white">
            <Menu /> {/* Available for mobile only - create side popup when clicked, replace with 'X' to close */}
            <h1 className="flex flex-1 items-center justify-center">PedalRank</h1>
        </div>
    )
}