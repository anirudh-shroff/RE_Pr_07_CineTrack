import { Link } from 'react-router-dom';
import SideDrawer from './SideDrawer';
import { useState } from 'react';

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className="mb-12 flex items-center justify-between py-4 md:mb-12 lg:mb-16 xl:mb-8">
            <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-2xl font-bold text-gray-900 md:text-3xl dark:text-gray-100 tracking-tight"
                aria-label="CineTrack logo"
            >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-white text-lg font-black">
                    🎬
                </span>
                CineTrack
            </Link>

            <nav className="hidden gap-10 lg:flex">
                <Link
                    to="/"
                    className="text-lg font-semibold text-gray-600 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition"
                >
                    Home
                </Link>
                <Link
                    to="/reviews"
                    className="text-lg font-semibold text-gray-600 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition"
                >
                    My Reviews
                </Link>
                <Link
                    to="/about"
                    className="text-lg font-semibold text-gray-600 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition"
                >
                    About
                </Link>
            </nav>

            <Link
                to="/add"
                className="hidden rounded-xl bg-amber-400 px-6 py-2 text-sm font-semibold text-white hover:bg-amber-500 transition lg:inline-block"
            >
                + Add Movie
            </Link>

            <button
                onClick={() => setOpen(true)}
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-gray-700 dark:bg-gray-600 px-2.5 py-2 text-sm font-semibold text-white hover:bg-gray-600 lg:hidden"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path
                        fillRule="evenodd"
                        d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                        clipRule="evenodd"
                    />
                </svg>
                Menu
            </button>

            <SideDrawer open={open} handleClose={() => setOpen(false)} />
        </header>
    );
};

export default Navbar;
