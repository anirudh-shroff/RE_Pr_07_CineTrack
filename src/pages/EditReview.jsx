import ReviewForm from '../components/ReviewForm';
import { useParams } from 'react-router-dom';
import NotFound from './NotFound';

const EditReview = ({ movies, updateMovie }) => {
    const { id } = useParams();
    if (!id) return <NotFound />;

    const movie = movies.find(m => String(m.id) === id);
    if (!movie) return <NotFound />;

    return (
        <div>
            <h3 className="mb-8 text-center text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Edit Review
            </h3>
            <ReviewForm updateMovie={updateMovie} movieData={movie} />
        </div>
    );
};

export default EditReview;
