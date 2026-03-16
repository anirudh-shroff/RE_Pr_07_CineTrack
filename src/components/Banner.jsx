import { Link } from 'react-router-dom';

const Banner = () => {
    return (
        <section className="flex flex-col justify-between gap-6 sm:gap-10 md:gap-16 lg:flex-row items-center">
            <div className="flex flex-col justify-center sm:text-center lg:py-8 lg:text-left xl:w-5/12 xl:py-8">
                <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-400">
                    Your Personal Film Journal
                </p>
                <h1 className="mb-8 text-4xl font-bold text-gray-900 dark:text-gray-100 sm:text-5xl md:mb-12 md:text-6xl leading-tight">
                    Track Every Film You've Ever Loved
                </h1>
                <p className="mb-6 leading-relaxed text-gray-500 dark:text-gray-400 md:mb-8 lg:w-4/5 xl:text-lg">
                    Rate movies, write reviews, and build your personal watchlist — all in one place. CineTrack is your
                    cinematic diary, built for real film lovers.
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
                    <Link
                        to="/reviews"
                        className="inline-block rounded-xl bg-amber-400 px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-amber-500 active:bg-amber-600 md:text-base"
                    >
                        View My Reviews
                    </Link>
                    <Link
                        to="/add"
                        className="inline-block rounded-xl bg-gray-100 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 px-8 py-3 text-center text-sm font-semibold text-gray-600 transition hover:bg-gray-200 md:text-base"
                    >
                        Add a Movie
                    </Link>
                </div>
            </div>

            <div className="h-80 xl:h-96 overflow-hidden rounded-2xl bg-gray-100 shadow-xl lg:h-96 w-full xl:w-6/12">
                <img
                    src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900&auto=format&fit=crop"
                    loading="lazy"
                    alt="Cinema theatre seats"
                    className="h-full w-full object-cover object-center"
                />
            </div>
        </section>
    );
};

export default Banner;