import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  ChevronDown,
  FileText,
  User,
  BookOpen,
  Settings,
  Package,
  Play,
} from "lucide-react";

import { addToCart } from "../utils/cart";

import "./ProductDetails.css";
import ProductReviews from "../components/ProductReviews";
import { useCurrency } from "../context/useCurrency";

// PRODUCT 1: CARDIO PROJECTOR
import cardio1 from "../assets/actiongame2.jpeg";
import cardio2 from "../assets/actiongame3.jpeg";
import cardio3 from "../assets/actiongame4.jpeg";
import cardio4 from "../assets/actiongame5.jpeg";
import cardio5 from "../assets/actiongame6.jpeg";

// PRODUCT 2: HOVERSHOT
import hover1 from "../assets/hovershot1.jpeg";
import hover2 from "../assets/hovershot2.jpeg";
import hover3 from "../assets/hovershot3.jpeg";
import hover4 from "../assets/hovershot4.jpeg";
import hover5 from "../assets/hovershot5.jpeg";
import hover6 from "../assets/hovershot6.jpeg";
import hover7 from "../assets/hovershot7.jpeg";
import hoverVideo from "../assets/hovershot8.mp4";

// PRODUCT 3: LUMBEASE
import lumber1 from "../assets/lumber1.jpeg";
import lumber2 from "../assets/lumber2.jpeg";
import lumber3 from "../assets/lumber3.jpeg";
import lumber4 from "../assets/lumber4.jpeg";
import lumber5 from "../assets/lumber5.jpeg";
import lumber6 from "../assets/lumber6.jpeg";
import lumber7 from "../assets/lumber7.jpeg";
import lumber8 from "../assets/lumber8.jpeg";
import lumber9 from "../assets/lumber9.jpeg";

// PRODUCT 4: MASSAGE
import massage1 from "../assets/massage1.jpeg";
import massage2 from "../assets/massage2.jpeg";
import massage3 from "../assets/massage3.jpeg";
import massage4 from "../assets/massage4.jpeg";
import massage5 from "../assets/massage5.jpeg";

// PRODUCT 5: BOUNCING BALL
import bouncingball1 from "../assets/bouncingball1.jpeg";
import bouncingball2 from "../assets/bouncingball2.jpeg";
import bouncingball3 from "../assets/bouncingball3.mp4";
import bouncingball4 from "../assets/bouncingball4.jpeg";
import bouncingball5 from "../assets/bouncingball5.jpeg";
import bouncingball6 from "../assets/bouncingball6.jpeg";

// PRODUCT 6: NINTENDO SWITCH
import gameshare1 from "../assets/gameshare1.jpeg";
import gameshare2 from "../assets/gameshare2.jpeg";
import gameshare3 from "../assets/gameshare3.jpeg";
import gameshare4 from "../assets/gameshare4.jpeg";
import gameshare5 from "../assets/gameshare5.jpeg";

// PRODUCT 7: ASIWO
import swimming1 from "../assets/swimming1.jpeg";
import swimming2 from "../assets/swimming2.jpeg";
import swimming3 from "../assets/swimming3.jpeg";
import swimming4 from "../assets/swimming4.jpeg";
import swimming5 from "../assets/swimming5.jpeg";
import swimming6 from "../assets/swimming6.jpeg";
import swimming7 from "../assets/swimming7.jpeg";
import swimming8 from "../assets/swimming8.jpeg";
import swimming9 from "../assets/swimming9.jpeg";

// PRODUCT 8: FOAM BLASTER
import bullet1 from "../assets/bullet1.jpeg";
import bullet2 from "../assets/bullet2.jpeg";
import bullet3 from "../assets/bullet3.jpeg";
import bullet4 from "../assets/bullet4.jpeg";
import bullet5 from "../assets/bullet5.jpeg";
import bullet6 from "../assets/bullet6.jpeg";
import bullet7 from "../assets/bullet7.jpeg";

// PRODUCT 9: DAY AND NIGHT ANTI-GLARE VISOR
import mirror1 from "../assets/mirror1.jpeg";
import mirror2 from "../assets/mirror2.jpeg";
import mirror3 from "../assets/mirror3.jpeg";
import mirror4 from "../assets/mirror4.jpeg";
import mirror5 from "../assets/mirror5.jpeg";

// PRODUCT 10: GRAND THEFT AUTO V PS5 ASSETS
import grand1 from "../assets/grand1.jpeg";
import grand2 from "../assets/grand2.jpeg";

// PRODUCT 11: BANG ALERT ASSETS
import solar1 from "../assets/solar1.jpeg";
import solar2 from "../assets/solar2.jpeg";
import solar3 from "../assets/solar3.jpeg";
import solar4 from "../assets/solar4.jpeg";

// ==========================================
// PRODUCT DATABASE
// ==========================================

const PRODUCT_DATABASE_IDS = {
  "cardio-projector": 1,
  "hovershot-target-game": 2,
  "lumbease-essential-support-belt": 3,
  "soothing-massage-therapy": 4,
  "interactive-bouncing-ball": 5,
  "nintendo-switch": 6,
  "asiwo-electric-swimming-kickboard": 7,
  "automatic-gatling-blasting-toy-foam-blaster": 8,
  "day-and-night-anti-glare-visor": 9,
  "grand-theft-auto-v-ps5": 10,
  "bang-alert": 11,
};

