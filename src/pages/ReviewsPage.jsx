import EmptyReviews from '../components/EmptyReviews';
import ReviewsGrid from '../components/ReviewsGrid';

const ReviewsPage = ({ movies, deleteMovie }) => {
    return movies.length === 0
        ? <EmptyReviews />
        : <ReviewsGrid movies={movies} deleteMovie={deleteMovie} />;
};

export default ReviewsPage;