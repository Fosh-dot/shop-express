import { Star } from "lucide-react";
import "./ProductReviews.css";

// ==========================================
// PRODUCT 1: CARDIO PROJECTOR REVIEWS
// ==========================================

const cardioReviews = [
  {
    name: "Emily R.",
    title: "A fun addition to our home",
    text: "The interactive games make playtime much more exciting. It's a lovely way to keep the kids entertained indoors.",
    date: "Sample review",
  },
  {
    name: "Daniel M.",
    title: "Something different for the kids",
    text: "I like the idea of combining gaming with physical activity. It gives the children something different to enjoy at home.",
    date: "Sample review",
  },
  {
    name: "Sophia L.",
    title: "Keeps everyone engaged",
    text: "The concept is really interesting. The children enjoy taking turns and challenging each other during playtime.",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "Great indoor entertainment",
    text: "A creative entertainment idea for days when going outside isn't convenient. It makes indoor play more active.",
    date: "Sample review",
  },
  {
    name: "Olivia B.",
    title: "A unique gaming experience",
    text: "I love how different this is from ordinary games. It brings movement and entertainment together.",
    date: "Sample review",
  },
  {
    name: "James K.",
    title: "An interesting concept",
    text: "A fun-looking projector that offers a different way to enjoy interactive games and family activities.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 2: HOVERSHOT TARGET GAME REVIEWS
// ==========================================

const hoverShotReviews = [
  {
    name: "Jessica M.",
    title: "Exciting target practice",
    text: "The floating target concept makes ordinary target practice much more interesting. It looks like a fun activity for children.",
    date: "Sample review",
  },
  {
    name: "Andrew K.",
    title: "A creative gift idea",
    text: "I love the idea of a target game that keeps moving. It makes the experience more challenging and entertaining.",
    date: "Sample review",
  },
  {
    name: "Sophia W.",
    title: "Fun for family game time",
    text: "This is such an interesting way to bring everyone together. Taking turns and aiming at the targets makes it exciting.",
    date: "Sample review",
  },
  {
    name: "Daniel P.",
    title: "Something different",
    text: "The hovering targets make this game stand out from regular toy shooting games. A creative concept for indoor entertainment.",
    date: "Sample review",
  },
  {
    name: "Olivia C.",
    title: "Kids will enjoy the challenge",
    text: "The idea of trying to hit moving targets makes the game more engaging. It offers a fun challenge for young players.",
    date: "Sample review",
  },
  {
    name: "Michael R.",
    title: "An entertaining game",
    text: "A playful target game with an interesting design. I like that it gives children something interactive to enjoy.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 3: LUMBEASE SUPPORT BELT REVIEWS
// ==========================================

const lumbeaseReviews = [
  {
    name: "Sarah M.",
    title: "Adjustable and supportive design",
    text: "The adjustable strap design is an interesting feature. I like that the tension can be customized to suit different comfort preferences.",
    date: "Sample review",
  },
  {
    name: "David K.",
    title: "A practical support belt",
    text: "The design looks well thought out, especially the adjustable side pull-cords. It offers a convenient way to adjust the fit.",
    date: "Sample review",
  },
  {
    name: "Rachel T.",
    title: "Easy adjustment",
    text: "I like the simple wrapping and fastening concept. Being able to adjust the compression throughout the day is a useful feature.",
    date: "Sample review",
  },
  {
    name: "Michael B.",
    title: "Comfort-focused design",
    text: "The combination of adjustable tension and targeted lumbar support makes this an interesting everyday support product.",
    date: "Sample review",
  },
  {
    name: "Olivia D.",
    title: "Useful size options",
    text: "Having two size options makes choosing a suitable fit easier. The sizing information is also helpful when comparing measurements.",
    date: "Sample review",
  },
  {
    name: "James W.",
    title: "A thoughtful support design",
    text: "The adjustable straps and customizable compression stand out to me. I appreciate having control over how the belt fits.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 4: SOOTHING MASSAGE THERAPY REVIEWS
// ==========================================

const soothingMassageReviews = [
  {
    name: "Sarah M.",
    title: "A noticeable difference",
    text: "Three years of back pain, so I was skeptical. I didn't feel much at first, but a month of daily use in, the difference is honestly huge.",
    date: "Sample review",
  },
  {
    name: "Jennifer L.",
    title: "More comfortable than expected",
    text: "Wasn't sure it'd help the pain that runs down my leg, but three weeks in it's eased more than I expected. So comfortable. I forget I have it on!",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "Makes long workdays easier",
    text: "After eight hours at my desk my lower back used to be killing me by evening. Now I put this on in the afternoon and I actually make it through the day without that constant ache.",
    date: "Sample review",
  },
  {
    name: "David R.",
    title: "Relaxing after a long day",
    text: "I like having a convenient way to relax at home after a busy day. The combination of massage and soothing heat makes the experience enjoyable.",
    date: "Sample review",
  },
  {
    name: "Amanda K.",
    title: "Easy to use",
    text: "The adjustable settings make it easy to choose a comfortable experience. I enjoy using it while relaxing in the evening.",
    date: "Sample review",
  },
  {
    name: "Robert J.",
    title: "A useful addition to my routine",
    text: "I appreciate being able to use it at home whenever I need some relaxation. The design and different modes make it convenient.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 5: INTERACTIVE BOUNCING BALL REVIEWS
// ==========================================

const bouncingBallReviews = [
  {
    name: "Jessica M.",
    title: "The kids absolutely love it",
    text: "The unpredictable bouncing makes this ball so much fun. The children enjoy throwing it around and seeing where it bounces next.",
    date: "Sample review",
  },
  {
    name: "Daniel R.",
    title: "A fun little gift",
    text: "I love how simple yet entertaining this bouncing ball is. It's a lovely gift idea for children who enjoy active play.",
    date: "Sample review",
  },
  {
    name: "Sophia T.",
    title: "Keeps playtime exciting",
    text: "The unexpected bouncing makes every throw interesting. It gives the kids something fun to do both indoors and outside.",
    date: "Sample review",
  },
  {
    name: "Michael K.",
    title: "Great for active play",
    text: "A simple toy that encourages children to move around, chase the ball and stay engaged. Very fun concept.",
    date: "Sample review",
  },
  {
    name: "Olivia B.",
    title: "Cute and entertaining",
    text: "The blue colour is lovely, and the ball is compact enough to carry around. A fun option for everyday play.",
    date: "Sample review",
  },
  {
    name: "James P.",
    title: "Something different from ordinary balls",
    text: "The unpredictable bouncing action makes it more interesting than a regular ball. A fun addition to a child's toy collection.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 6: NINTENDO SWITCH REVIEWS
// ==========================================

const nintendoSwitchReviews = [
  {
    name: "Alex M.",
    title: "A great gaming experience",
    text: "The Nintendo Switch offers an exciting gaming experience. I really like the flexibility of playing at home or taking my games on the go.",
    date: "Sample review",
  },
  {
    name: "Daniel R.",
    title: "Love the handheld mode",
    text: "Being able to switch between TV mode and handheld gaming makes this console really interesting. Great for different gaming situations.",
    date: "Sample review",
  },
  {
    name: "Sophia K.",
    title: "Fun for the whole family",
    text: "The different ways to play make it a great entertainment option. It's a fun console for sharing gaming moments with family and friends.",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "Impressive screen",
    text: "The large touchscreen makes the handheld gaming experience enjoyable. I like the design and the flexibility of the console.",
    date: "Sample review",
  },
  {
    name: "Olivia B.",
    title: "A versatile gaming console",
    text: "I like that I can play on the television or use the console in handheld mode. It gives me more freedom when gaming.",
    date: "Sample review",
  },
  {
    name: "James P.",
    title: "Great entertainment option",
    text: "A versatile gaming system with different play modes and plenty of entertainment possibilities. A great addition to a gaming setup.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 7: ASIWO ELECTRIC SWIMMING KICKBOARD REVIEWS
// ==========================================

const swimmingKickboardReviews = [
  {
    name: "Daniel M.",
    title: "An interesting swimming companion",
    text: "The electric kickboard looks like an exciting addition to swimming activities. I especially like the idea of having adjustable speed modes.",
    date: "Sample review",
  },
  {
    name: "Sophia R.",
    title: "Great for water adventures",
    text: "I love the portable design and the different swimming modes. It looks like a fun option for enjoying time in the pool.",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "Impressive features",
    text: "The rechargeable battery and lightweight design make this swimming kickboard an interesting product. The three speed modes are a great feature.",
    date: "Sample review",
  },
  {
    name: "Olivia K.",
    title: "A unique swimming gadget",
    text: "This is something different from ordinary swimming accessories. I like the design and the idea of having motor-assisted movement in the water.",
    date: "Sample review",
  },
  {
    name: "James P.",
    title: "Portable and practical design",
    text: "The lightweight design makes it look convenient to carry around. It seems like an interesting choice for recreational swimming and snorkeling.",
    date: "Sample review",
  },
  {
    name: "Emily W.",
    title: "Exciting water experience",
    text: "The Asiwo swimming kickboard has some interesting features, especially its adjustable speeds and rechargeable battery. A unique water activity accessory.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 8: AUTOMATIC GATLING FOAM BLASTER REVIEWS
// ==========================================

const gatlingBlasterReviews = [
  {
    name: "Ethan M.",
    title: "An exciting toy design",
    text: "The Gatling-style design makes this toy stand out. It looks like an interesting option for interactive play and target games.",
    date: "Sample review",
  },
  {
    name: "Sophia R.",
    title: "A fun gift idea",
    text: "The revolving design gives this toy a unique appearance. The included soft foam bullets make it an interesting gift idea.",
    date: "Sample review",
  },
  {
    name: "Daniel K.",
    title: "Lots of playtime possibilities",
    text: "I like the idea of using it for supervised target practice and outdoor games. It has a distinctive design compared with ordinary toys.",
    date: "Sample review",
  },
  {
    name: "Olivia T.",
    title: "Interesting Gatling-style design",
    text: "The revolving look is what caught my attention. It looks like a fun toy for children who enjoy interactive games.",
    date: "Sample review",
  },
  {
    name: "Michael P.",
    title: "A different kind of toy",
    text: "The design is quite eye-catching, and the soft foam bullets make it suitable for supervised recreational play when used as instructed.",
    date: "Sample review",
  },
  {
    name: "Emily W.",
    title: "A playful gift option",
    text: "A unique-looking toy that could make playtime more engaging. I like the idea of setting up targets and taking turns.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 9: DAY AND NIGHT ANTI-GLARE VISOR REVIEWS
// ==========================================

const antiGlareVisorReviews = [
  {
    name: "Daniel M.",
    title: "A practical driving accessory",
    text: "I like the idea of having separate lens options for daytime and nighttime driving. The adjustable design is a useful feature.",
    date: "Sample review",
  },
  {
    name: "Sophia R.",
    title: "Convenient day and night design",
    text: "Having both grey and amber lenses in one visor makes the design interesting. It looks convenient for everyday driving.",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "Easy to adjust",
    text: "The retractable design is what caught my attention. I like that the visor can be positioned when needed and folded away afterward.",
    date: "Sample review",
  },
  {
    name: "Olivia K.",
    title: "A useful car accessory",
    text: "A simple automotive accessory with an interesting two-lens design. I appreciate that it is designed to fit different vehicle types.",
    date: "Sample review",
  },
  {
    name: "James P.",
    title: "Two lens options in one",
    text: "The grey daytime lens and amber nighttime lens make this product stand out. The adjustable positioning is another useful feature.",
    date: "Sample review",
  },
  {
    name: "Emily W.",
    title: "An interesting addition to the car",
    text: "I like the combination of the day and night lenses. It is a practical-looking accessory for drivers who want an adjustable visor.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 10: GRAND THEFT AUTO V (PS5) REVIEWS
// ==========================================

const grandTheftAutoReviews = [
  {
    name: "Alex M.",
    title: "An engaging gaming experience",
    text: "Grand Theft Auto V offers an expansive world to explore and an engaging single-player story. A popular choice for PlayStation gamers.",
    date: "Sample review",
  },
  {
    name: "Daniel R.",
    title: "Great open-world adventure",
    text: "The open-world setting gives players plenty to explore. I like the freedom and variety of activities available in the game.",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "A classic gaming title",
    text: "A well-known action-adventure game with an interesting story and a large world. The PS5 edition makes it a great option for console gaming.",
    date: "Sample review",
  },
];

// ==========================================
// PRODUCT 11: BANG ALERT REVIEWS
// ==========================================

const bangAlertReviews = [
  {
    name: "Daniel M.",
    title: "Interesting security device",
    text: "The solar-powered design and motion detection feature make this an interesting addition to home security.",
    date: "Sample review",
  },
  {
    name: "Sophia R.",
    title: "Love the solar-powered feature",
    text: "I like the idea of a security alarm that uses solar energy. The built-in speaker and adjustable volume are useful features.",
    date: "Sample review",
  },
  {
    name: "Michael T.",
    title: "A practical security accessory",
    text: "The motion sensor, recording function and loud alarm make this a product worth considering for outdoor security.",
    date: "Sample review",
  },
];

// ==========================================
// REVIEWS MAPPED TO INDIVIDUAL PRODUCTS
// ==========================================

const productReviews = {
  "cardio-projector": cardioReviews,
  "hovershot-target-game": hoverShotReviews,
  "lumbease-essential-support-belt": lumbeaseReviews,
  "soothing-massage-therapy": soothingMassageReviews,
  "interactive-bouncing-ball": bouncingBallReviews,
  "nintendo-switch": nintendoSwitchReviews,
  "asiwo-electric-swimming-kickboard": swimmingKickboardReviews,
  "automatic-gatling-blasting-toy-foam-blaster": gatlingBlasterReviews,
  "day-and-night-anti-glare-visor": antiGlareVisorReviews,
  "grand-theft-auto-v-ps5": grandTheftAutoReviews,
  "bang-alert": bangAlertReviews,
};

// ==========================================
// PRODUCT REVIEWS COMPONENT
// ==========================================

const ProductReviews = ({ productId }) => {
  const reviews = productReviews[productId] || [];

  if (!reviews.length) return null;

  return (
    <section className="product-reviews">
      <div className="reviews-heading">
        <span>WHAT CUSTOMERS SAY</span>

        <h2>Customer Reviews</h2>

        <div className="reviews-rating">
          <div className="review-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} fill="currentColor" />
            ))}
          </div>

          <p>Sample reviews · {reviews.length} reviews</p>
        </div>
      </div>

      <div className="reviews-grid">
        {reviews.map((review, index) => (
          <article className="review-card" key={index}>
            <div className="review-card-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} fill="currentColor" />
              ))}
            </div>

            <h3>{review.title}</h3>

            <p className="review-text">{review.text}</p>

            <div className="review-author">
              <div className="review-avatar">{review.name.charAt(0)}</div>

              <div>
                <strong>{review.name}</strong>
                <span>{review.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProductReviews;