const products = {
  // PRODUCT 1
  "cardio-projector": {
    id: "cardio-projector",
    name: "Cardio Projector",
    price: 108,

    images: [
      { type: "image", src: cardio1 },
      { type: "image", src: cardio2 },
      { type: "image", src: cardio3 },
      { type: "image", src: cardio4 },
      { type: "image", src: cardio5 },
    ],

    benefits: [
      "Turn indoor playtime into an active experience.",
      "Enjoy exciting interactive gaming challenges.",
      "Bring screen-free physical fun into your home.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content:
          "Bring the excitement of interactive gaming into your home. Cardio Projector transforms your floor into an engaging game experience where children can run, jump, dodge and take on exciting challenges while staying active and enjoying screen-free playtime.",
      },
      {
        title: "Who Should Use It?",
        icon: User,
        content:
          "Designed for children and families looking for an engaging way to combine indoor entertainment with physical activity. Adult supervision is recommended during use.",
      },
      {
        title: "How to Use",
        icon: BookOpen,
        content:
          "Follow the product setup and operating instructions supplied with your Cardio Projector. Ensure the play area is clear and suitable before starting.",
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Shipping information and applicable delivery estimates will be displayed during checkout. Please refer to the Shop Express returns policy for return conditions.",
      },
      {
        title: "Specifications",
        icon: Settings,
        content:
          "Detailed technical specifications will be added using the manufacturer's product information.",
      },
      {
        title: "Package Includes",
        icon: Package,
        content:
          "The complete package contents will be listed here once the manufacturer's confirmed package information is available.",
      },
    ],

    bottomHeading: "Make Every Playtime More Exciting.",
  },

  // PRODUCT 2
  "hovershot-target-game": {
    id: "hovershot-target-game",
    name: "HoverShot Target Game",
    price: 35,

    images: [
      { type: "image", src: hover1 },
      { type: "image", src: hover2 },
      { type: "image", src: hover3 },
      { type: "image", src: hover4 },
      { type: "image", src: hover5 },
      { type: "image", src: hover6 },
      { type: "image", src: hover7 },
      {
        type: "video",
        src: hoverVideo,
        thumbnail: hover7,
      },
    ],

    benefits: [
      "Floating, hopping and dancing target practice.",
      "Aim and fire using a foam dart toy gun.",
      "An exciting interactive game for children.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <>
            <h4>Top Highlights</h4>
            <ul>
              <li>
                <strong>HoverShot Target Game:</strong> Target practice is a
                whole new level of fun with floating, hopping, dancing targets
                suspended in the air.
              </li>
              <li>
                <strong>Aim and Fire:</strong> Load up the toy gun with a foam
                dart and aim straight at the hovering target orb.
              </li>
              <li>
                <strong>Complete Kit:</strong> Includes HoverShot target base,
                foam blaster, 10 hoverballs and a USB power cable. Powered by
                USB cable or 4 AA batteries (not included).
              </li>
              <li>
                <strong>A Fun Gift:</strong> Designed for boys and girls ages
                6–12. Adult supervision is recommended.
              </li>
            </ul>
          </>
        ),
      },
      {
        title: "Product Specifications",
        icon: Settings,
        content:
          "Age range: 6–12 years. Power options: USB power cable or 4 AA batteries (not included). Compatible with Nerf guns and darts.",
      },
      {
        title: "About the Brand",
        icon: User,
        content:
          "HoverShot brings interactive entertainment and playful challenges into family game time. Its unique floating target experience combines aiming challenges with friendly competition.",
      },
      {
        title: "Product Image Gallery",
        icon: Package,
        content:
          "Explore the HoverShot Target Game product images and demonstration video in the gallery.",
      },
    ],

    bottomHeading: "Take Aim. Play. Have Fun.",
  },

  // PRODUCT 3
  "lumbease-essential-support-belt": {
    id: "lumbease-essential-support-belt",
    name: "Lumbease Essential Support Belt",
    price: 153,

    images: [
      { type: "image", src: lumber1 },
      { type: "image", src: lumber2 },
      { type: "image", src: lumber3 },
      { type: "image", src: lumber4 },
      { type: "image", src: lumber5 },
      { type: "image", src: lumber6 },
      { type: "image", src: lumber7 },
    ],

    packages: [
      {
        id: "essential",
        name: "Essential Relief Kit",
        description: "1x Lumbease Support Belt + Free Ebook",
        price: 153,
        image: lumber8,
      },
      {
        id: "ultimate",
        name: "Ultimate Therapy Bundle",
        description:
          "1x Lumbease Support Belt + Free Ebook + EMS Electric Pain Reliever",
        price: 156,
        image: lumber9,
      },
    ],

    sizes: ["S/M", "L/XL"],

    benefits: [
      "One-pull adjustable tension.",
      "Targeted lower-back decompression.",
      "Discreet fit under everyday clothes.",
      "Customizable core support.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content:
          "The Lumbease Essential Support Belt is designed to provide adjustable lower-back support. Its adjustable straps allow you to customize the compression and support level to suit your comfort and daily activities.",
      },
      {
        title: "Product Specifications",
        icon: Settings,
        content: (
          <ul>
            <li>Adjustable tension system.</li>
            <li>Targeted lumbar support.</li>
            <li>Adjustable side pull-cords.</li>
            <li>Designed for discreet everyday wear.</li>
            <li>Available in two sizes: S/M and L/XL.</li>
          </ul>
        ),
      },
      {
        title: "About the Brand",
        icon: User,
        content:
          "Lumbease focuses on supportive products designed around everyday comfort and mobility.",
      },
      {
        title: "How to Find Your Perfect Fit",
        icon: BookOpen,
        content: (
          <>
            <p>
              The quickest way to choose your size is by using your everyday
              pant size:
            </p>
            <ul>
              <li>
                <strong>Size S/M:</strong> Fits 26–35 inch pant size (99–187
                lbs).
              </li>
              <li>
                <strong>Size L/XL:</strong> Fits 34–43 inch pant size (110–276
                lbs).
              </li>
            </ul>
            <p>
              <strong>Pro Tip:</strong> If you find yourself right between
              sizes, sizing up is recommended for a comfortable, supportive fit.
            </p>
          </>
        ),
      },
      {
        title: "How Quickly Should I Feel the Support?",
        icon: ShieldCheck,
        content:
          "The reference describes support as noticeable when you put on the belt and secure the straps. The belt is designed to provide lumbar stability while standing, walking and bending.",
      },
      {
        title: "Is the Belt Easy to Put On and Adjust?",
        icon: Settings,
        content:
          "Wrap the belt around your lower back and fasten the main strap. Then use the adjustable side pull-cords to find your preferred compression level.",
      },
      {
        title: "What If the Size Is Wrong or It Doesn't Feel Right?",
        icon: ShieldCheck,
        content:
          "The reference offers a 60-Day Risk-Free Trial. Contact customer support for assistance with a size exchange or return. The applicable Shop Express return terms will govern purchases.",
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Please refer to the Shop Express shipping and returns policies for delivery information, exchanges and applicable return conditions.",
      },
    ],

    bottomHeading: "Everyday Support. Greater Comfort.",
  },

  // PRODUCT 4
  "soothing-massage-therapy": {
    id: "soothing-massage-therapy",
    name: "Soothing Massage Therapy",
    price: 62,

    images: [
      { type: "image", src: massage1 },
      { type: "image", src: massage2 },
      { type: "image", src: massage3 },
      { type: "image", src: massage4 },
      { type: "image", src: massage5 },
    ],

    packages: [
      {
        id: "essential",
        name: "Essential",
        description: "Decompression only",
        price: 62,
        image: massage1,
      },
      {
        id: "comfort",
        name: "Comfort",
        description: "1 Heat · 1 Vibration",
        price: 66,
        image: massage1,
      },
      {
        id: "complete",
        name: "Complete",
        description: "Infrared · 3 Heat · 3 Vibration",
        price: 80,
        image: massage1,
        popular: true,
      },
    ],

    benefits: [
      "Designed to support lower-back decompression.",
      "Soothing heat and infrared warming.",
      "Relaxing 3D vibration massage.",
      "Cordless design for convenient use.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <>
            <p>
              Imagine a morning that doesn't start with bracing yourself just to
              sit up in bed — no grabbing your lower back the second you stand.
            </p>
            <p>
              Soothing Massage Therapy combines dynamic air traction, soothing
              infrared heat and deep 3D vibration massage in a device you wear
              while relaxing. The reference describes a 20-minute session.
            </p>
            <p>
              The device brings decompression, heat and vibration features
              together in one wearable system.
            </p>
          </>
        ),
      },
      {
        title: "Who is it for?",
        icon: User,
        content: (
          <>
            <p>
              Soothing Massage Therapy is designed for people looking for
              additional lower-back support and relaxation.
            </p>
            <ul>
              <li>People who experience lower-back stiffness or discomfort.</li>
              <li>People looking for heat and vibration massage.</li>
              <li>People who spend long periods sitting or standing.</li>
              <li>People who want to relax and ease feelings of pressure.</li>
            </ul>
            <p>
              This product is not a replacement for medical treatment. Speak
              with a healthcare professional if you have a medical condition or
              persistent back pain.
            </p>
          </>
        ),
      },
      {
        title: "How to use?",
        icon: BookOpen,
        content: (
          <>
            <h4>Wrap it on. Inflate. Pick your mode. Relax.</h4>
            <p>
              Secure the adjustable belt snugly around your lower back and use
              the lightweight hand pump to inflate it. Then use the digital
              controls to choose your preferred heat and vibration levels.
            </p>
            <p>
              Follow the supplied user manual for operating instructions and
              recommended use.
            </p>
          </>
        ),
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content: (
          <>
            <p>Orders are processed within 1–3 business days.</p>
            <p>Once your order ships, you'll receive a tracking link.</p>
            <p>
              Delivery estimates depend on the destination and shipping service
              selected at checkout.
            </p>
            <p>Please refer to the Shop Express returns policy.</p>
          </>
        ),
      },
      {
        title: "Specifications",
        icon: Settings,
        content: (
          <>
            <p>
              <strong>Power:</strong> 7W / 5V USB powered.
            </p>
            <p>
              <strong>Battery:</strong> 5000mAh rechargeable lithium battery.
            </p>
            <p>
              <strong>Charging Time:</strong> Approximately 3 hours.
            </p>
            <p>
              <strong>Heat Settings:</strong> 3 levels — 113°F / 131°F / 149°F.
            </p>
            <p>
              <strong>Modes:</strong> Decompression, heat only, vibration only,
              or all combined.
            </p>
            <p>
              <strong>Technology:</strong> Infrared warming, 3D vibration
              massage and digital touch controls.
            </p>
            <p>
              <strong>Material:</strong> PU leather, breathable knitted cotton
              and TPU.
            </p>
            <p>
              <strong>Belt Size:</strong> Adjustable up to 47.2 inches (120cm).
            </p>
          </>
        ),
      },
      {
        title: "Package Includes",
        icon: Package,
        content: (
          <>
            <p>1x Decompression Lumbar Belt</p>
            <p>1x Infrared Heating Pad</p>
            <p>1x Hand Pump</p>
            <p>1x USB Charging Cable</p>
            <p>1x User Manual</p>
          </>
        ),
      },
    ],

    bottomHeading: "Relax. Recharge. Feel the Comfort.",
  },

  // PRODUCT 5
  "interactive-bouncing-ball": {
    id: "interactive-bouncing-ball",
    name: "Interactive Bouncing Ball",
    price: 12,

    images: [
      { type: "image", src: bouncingball1 },
      { type: "image", src: bouncingball2 },
      { type: "video", src: bouncingball3, thumbnail: bouncingball2 },
      { type: "image", src: bouncingball4 },
      { type: "image", src: bouncingball5 },
      { type: "image", src: bouncingball6 },
    ],

    benefits: [
      "Responds to movement for interactive bouncing fun.",
      "Encourages active play, hand-eye coordination and reflexes.",
      "Suitable for indoor and outdoor entertainment.",
      "A colourful blue gift idea for children and family fun.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <>
            <p>
              Bring the magic of bouncing fun to life with the Interactive
              Bouncing Ball. Designed to delight kids and adults alike, this
              bouncing ball delivers an exciting and unpredictable bounce.
            </p>
            <p>
              Whether tossed on the floor, against a wall or outdoors on a hard
              surface, the ball springs back in surprising directions.
            </p>
            <p>
              Compact and easy to carry, it is suitable for indoor and outdoor
              play and makes a fun gift for children and special occasions.
            </p>
          </>
        ),
      },
      {
        title: "About This Item",
        icon: BookOpen,
        content: (
          <ul>
            <li>
              <strong>INTERACTIVE FUN:</strong> Responds to movement for
              entertaining play.
            </li>
            <li>
              <strong>PERFECT GIFT:</strong> A unique present for children.
            </li>
            <li>
              <strong>MAGIC BOUNCING ACTION:</strong> Bounces in surprising
              directions.
            </li>
            <li>
              <strong>ENGAGING PLAY:</strong> Encourages hand-eye coordination
              and reflexes.
            </li>
            <li>
              <strong>VERSATILE USE:</strong> Suitable for indoor and outdoor
              play.
            </li>
          </ul>
        ),
      },
      {
        title: "What's in the Box",
        icon: Package,
        content: <p>1x Interactive Bouncing Ball</p>,
      },
      {
        title: "Item Details",
        icon: Settings,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Age Range:</strong> 3 years and up.
            </p>
            <p>
              <strong>Sport Type:</strong> Bouncing, General Play, Recreational.
            </p>
            <p>
              <strong>Number of Items:</strong> 1.
            </p>
            <p>
              <strong>Ball Type:</strong> Bouncing Ball, Toy Ball.
            </p>
            <p>
              <strong>Recommended Uses:</strong> Children's play, indoor play,
              outdoor play and recreational activity.
            </p>
            <p>
              <strong>Number of Packs:</strong> 1.
            </p>
          </div>
        ),
      },
      {
        title: "Materials & Care",
        icon: FileText,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Material Type:</strong> Plastic, Rubber.
            </p>
            <p>
              <strong>Construction Type:</strong> Hollow.
            </p>
            <p>
              <strong>Stitching Type:</strong> No Stitching.
            </p>
            <p>
              <strong>Core Material:</strong> Rubber.
            </p>
          </div>
        ),
      },
      {
        title: "Measurements",
        icon: Settings,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Item Weight:</strong> 0.1 ounces.
            </p>
            <p>
              <strong>Item Diameter:</strong> 2.5 inches.
            </p>
            <p>
              <strong>Size:</strong> 2.0 inches.
            </p>
          </div>
        ),
      },
      {
        title: "Additional Details",
        icon: FileText,
        content: (
          <p>
            <strong>Colour:</strong> Blue.
          </p>
        ),
      },
    ],

    bottomHeading: "Bounce Into More Fun.",
  },

  // PRODUCT 6
  "nintendo-switch": {
    id: "nintendo-switch",
    name: "Nintendo Switch",
    price: 250,

    images: [
      { type: "image", src: gameshare1 },
      { type: "image", src: gameshare2 },
      { type: "image", src: gameshare3 },
      { type: "image", src: gameshare4 },
      { type: "image", src: gameshare5 },
    ],

    benefits: [
      "Play at home on your TV or take your games on the go.",
      "Enjoy TV, tabletop and handheld play modes.",
      "Experience a large 7.9-inch LCD touchscreen.",
      "Connect and play compatible Nintendo Switch games.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <>
            <p>
              Start your next gaming adventure with Nintendo Switch. The system
              is designed to connect you with your favourite games whether you
              are playing on a TV or enjoying handheld play.
            </p>
            <p>
              Its 7.9-inch LCD touchscreen brings your games to life, while the
              dock allows you to connect the system to a compatible TV. Choose
              TV, tabletop or handheld mode depending on how you want to play.
            </p>
            <p>
              The Joy-Con 2 controllers attach magnetically and offer mouse
              controls in compatible games. You can also connect with friends
              and family using GameChat, subject to compatible accessories and
              membership requirements.
            </p>
            <p>
              The system has 256GB of internal storage, a portion of which is
              used by the system. Storage can be expanded with a compatible
              microSD Express card, sold separately.
            </p>
          </>
        ),
      },
      {
        title: "GameShare",
        icon: User,
        content: (
          <>
            <p>
              GameShare lets you share a compatible game with nearby compatible
              systems so you can play together. Availability depends on the game
              and system compatibility.
            </p>
            <p>
              Additional games, systems and accessories may be required.
              Internet access, Nintendo Switch Online membership and a Nintendo
              Account may be required for certain online features.
            </p>
          </>
        ),
      },
      {
        title: "Features & Details",
        icon: Settings,
        content: (
          <ul>
            <li>The next evolution of Nintendo Switch.</li>
            <li>Three play modes: TV, tabletop and handheld.</li>
            <li>Large, vivid 7.9-inch LCD touchscreen.</li>
            <li>Dock supports up to 4K output with compatible equipment.</li>
            <li>Supports frame rates of up to 120 fps in compatible games.</li>
            <li>256GB internal storage.</li>
            <li>Joy-Con 2 controllers attach magnetically.</li>
            <li>
              Joy-Con 2 controllers offer mouse controls in compatible games.
            </li>
            <li>GameChat supports voice chat and screen sharing.</li>
            <li>Compatibility varies by game title.</li>
          </ul>
        ),
      },
      {
        title: "Product Details",
        icon: FileText,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Language:</strong> English.
            </p>
            <p>
              <strong>Product Dimensions:</strong> 4.21 x 8.66 x 0.86 inches.
            </p>
            <p>
              <strong>Item Model Number:</strong> BEE-S-KA2AA.
            </p>
            <p>
              <strong>Department:</strong> All Ages.
            </p>
            <p>
              <strong>Batteries:</strong> 3 lithium-ion batteries required.
            </p>
            <p>
              <strong>Manufacturer:</strong> Nintendo.
            </p>
          </div>
        ),
      },
      {
        title: "What's Included",
        icon: Package,
        content: (
          <ul>
            <li>Nintendo Switch 2 Console.</li>
            <li>Joy-Con 2 (L) in Light Blue.</li>
            <li>Joy-Con 2 (R) in Light Red.</li>
            <li>Nintendo Switch 2 AC Adapter.</li>
            <li>USB-C Charging Cable.</li>
            <li>Nintendo Switch 2 Dock.</li>
            <li>Joy-Con 2 Grip.</li>
            <li>2 x Joy-Con 2 Straps.</li>
            <li>Ultra High Speed HDMI Cable.</li>
          </ul>
        ),
      },
      {
        title: "Compatibility & Requirements",
        icon: ShieldCheck,
        content: (
          <>
            <p>
              Some features require compatible games, accessories, displays or
              an internet connection. 4K resolution and 120 fps are available
              only in supported games and with compatible equipment.
            </p>
            <p>
              GameChat and video chat require a compatible USB-C camera, sold
              separately. Nintendo Switch Online membership and a Nintendo
              Account may be required for online features.
            </p>
            <p>
              Some Nintendo Switch games may not be supported or fully
              compatible. Check Nintendo's official compatibility information
              before purchasing games or accessories.
            </p>
            <p>
              Additional games, systems and accessories may be required for
              multiplayer modes. Games and some accessories are sold separately.
            </p>
          </>
        ),
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Shipping options and delivery estimates are displayed during checkout. Please refer to the Shop Express returns policy for applicable return conditions.",
      },
    ],

    bottomHeading: "Your Games. Your Way. Your Adventure.",
  },

  // PRODUCT 7
  "asiwo-electric-swimming-kickboard": {
    id: "asiwo-electric-swimming-kickboard",
    name: "Asiwo Electric Swimming Kickboard",
    price: 175,

    images: [
      { type: "image", src: swimming1 },
      { type: "image", src: swimming2 },
      { type: "image", src: swimming3 },
      { type: "image", src: swimming4 },
      { type: "image", src: swimming5 },
      { type: "image", src: swimming6 },
      { type: "image", src: swimming7 },
      { type: "image", src: swimming8 },
      { type: "image", src: swimming9 },
    ],

    benefits: [
      "Three speed modes for fun and swim training.",
      "Designed for surface snorkeling and swimming.",
      "Lightweight, portable and easy to carry.",
      "Rechargeable battery with up to 60 minutes of runtime.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <>
            <p>
              Discover a new way to enjoy time in the water with the Asiwo
              Electric Swimming Kickboard. Designed for surface snorkeling,
              swimming and water play, this electric kickboard combines
              adjustable speed modes with a lightweight, easy-to-carry design.
            </p>
            <p>
              It is designed for kids, novice swimmers and light water
              adventurers. It can add fun to water play and support beginners as
              they learn to swim.
            </p>
            <p>
              Use the kickboard in suitable water conditions and always follow
              the supplied product instructions and water-safety guidance.
            </p>
          </>
        ),
      },
      {
        title: "Features & Highlights",
        icon: Settings,
        content: (
          <ul>
            <li>
              <strong>3 Speed Modes:</strong> Three adjustable speed modes for
              water activities.
            </li>
            <li>
              <strong>Enhanced Safety Design:</strong> Floating design and
              protective safety grille.
            </li>
            <li>
              <strong>Powerful Performance:</strong> 300W motor with up to 8kgf
              of thrust, according to product information.
            </li>
            <li>
              <strong>Rechargeable Battery:</strong> 3.7V 2.5Ah rechargeable
              lithium battery.
            </li>
            <li>
              <strong>Lightweight & Portable:</strong> Approximately 7 lbs (3.2
              kg).
            </li>
            <li>
              <strong>Multi-Purpose Use:</strong> Swimming, snorkeling and
              recreational water activities.
            </li>
          </ul>
        ),
      },
      {
        title: "Who Can Use It?",
        icon: User,
        content:
          "The Asiwo Electric Swimming Kickboard is described as suitable for kids, novice swimmers, adults and light water adventurers. Children should use it only with responsible adult supervision. It is not a substitute for swimming ability, a life jacket or other required water-safety equipment.",
      },
      {
        title: "How to Use & Safety Information",
        icon: BookOpen,
        content: (
          <>
            <p>
              Read the manufacturer's instructions before use. Check that the
              battery is properly installed and the product is ready for use
              before entering the water. Select a suitable speed mode and
              operate the kickboard in accordance with the supplied manual.
            </p>
            <p>
              The product information warns against lifting the motor out of the
              water while operating at the third speed mode. Doing so may
              trigger overcurrent protection and cause the unit to shut down.
            </p>
            <p>Use only in appropriate, supervised water conditions.</p>
          </>
        ),
      },
      {
        title: "Product Specifications",
        icon: Settings,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Brand:</strong> Asiwo.
            </p>
            <p>
              <strong>Speed Modes:</strong> 3 adjustable modes.
            </p>
            <p>
              <strong>Motor Power:</strong> 300W.
            </p>
            <p>
              <strong>Maximum Thrust:</strong> Up to 8kgf.
            </p>
            <p>
              <strong>Battery:</strong> 3.7V 2.5Ah rechargeable lithium battery.
            </p>
            <p>
              <strong>Runtime:</strong> Up to 60 minutes, according to product
              information.
            </p>
            <p>
              <strong>Product Weight:</strong> Approximately 7 lbs (3.2 kg).
            </p>
            <p>
              <strong>Maximum User Weight:</strong> Up to 265 lbs (120 kg).
            </p>
            <p>
              <strong>Intended Use:</strong> Surface swimming, snorkeling and
              recreational water activities.
            </p>
          </div>
        ),
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Shipping options and delivery estimates are displayed during checkout. Please refer to the Shop Express shipping and returns policy.",
      },
    ],

    bottomHeading: "Make Every Swim an Adventure.",
  },

  // PRODUCT 8
  "automatic-gatling-blasting-toy-foam-blaster": {
    id: "automatic-gatling-blasting-toy-foam-blaster",

    name: "Automatic Gatling Blasting Toy Foam Blasters, Soft Bullet Toy Gun for Kids, Gatling Shooting Model Kit for Adults with 80 Soft Foam Bullets, Kids’ Revolving Toy Gun",

    price: 50,

    images: [
      { type: "image", src: bullet1 },
      { type: "image", src: bullet2 },
      { type: "image", src: bullet3 },
      { type: "image", src: bullet4 },
      { type: "image", src: bullet5 },
      { type: "image", src: bullet6 },
      { type: "image", src: bullet7 },
    ],

    benefits: [
      "Gatling-style revolving toy design.",
      "Includes 80 soft foam bullets, according to the product title.",
      "Designed for interactive target practice and recreational play.",
      "Suitable for supervised outdoor games and family activities.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <>
            <p>
              Bring exciting playtime action with the Automatic Gatling Blasting
              Toy Foam Blaster. Featuring a distinctive revolving Gatling-style
              design, this toy offers an interactive shooting experience for
              recreational play.
            </p>
            <p>
              The product title specifies 80 soft foam bullets. Its revolving
              design makes it an eye-catching addition to target games, outdoor
              activities and family entertainment.
            </p>
            <p>
              Always follow the manufacturer's instructions and use the toy
              responsibly.
            </p>
          </>
        ),
      },
      {
        title: "Features & Highlights",
        icon: Settings,
        content: (
          <ul>
            <li>
              <strong>Gatling-Style Design:</strong> Features a revolving
              Gatling-inspired toy design.
            </li>
            <li>
              <strong>Soft Foam Bullets:</strong> The product title specifies 80
              soft foam bullets.
            </li>
            <li>
              <strong>Interactive Play:</strong> Designed for recreational
              target practice and interactive games.
            </li>
            <li>
              <strong>Eye-Catching Appearance:</strong> A distinctive toy design
              for children and adult collectors.
            </li>
            <li>
              <strong>Gift Idea:</strong> An option for birthdays, holidays and
              special occasions.
            </li>
          </ul>
        ),
      },
      {
        title: "Who Can Use It?",
        icon: User,
        content:
          "This product is presented as a toy for children and adults. Children should use it only with responsible adult supervision. Follow the age guidance and safety instructions supplied by the manufacturer.",
      },
      {
        title: "How to Use",
        icon: BookOpen,
        content: (
          <>
            <p>
              Read the manufacturer's instructions before assembling or using
              the toy. Load only the compatible soft foam bullets supplied or
              recommended by the manufacturer.
            </p>
            <p>
              Use the toy in a clear, appropriate play area and aim only at
              designated targets. Never aim at people's faces, eyes or animals.
            </p>
          </>
        ),
      },
      {
        title: "Safety Information",
        icon: ShieldCheck,
        content: (
          <ul>
            <li>Adult supervision is recommended for children.</li>
            <li>Never aim at the face or eyes.</li>
            <li>Use only compatible soft foam bullets.</li>
            <li>Do not use near fragile objects or unsafe areas.</li>
            <li>Follow the manufacturer's age recommendations.</li>
            <li>Read all supplied safety and operating instructions.</li>
          </ul>
        ),
      },
      {
        title: "Package Information",
        icon: Package,
        content:
          "The product title specifies 80 soft foam bullets. Please check the manufacturer's packaging for confirmation of all other included accessories.",
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Shipping options and delivery estimates are displayed during checkout. Please refer to the Shop Express shipping and returns policy.",
      },
    ],

    bottomHeading: "Ready. Aim. Let the Fun Begin.",
  },

  // PRODUCT 9: DAY AND NIGHT ANTI-GLARE VISOR

  "day-and-night-anti-glare-visor": {
    id: "day-and-night-anti-glare-visor",
    name: "Day and Night Anti-Glare Visor",
    price: 20,

    images: [
      { type: "image", src: mirror1 },
      { type: "image", src: mirror2 },
      { type: "image", src: mirror3 },
      { type: "image", src: mirror4 },
      { type: "image", src: mirror5 },
    ],

    benefits: [
      "Grey lens designed for daytime driving.",
      "Amber lens designed for night driving.",
      "Helps reduce glare from oncoming headlights.",
      "Adjustable and retractable design for convenient positioning.",
      "Designed to fit most cars, SUVs and trucks.",
    ],

    accordions: [
      {
        title: "Product Description",
        icon: FileText,
        content: (
          <>
            <p>
              Make everyday driving more comfortable with the Day and Night
              Anti-Glare Visor. This adjustable automotive visor is designed
              with two lens options to support daytime and nighttime driving.
            </p>
            <p>
              The grey lens is intended for daytime use, while the amber lens is
              designed for night driving. The visor is intended to help reduce
              distracting glare, including glare from oncoming headlights, so
              drivers can enjoy a more comfortable view of the road.
            </p>
            <p>
              Its adjustable, retractable design makes it easy to position on a
              vehicle's existing sun visor. It is designed for use in most cars,
              SUVs and trucks.
            </p>
          </>
        ),
      },
      {
        title: "Day & Night Lens Features",
        icon: ShieldCheck,
        content: (
          <ul>
            <li>
              <strong>Grey Daytime Lens:</strong> Designed for daytime driving
              and bright conditions.
            </li>
            <li>
              <strong>Amber Night Lens:</strong> Designed for nighttime driving
              and to help reduce distracting headlight glare.
            </li>
            <li>
              <strong>Two Lens Options:</strong> Switch between the lens options
              to suit the driving conditions.
            </li>
            <li>
              <strong>Adjustable Position:</strong> The visor can be adjusted to
              help find a suitable viewing position.
            </li>
          </ul>
        ),
      },
      {
        title: "Adjustable Design & Compatibility",
        icon: Settings,
        content: (
          <>
            <p>
              The retractable design is intended to attach to a vehicle's
              existing sun visor and adjust into position when needed.
            </p>
            <p>
              The supplied product information describes it as suitable for most
              cars, SUVs and trucks. Check the dimensions and attachment method
              against your vehicle before purchasing.
            </p>
          </>
        ),
      },
      {
        title: "How to Use",
        icon: BookOpen,
        content: (
          <ol>
            <li>
              Follow the manufacturer's installation instructions to attach the
              visor securely to your vehicle's existing sun visor.
            </li>
            <li>
              Adjust the visor so it does not obstruct your view of the road.
            </li>
            <li>
              Select the grey lens for daytime use or the amber lens for
              nighttime use, as appropriate.
            </li>
            <li>Fold or retract the visor when it is not needed.</li>
          </ol>
        ),
      },
      {
        title: "Product Specifications",
        icon: Package,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Product Type:</strong> Automotive day and night visor.
            </p>
            <p>
              <strong>Manufacturer:</strong> TIMESS (as shown in the supplied
              product reference).
            </p>
            <p>
              <strong>Daytime Lens:</strong> Grey.
            </p>
            <p>
              <strong>Nighttime Lens:</strong> Amber.
            </p>
            <p>
              <strong>Design:</strong> Adjustable and retractable.
            </p>
            <p>
              <strong>Vehicle Compatibility:</strong> Designed for most cars,
              SUVs and trucks.
            </p>
          </div>
        ),
      },
      {
        title: "Important Driving & Safety Information",
        icon: ShieldCheck,
        content: (
          <>
            <p>
              This visor is an accessory and does not replace the vehicle's
              original sun visor, prescription eyewear or safe driving
              practices. It does not guarantee glare elimination or improved
              night vision.
            </p>
            <p>
              Install and adjust the visor before driving. Do not use it if it
              obstructs your view, creates reflections or makes it harder to see
              road users, signs or hazards. Remove or reposition it if
              visibility is reduced. Always follow local driving laws and the
              manufacturer's instructions.
            </p>
          </>
        ),
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Shipping options and delivery estimates are displayed during checkout. Please refer to the Shop Express shipping and returns policies for delivery information and applicable return conditions.",
      },
    ],

    bottomHeading: "A More Comfortable View, Day and Night.",
  },

  // PRODUCT 10: GRAND THEFT AUTO V (PS5)

  "grand-theft-auto-v-ps5": {
    id: "grand-theft-auto-v-ps5",
    name: "Grand Theft Auto V (PS5)",
    price: 50,

    images: [
      { type: "image", src: grand1 },
      { type: "image", src: grand2 },
    ],

    benefits: [
      "Experience Grand Theft Auto V on PlayStation 5.",
      "Digital download code — no physical disc included.",
      "Single-player gaming experience.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content:
          "Experience Grand Theft Auto V on PlayStation 5. Explore the world of Los Santos and follow the stories of its characters in this single-player action-adventure experience.",
      },
      {
        title: "Features & Details",
        icon: Settings,
        content: (
          <ul>
            <li>Designed for PlayStation 5.</li>
            <li>Digital download code included.</li>
            <li>No physical disc included.</li>
            <li>Single-player experience.</li>
          </ul>
        ),
      },
      {
        title: "Important Digital Download Information",
        icon: ShieldCheck,
        content:
          "This product contains a digital download code. According to the supplied product information, the code can only be used with a PlayStation account registered to the United States or Canada. Please confirm your account region before purchasing.",
      },
      {
        title: "Product Details",
        icon: FileText,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Platform:</strong> PlayStation 5.
            </p>
            <p>
              <strong>Language:</strong> English.
            </p>
            <p>
              <strong>Format:</strong> Digital download code.
            </p>
            <p>
              <strong>Game Mode:</strong> Single Player.
            </p>
            <p>
              <strong>Age Recommendation:</strong> 17–20 years, as stated in the
              supplied reference.
            </p>
          </div>
        ),
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "This product is supplied as a digital download code. Please review the applicable digital-product delivery and return conditions before purchasing.",
      },
    ],

    bottomHeading: "Your Next Gaming Adventure Starts Here.",
  },

  // PRODUCT 11: BANG ALERT

  "bang-alert": {
    id: "bang-alert",
    name: "Bang Alert",
    price: 15,

    images: [
      { type: "image", src: solar1 },
      { type: "image", src: solar2 },
      { type: "image", src: solar3 },
      { type: "image", src: solar4 },
    ],

    benefits: [
      "Solar-powered security alarm.",
      "Built-in infrared motion sensor.",
      "Loud horn speaker for security alerts.",
      "Built-in microphone and recording function.",
      "Adjustable volume control.",
    ],

    accordions: [
      {
        title: "Description",
        icon: FileText,
        content: (
          <p>
            Bang Alert is a solar-powered security alarm designed to help
            monitor outdoor spaces. Its motion sensor detects movement and
            activates an audible alert, providing an additional layer of
            security for your property.
          </p>
        ),
      },
      {
        title: "Features & Details",
        icon: Settings,
        content: (
          <ul>
            <li>Solar charging panel.</li>
            <li>Infrared motion detection sensor.</li>
            <li>Built-in loud horn speaker.</li>
            <li>Recording function.</li>
            <li>Built-in microphone.</li>
            <li>Sound switch.</li>
            <li>Adjustable volume control.</li>
            <li>ON/OFF switch.</li>
          </ul>
        ),
      },
      {
        title: "Solar-Powered Operation",
        icon: ShieldCheck,
        content:
          "The integrated solar panel is designed to recharge the device using sunlight. Charging performance and operating duration depend on sunlight exposure and usage conditions.",
      },
      {
        title: "Product Details",
        icon: FileText,
        content: (
          <div className="product-specifications">
            <p>
              <strong>Product Name:</strong> Bang Alert.
            </p>
            <p>
              <strong>Power Source:</strong> Solar-powered.
            </p>
            <p>
              <strong>Detection:</strong> Infrared motion sensor.
            </p>
            <p>
              <strong>Alert:</strong> Loud horn speaker.
            </p>
            <p>
              <strong>Additional Features:</strong> Microphone and recording.
            </p>
            <p>
              <strong>Controls:</strong> Sound switch, volume control and
              ON/OFF.
            </p>
          </div>
        ),
      },
      {
        title: "Installation & Safety",
        icon: ShieldCheck,
        content:
          "Install the alarm securely in a suitable location according to the manufacturer's instructions. Test the motion detection and alert functions after installation. Keep the solar panel exposed to adequate sunlight.",
      },
      {
        title: "Shipping & Returns",
        icon: Truck,
        content:
          "Shipping options and delivery estimates are displayed during checkout. Please refer to the Shop Express shipping and returns policy for applicable conditions.",
      },
    ],

    bottomHeading: "Stay Alert. Protect What Matters.",
  },
};

