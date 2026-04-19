import { Quote } from 'lucide-react';

const reviews = [
  {
    name: "Eleanor Sterling",
    location: "London, UK",
    text: "The Villa experience was beyond anything we've encountered. The staff didn't just meet our needs; they anticipated them before we even spoke. Truly a masterclass in luxury.",
    category: "Villa Comfort"
  },
  {
    name: "Marcus Thorne",
    location: "New York, USA",
    text: "As a frequent traveler, I'm rarely surprised, but the Riverside Cottage left me speechless. Waking up to the valley mist through those glass walls is a core memory now.",
    category: "Scenic Stay"
  },
  {
    name: "Sophia Rossi",
    location: "Milan, Italy",
    text: "The dining at L'Orchid Noir rivaled the best Michelin-star kitchens in Europe. Every dish told a story of the valley. Exquisite wine pairings and impeccable service.",
    category: "Fine Dining"
  },
  {
    name: "David & Sarah Chen",
    location: "Singapore",
    text: "We spent our anniversary here and it was perfect. The bonfire evening under the stars was the most romantic experience of our lives. We are already planning our return.",
    category: "Couple Retreat"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="section bg-beige overflow-hidden">
      <div className="container">
        
        <div className="section-header reveal-up">
          <span className="text-overline text-gold">Guest Experiences</span>
          <h2 className="heading-1 testimonial-main-title">Stories from the Valley</h2>
          <p className="text-body" style={{ maxWidth: '600px', margin: '0 auto' }}>
            We pride ourselves on creating moments that transcend the ordinary. Hear from those who have called Villa Kashyap their home away from home.
          </p>
        </div>

        <div className="testimonials-grid-luxury">
          {reviews.map((review, index) => (
            <div 
              key={review.name} 
              className="testimonial-card-premium reveal-up" 
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="testimonial-card-header">
                <div className="quote-box-minimal">
                  <Quote size={20} className="text-gold" />
                </div>
                <span className="testimonial-category text-overline">{review.category}</span>
              </div>
              
              <p className="testimonial-text-premium italic">
                "{review.text}"
              </p>
              
              <div className="testimonial-card-footer">
                <div className="author-info">
                  <h4 className="author-name">{review.name}</h4>
                  <span className="author-loc text-overline">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
