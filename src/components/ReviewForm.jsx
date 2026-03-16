import { useState } from 'react';
import { Link } from 'react-router-dom';

const ReviewForm = ({ addMovie, updateMovie, movieData }) => {
    const defaultFormData = {
        mv_title: '',
        mv_director: '',
        mv_review: '',
        mv_genre: '',
        mv_year: '',
        mv_rating: '',
        mv_date: '',
        mv_runtime: '',
        mv_status: 'watched'
    };

    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState(movieData || defaultFormData);
    const { mv_title, mv_director, mv_review, mv_genre, mv_year, mv_rating, mv_date, mv_runtime, mv_status } = formData;

    const handleChange = e => {
        const { name, value } = e.target;
        setErrors({ ...errors, [name + 'Error']: '' });
        setFormData({ ...formData, [name]: value });
    };

    const handleRating = val => {
        setErrors({ ...errors, mv_ratingError: '' });
        setFormData({ ...formData, mv_rating: val });
    };

    const handleErrors = () => {
        const errorList = {};
        if (!mv_title.trim()) errorList.mv_titleError = 'Please enter a valid movie title.';
        if (!mv_director.trim()) errorList.mv_directorError = 'Please enter the director\'s name.';
        if (!mv_review.trim()) errorList.mv_reviewError = 'Please write a short review.';
        if (!mv_genre) errorList.mv_genreError = 'Please select a genre.';
        if (!mv_year) errorList.mv_yearError = 'Please enter the release year.';
        if (!mv_rating) errorList.mv_ratingError = 'Please select a star rating.';
        if (!mv_date) errorList.mv_dateError = 'Please select the date you watched it.';
        if (!mv_runtime) errorList.mv_runtimeError = 'Please enter the runtime in minutes.';
        if (Object.keys(errorList).length === 0) return true;
        setErrors(errorList);
        return false;
    };

    const handleSubmit = e => {
        e.preventDefault();
        const valid = handleErrors();
        if (valid) {
            movieData ? updateMovie(formData) : addMovie({ ...formData, id: Date.now() });
        }
    };

    const stars = [1, 2, 3, 4, 5];

    return (
        <form
            className="mx-auto grid max-w-3xl gap-5 text-gray-700 sm:grid-cols-2"
            noValidate
            onSubmit={handleSubmit}
        >
            {/* Movie Title */}
            <div className="col-span-2">
                <label htmlFor="mv_title" className="label-custom">Movie Title *</label>
                <input
                    type="text"
                    name="mv_title"
                    id="mv_title"
                    className="input-custom"
                    placeholder="e.g. Inception"
                    value={mv_title}
                    onChange={handleChange}
                />
                {errors.mv_titleError && <p className="mt-1 text-sm text-red-400">{errors.mv_titleError}</p>}
            </div>

            {/* Director */}
            <div className="col-span-2 md:col-span-1">
                <label htmlFor="mv_director" className="label-custom">Director *</label>
                <input
                    type="text"
                    name="mv_director"
                    id="mv_director"
                    className="input-custom"
                    placeholder="e.g. Christopher Nolan"
                    value={mv_director}
                    onChange={handleChange}
                />
                {errors.mv_directorError && <p className="mt-1 text-sm text-red-400">{errors.mv_directorError}</p>}
            </div>

            {/* Release Year */}
            <div className="col-span-2 md:col-span-1">
                <label htmlFor="mv_year" className="label-custom">Release Year *</label>
                <input
                    type="number"
                    name="mv_year"
                    id="mv_year"
                    className="input-custom"
                    placeholder="e.g. 2010"
                    min="1888"
                    max="2099"
                    value={mv_year}
                    onChange={handleChange}
                />
                {errors.mv_yearError && <p className="mt-1 text-sm text-red-400">{errors.mv_yearError}</p>}
            </div>

            {/* Genre */}
            <div className="col-span-2 md:col-span-1">
                <label htmlFor="mv_genre" className="label-custom">Genre *</label>
                <select
                    name="mv_genre"
                    id="mv_genre"
                    className="input-custom-select"
                    value={mv_genre}
                    onChange={handleChange}
                >
                    <option value="">Select a Genre</option>
                    <option value="1">Action / Adventure</option>
                    <option value="2">Comedy</option>
                    <option value="3">Drama</option>
                    <option value="4">Biography / History</option>
                    <option value="5">Thriller / Crime</option>
                    <option value="6">Sci-Fi / Fantasy</option>
                    <option value="7">Horror</option>
                    <option value="8">Animation</option>
                    <option value="9">Documentary</option>
                    <option value="10">Romance</option>
                </select>
                {errors.mv_genreError && <p className="mt-1 text-sm text-red-400">{errors.mv_genreError}</p>}
            </div>

            {/* Runtime */}
            <div className="col-span-2 md:col-span-1">
                <label htmlFor="mv_runtime" className="label-custom">Runtime (minutes) *</label>
                <input
                    type="number"
                    name="mv_runtime"
                    id="mv_runtime"
                    className="input-custom"
                    placeholder="e.g. 148"
                    value={mv_runtime}
                    onChange={handleChange}
                />
                {errors.mv_runtimeError && <p className="mt-1 text-sm text-red-400">{errors.mv_runtimeError}</p>}
            </div>

            {/* Date Watched */}
            <div className="col-span-2 md:col-span-1">
                <label htmlFor="mv_date" className="label-custom">Date Watched *</label>
                <input
                    type="date"
                    name="mv_date"
                    id="mv_date"
                    className="input-custom-select"
                    value={mv_date}
                    onChange={handleChange}
                />
                {errors.mv_dateError && <p className="mt-1 text-sm text-red-400">{errors.mv_dateError}</p>}
            </div>

            {/* Watch Status */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-center md:items-start">
                <p className="label-custom">Watch Status *</p>
                <div className="flex flex-col gap-2 mt-1">
                    {['watched', 'watchlist', 'rewatched'].map(status => (
                        <div key={status} className="flex items-center gap-2">
                            <input
                                type="radio"
                                name="mv_status"
                                id={`status-${status}`}
                                className="radio-custom"
                                value={status}
                                checked={mv_status === status}
                                onChange={handleChange}
                            />
                            <label htmlFor={`status-${status}`} className="capitalize dark:text-gray-300 cursor-pointer">
                                {status}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Star Rating */}
            <div className="col-span-2 flex flex-col items-center md:items-start">
                <p className="label-custom">Your Rating *</p>
                {errors.mv_ratingError && <p className="text-sm text-red-400 mb-1">{errors.mv_ratingError}</p>}
                <div className="flex gap-2 mt-1">
                    {stars.map(star => (
                        <button
                            type="button"
                            key={star}
                            onClick={() => handleRating(String(star))}
                            className={`text-3xl transition-transform hover:scale-110 focus:outline-none ${
                                Number(mv_rating) >= star ? 'text-amber-400' : 'text-gray-300 dark:text-gray-600'
                            }`}
                            aria-label={`Rate ${star} stars`}
                        >
                            ★
                        </button>
                    ))}
                </div>
            </div>

            {/* Review Text */}
            <div className="col-span-2">
                <label htmlFor="mv_review" className="label-custom">Your Review *</label>
                <textarea
                    name="mv_review"
                    id="mv_review"
                    rows={4}
                    className="input-custom resize-none"
                    placeholder="What did you think of this film?"
                    value={mv_review}
                    onChange={handleChange}
                />
                {errors.mv_reviewError && <p className="mt-1 text-sm text-red-400">{errors.mv_reviewError}</p>}
            </div>

            {/* Actions */}
            <div className="col-span-2 flex items-center justify-center gap-8">
                <button
                    type="submit"
                    className="inline-block rounded-xl bg-amber-400 mt-6 px-12 py-3 text-center text-sm font-semibold text-white outline-none transition duration-100 hover:bg-amber-500 active:bg-amber-600 md:text-base cursor-pointer"
                >
                    {movieData ? 'Update Review' : 'Add Movie'}
                </button>
                {movieData && (
                    <Link
                        to="/reviews"
                        className="inline-block rounded-xl bg-red-400 mt-6 px-12 py-3 text-center text-sm font-semibold text-white outline-none transition duration-100 hover:bg-red-500 active:bg-red-600 md:text-base cursor-pointer"
                    >
                        Cancel
                    </Link>
                )}
            </div>
            <span className="text-sm text-gray-500 col-span-2">* Required</span>
        </form>
    );
};

export default ReviewForm;