// ==========================================
// PRODUCT DETAILS COMPONENT
// ==========================================

const ProductDetails = () => {
  const { slug } = useParams();
  const { formatPrice } = useCurrency();

  const [addedToCart, setAddedToCart] = useState(false);

  const product = products[slug];

  const [selection, setSelection] = useState({
    slug,
    index: 0,
  });

  const selectedIndex = selection.slug === slug ? selection.index : 0;

  const handleImageSelect = (index) => {
    setSelection({
      slug,
      index,
    });
  };

  const [packageSelection, setPackageSelection] = useState({
    slug,
    id: "essential",
  });

  const [sizeSelection, setSizeSelection] = useState({
    slug,
    size: "L/XL",
  });

  if (!product) {
    return (
      <main className="product-not-found">
        <h2>Product not found</h2>
        <p>The product you're looking for is unavailable.</p>
      </main>
    );
  }

  const selectedMedia = product.images[selectedIndex];

  const selectedPackageId =
    packageSelection.slug === slug
      ? packageSelection.id
      : product.packages?.[0]?.id;

  const currentPackage = product.packages?.find(
    (item) => item.id === selectedPackageId,
  );

  const currentPrice = currentPackage ? currentPackage.price : product.price;

  const selectedSize =
    sizeSelection.slug === slug ? sizeSelection.size : "L/XL";

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = () => {
    const databaseId = PRODUCT_DATABASE_IDS[slug];

    if (!databaseId) {
      console.error("Product database ID not found:", slug);
      return;
    }

    const cartItemId = [
      product.id,
      currentPackage?.id,
      product.sizes ? selectedSize : null,
    ]
      .filter(Boolean)
      .join("-");

    const cartProduct = {
      id: cartItemId,
      product_id: databaseId,
      name: product.name,
      price: currentPrice,
      image: product.images.find((media) => media.type === "image")?.src,
      route: `/products/${slug}`,
      quantity: 1,

      ...(currentPackage && {
        packageId: currentPackage.id,
        packageName: currentPackage.name,
      }),

      ...(product.sizes && {
        size: selectedSize,
      }),
    };

    const success = addToCart(cartProduct);

    if (success) {
      setAddedToCart(true);

      window.setTimeout(() => {
        setAddedToCart(false);
      }, 1800);
    }
  };

  return (
    <main className="product-details-page">
      <section className="product-layout">
        {/* PRODUCT GALLERY */}

        <div className="product-gallery">
          <div className="main-product-image">
            {selectedMedia.type === "video" ? (
              <video
                src={selectedMedia.src}
                controls
                playsInline
                className="main-product-video"
              />
            ) : (
              <img src={selectedMedia.src} alt={product.name} />
            )}
          </div>

          <div className="product-thumbnails">
            {product.images.map((media, index) => (
              <button
                key={index}
                className={
                  selectedIndex === index ? "thumbnail active" : "thumbnail"
                }
                onClick={() => handleImageSelect(index)}
                aria-label={`View ${product.name} media ${index + 1}`}
              >
                <img
                  src={media.type === "video" ? media.thumbnail : media.src}
                  alt={`${product.name} view ${index + 1}`}
                />

                {media.type === "video" && (
                  <span className="thumbnail-video-icon">
                    <Play size={17} fill="currentColor" />
                  </span>
                )}
              </button>
            ))}
          </div>

          <p className="gallery-counter">
            {selectedIndex + 1} of {product.images.length}
          </p>
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-information">
          <span className="product-label">SHOP EXPRESS COLLECTION</span>

          <h1>{product.name}</h1>

          <div className="product-benefits">
            {product.benefits.map((benefit, index) => (
              <p key={index}>✓ {benefit}</p>
            ))}
          </div>

          {/* PACKAGE SELECTION */}

          {product.packages && (
            <div className="package-selection">
              <h3>
                {product.id === "soothing-massage-therapy"
                  ? "Choose Your Relief"
                  : "1. Choose Your Pack"}
              </h3>

              <div className="package-grid">
                {product.packages.map((pack) => (
                  <button
                    type="button"
                    key={pack.id}
                    className={`package-card ${
                      selectedPackageId === pack.id ? "selected" : ""
                    }`}
                    onClick={() =>
                      setPackageSelection({
                        slug,
                        id: pack.id,
                      })
                    }
                  >
                    {pack.popular && (
                      <span className="package-popular">MOST POPULAR</span>
                    )}

                    <div className="package-image">
                      <img src={pack.image} alt={pack.name} />
                    </div>

                    <div className="package-details">
                      <h4>{pack.name}</h4>
                      <p>{pack.description}</p>
                      <strong>{formatPrice(pack.price)}</strong>
                    </div>

                    <span className="package-radio">
                      {selectedPackageId === pack.id && <span />}
                    </span>
                  </button>
                ))}
              </div>

              {/* SIZE SELECTION - LUMBEASE ONLY */}

              {product.sizes && (
                <>
                  <h3 className="size-heading">2. Choose Your Size</h3>

                  <div className="size-grid">
                    <button
                      type="button"
                      className={
                        selectedSize === "S/M"
                          ? "size-card selected"
                          : "size-card"
                      }
                      onClick={() =>
                        setSizeSelection({
                          slug,
                          size: "S/M",
                        })
                      }
                    >
                      <strong>S/M</strong>
                      <span>26–35in Pant Size | 99–187lbs</span>
                    </button>

                    <button
                      type="button"
                      className={
                        selectedSize === "L/XL"
                          ? "size-card selected"
                          : "size-card"
                      }
                      onClick={() =>
                        setSizeSelection({
                          slug,
                          size: "L/XL",
                        })
                      }
                    >
                      <strong>L/XL</strong>
                      <span>34–43in Pant Size | 110–276lbs</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* PRODUCT PRICE */}

          <div className="product-price">{formatPrice(currentPrice)}</div>

          {/* DELIVERY */}

          <div className="product-delivery">
            <Truck size={19} />
            <span>Worldwide shipping available.</span>
          </div>

          {/* ADD TO CART */}

          <button
            type="button"
            className="add-to-cart-button"
            onClick={handleAddToCart}
          >
            <ShoppingBag size={19} />
            {addedToCart ? "ADDED TO CART ✓" : "ADD TO CART"}
          </button>

          {/* PRODUCT GUARANTEE */}

          <div className="product-guarantee">
            <ShieldCheck size={20} />

            <span>
              {product.id === "lumbease-essential-support-belt"
                ? "60-Day Comfort Guarantee"
                : "Shop with confidence at Shop Express."}
            </span>
          </div>

          {/* PRODUCT ACCORDIONS */}

          <div className="product-accordions">
            {product.accordions.map((item) => {
              const Icon = item.icon;

              return (
                <details className="product-accordion" key={item.title}>
                  <summary>
                    <span>
                      <Icon size={19} />
                      {item.title}
                    </span>

                    <ChevronDown size={19} className="accordion-arrow" />
                  </summary>

                  <div className="accordion-content">{item.content}</div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM HEADING */}

      <section className="product-bottom-heading">
        <h2>{product.bottomHeading}</h2>
      </section>

      {/* INDIVIDUAL PRODUCT REVIEWS */}

      <ProductReviews productId={product.id} />
    </main>
  );
};

export default ProductDetails;
