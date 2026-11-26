import { useParams } from 'react-router';
import ReviewList from '../components/reviews/ReviewList';

const ReviewsPage = () => {
   const { productId } = useParams();
   const id = Number(productId);

   if (!Number.isInteger(id) || id <= 0) {
      return <p className='text-red-500'>Invalid product ID.</p>;
   }

   return <ReviewList productId={id} />;
};

export default ReviewsPage;
