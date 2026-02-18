import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Star, User, Calendar, MessageSquare, Loader, ArrowLeft } from 'lucide-react';

const Reviews = () => {
  const { practitionerId } = useParams();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [practitioner, setPractitioner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    fetchReviews();
    if (practitionerId) {
      fetchPractitionerDetails();
    }
  }, [practitionerId]);

  const fetchReviews = async () => {
    try {
      const endpoint = practitionerId 
        ? `/reviews/${practitionerId}`
        : '/reviews/my-reviews';
      const response = await api.get(endpoint);
      setReviews(response.data.reviews || []);
    } catch (error) {
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const fetchPractitionerDetails = async () => {
    try {
      const response = await api.get(`/appointments/doctors`);
      const practitioners = response.data.practitioners || [];
      const practitioner = practitioners.find(p => p._id === practitionerId);
      setPractitioner(practitioner);
    } catch (error) {
      console.error('Error fetching practitioner details:', error);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await api.post('/reviews', {
        practitionerId,
        rating: newReview.rating,
        comment: newReview.comment
      });
      
      setNewReview({ rating: 5, comment: '' });
      setShowReviewForm(false);
      fetchReviews();
      fetchPractitionerDetails();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="page-container min-h-screen flex items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-ayur-green" />
      </div>
    );
  }

  return (
    <div className="page-container min-h-screen py-12">
      <div className="container-custom max-w-4xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-gray-600 hover:text-ayur-green transition"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back
        </button>

        {/* Header */}
        <div className="mb-8">
          {practitioner ? (
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-ayur-lightgreen rounded-full flex items-center justify-center text-2xl font-bold text-ayur-darkgreen">
                {practitioner.userId?.name?.charAt(0) || 'D'}
              </div>
              <div className="ml-4">
                <h1 className="text-3xl font-bold text-ayur-darkgreen">
                  {practitioner.userId?.name} - Reviews
                </h1>
                <div className="flex items-center mt-1">
                  {renderStars(Math.round(practitioner.averageRating || 0))}
                  <span className="ml-2 text-gray-600">
                    ({practitioner.totalReviews || 0} reviews)
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <h1 className="text-3xl font-bold text-ayur-darkgreen mb-2">
              {practitionerId ? 'Practitioner Reviews' : 'My Reviews'}
            </h1>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Add Review Form (only on practitioner pages) */}
        {practitionerId && (
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-ayur-darkgreen">Leave a Review</h2>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="btn-secondary"
              >
                {showReviewForm ? 'Cancel' : 'Write Review'}
              </button>
            </div>

            {showReviewForm && (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating
                  </label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="p-1"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= newReview.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Review
                  </label>
                  <textarea
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="input-field"
                    rows="4"
                    placeholder="Share your experience..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <div className="card text-center py-12">
            <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {practitionerId ? 'No Reviews Yet' : 'No Reviews Found'}
            </h3>
            <p className="text-gray-600">
              {practitionerId 
                ? 'Be the first to share your experience!'
                : 'You haven\'t reviewed any practitioners yet.'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-ayur-darkgreen mb-6">
              {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
            </h2>
            
            {reviews.map((review) => (
              <div key={review._id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-600" />
                      </div>
                      <div className="ml-3">
                        <h3 className="font-semibold text-gray-800">
                          {review.patientId?.fullName || 'Anonymous Patient'}
                        </h3>
                        <div className="flex items-center">
                          {renderStars(review.rating)}
                          <span className="ml-2 text-sm text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {review.comment && (
                      <div className="mb-4">
                        <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                          {review.comment}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;
