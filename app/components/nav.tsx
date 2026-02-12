import Link from "next/link";

export default function Navbar() {
    return (
    <nav style={{ display: "flex", gap: "20px" }}>
        <img src="C:\Users\Abdelrahman Mekkawy\next-task\app\components\df.png" alt="" />
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/projects">Projects</Link>
    </nav>
    );
}
