const AboutPage = () => {
    return (
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            <div>
                <div className="h-64 overflow-hidden rounded-2xl bg-gray-100 shadow-lg md:h-auto">
                    <img
                        src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=900&auto=format&fit=crop"
                        loading="lazy"
                        alt="Film reels and cinema"
                        className="h-full w-full object-cover object-center"
                    />
                </div>
            </div>

            <div className="md:pt-8">
                <p className="text-center font-bold text-amber-400 md:text-left uppercase tracking-widest text-sm">
                    What is CineTrack?
                </p>
                <h1 className="mb-4 text-center text-2xl font-bold text-gray-800 dark:text-gray-200 sm:text-3xl md:mb-6 md:text-left">
                    Your cinematic memory, organized
                </h1>
                <p className="mb-6 text-gray-500 dark:text-gray-300 sm:text-lg md:mb-8">
                    CineTrack is a personal movie review and tracking app designed for film lovers who want to remember
                    what they've watched, how they felt about it, and what's next on their list.
                    <br />
                    <br />
                    Whether you're a casual viewer or a dedicated cinephile, CineTrack gives you a clean, distraction-free
                    space to log films, write honest reviews, and rate everything from blockbusters to hidden gems.
                </p>
                <h2 className="mb-2 text-center text-xl font-semibold text-gray-800 dark:text-gray-200 sm:text-2xl md:mb-4 md:text-left">
                    Built with purpose
                </h2>
                <p className="mb-6 text-gray-500 sm:text-lg md:mb-8 dark:text-gray-300">
                    This app was built to demonstrate modern React development practices — routing, state management,
                    localStorage persistence, and form validation — wrapped in a cinema-inspired design. Every feature
                    is intentional, every interaction considered.
                </p>
            </div>
        </div>
    );
};

export default AboutPage;