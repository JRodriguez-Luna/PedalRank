import Link from "next/link";

export default function LandingPage() {
    return (
        <div>
            <h1>Welcome to Pedal Rank Next</h1>
            <p>Your startup page content here</p>
            <Link href={'/dashboard'}>Go to Dashboard</Link>
        </div>
    );
}
