import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="py-6 sm:py-8 lg:py-12">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="flex flex-col items-center">
                    <Link
                        to="/"
                        className="mb-8 inline-flex items-center gap-2 text-2xl font-bold text-gray-900 dark:text-gray-100 md:text-3xl"
                        aria-label="CineTrack logo"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-white text-lg">
                            🎬
                        </span>
                        CineTrack
                    </Link>
                    <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400 md:text-base">
                        That's a 404
                    </p>
                    <h1 className="mb-2 text-center text-2xl font-bold text-gray-800 dark:text-gray-200 md:text-3xl">
                        Page not found
                    </h1>
                    <p className="mb-12 max-w-xl text-center text-gray-500 dark:text-gray-400 md:text-lg">
                        The page you're looking for doesn't exist. Maybe it was deleted, or you mistyped the URL.
                    </p>
                    <Link
                        to="/"
                        className="inline-block rounded-xl bg-amber-400 px-8 py-3 text-center text-sm font-semibold text-white hover:bg-amber-500 transition md:text-base"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
