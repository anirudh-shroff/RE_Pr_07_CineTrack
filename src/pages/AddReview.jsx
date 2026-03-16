import ReviewForm from '../components/ReviewForm';

const AddReview = ({ addMovie }) => {
    return (
        <div>
            <h3 className="mb-8 text-center text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Add a Movie
            </h3>
            <ReviewForm addMovie={addMovie} />
        </div>
    );
};

export default AddReview;
