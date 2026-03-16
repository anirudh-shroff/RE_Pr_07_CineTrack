import { Link } from 'react-router-dom';

const SideDrawer = ({ open = false, handleClose }) => {
    return (
        <>
            <div
                onClick={handleClose}
                className={`fixed inset-0 z-10 bg-black/50 transition-opacity ${
                    open ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
            />
            <div
                className={`fixed left-0 top-0 z-20 min-h-screen min-w-[17rem] bg-gray-950 text-gray-200 p-5 transition-transform duration-200 ${
                    open ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex w-full items-center justify-between mb-8">
                    <Link
                        to="/"
                        onClick={handleClose}
                        className="inline-flex items-center gap-2 text-xl font-bold text-white"
                        aria-label="CineTrack logo"
                    >
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400 text-base">
                            🎬
                        </span>
                        CineTrack
                    </Link>
                    <button onClick={handleClose} className="text-gray-400 hover:text-white transition">
                        <i className="ri-close-large-fill text-lg"></i>
                    </button>
                </div>

                <ul className="flex flex-col gap-6">
                    {[
                        { to: '/', label: 'Home' },
                        { to: '/reviews', label: 'My Reviews' },
                        { to: '/add', label: 'Add Movie' },
                        { to: '/about', label: 'About' }
                    ].map(({ to, label }) => (
                        <li key={to} onClick={handleClose}>
                            <Link
                                to={to}
                                className="text-lg font-semibold text-gray-400 hover:text-amber-400 transition"
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default SideDrawer;
