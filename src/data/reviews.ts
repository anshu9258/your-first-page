// REAL Google Business Profile reviews only — copy them word-for-word from your
// Google listing. Never invent or edit reviews. To add one, append an object below.
//
// name:       the reviewer's name exactly as Google shows it.
// text:       the review text, word for word.
// localGuide: true if Google shows the "Local Guide" badge for the reviewer.
// rating:     1–5.
//
// Reviews that Google cut off with "… More" are NOT included: paste the full text first.

export interface Review {
  name: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  localGuide?: boolean;
}

// Link to your Google reviews page (the "View all Google reviews" link). Leave empty to hide the button.
export const googleReviewsUrl = "";

export const reviews: Review[] = [
  {
    name: "Ashu Singh",
    localGuide: true,
    rating: 5,
    text: "If you’re looking for professional SEO services in Gorakhpur, this team is outstanding. They optimized my Google Business Profile and website perfectly. I’ve started getting more inquiries and traffic. This team is a humble and professional.",
  },
  {
    name: "Yogendra Jaiswar",
    localGuide: true,
    rating: 5,
    text: "It's really a great experience and thanks a lot for providing us our first fully functional website and helping us getting recognised online...thanks to you and your team...",
  },
  {
    name: "surinder kumar chaudhary",
    rating: 5,
    text: "I had a great experience working with Your First Page. They are truly a reliable SEO company in Gorakhpur. My website ranking improved within a few months.",
  },
  {
    name: "Aman Pal",
    rating: 5,
    text: "Amazing service! My website looks professional and user-friendly. The team was very supportive and delivered everything on time. Highly recommended!",
  },
  {
    name: "Avinash Kumar",
    rating: 5,
    text: "Website aur software acha banaye the... thank you for digital service hama business acha grow kiya aapke help se",
  },
  {
    name: "Harsh Vardhan Singh",
    rating: 5,
    text: "Got to know about them from a friend of mine for my website design. They are very professional and helped us in meeting all our requirements. Would definitely recommend others to reach out to them for your website design and seo optimisation.",
  },
  {
    name: "Haroon Ali",
    rating: 5,
    text: "I got amazing results with Your First Page. Truly the best SEO agency in Gorakhpur for ranking and Google visibility",
  },
  {
    name: "NISHANT RAJ",
    rating: 5,
    text: "Wonderful experience...I never expect this type of service...u guys done a lot for me...I will suggest everyone for \"web development, Web designing, SEO purpose, Social Media Ads and Promotions\" go with Your First Page.",
  },
  {
    name: "irfan ali",
    rating: 5,
    text: "The most professional digital marketing office in Gorakhpur. They explained everything clearly and did exactly what they promised.",
  },
  {
    name: "BOSCHCARSERVICEUSHAAUTOMOBILE",
    localGuide: true,
    rating: 5,
    text: "If you need a trusted digital marketing company in Gorakhpur, Your First Page is the right choice. They helped my business grow fast.",
  },
  {
    name: "Rishi Singh",
    rating: 5,
    text: "I needed website creation near me, and Your First Page handled everything quickly and professionally.",
  },
  {
    name: "Vicky Nishad",
    rating: 5,
    text: "Their SEO services in Gorakhpur are excellent my gmb ranking improved withen weeks iam very happy",
  },
  {
    name: "vivekanand vicky",
    rating: 5,
    text: "Best Digital Marketing Company in Gorakhpur.. Very professional team for all your requirements web developer, search engine optimisation and social media ads..",
  },
  {
    name: "Aditya Kharwar",
    rating: 5,
    text: "YOUR FIRST PAGE truely creates amazing website Their web sir design ar very professional and the services are timely and excellent im fully satisfied with their work and would definitely recommender them to others",
  },
  {
    name: "Asiya Nijam",
    rating: 5,
    text: "I believe Your First Page is the best SEO company in Gorakhpur India Very honest dedicated and result driven",
  },
  {
    name: "Suraj Chaudhary",
    rating: 5,
    text: "Your first page made my website professional and user friendly the work was fast and excellent highly recommend 👍",
  },
  {
    name: "akash rastogi",
    rating: 5,
    text: "If you're seeking a reliable web development partner, look no further! They delivers top-notch quality, reliability, and value.",
  },
  {
    name: "Rahul Kumar",
    rating: 5,
    text: "Best digital marketing company for all yours requirement. Visit them if you want to grow your business online and to make your presence in top of search results.",
  },
  {
    name: "Rahul Singh",
    rating: 5,
    text: "Best Search engine optimisation SEO service in gorakhpur...All staff behaviour is very nice and calm. most important thing affordable price range.",
  },
  {
    name: "Rakesh Jha",
    localGuide: true,
    rating: 5,
    text: "A very good service provider and huge knowledge about web related work.",
  },
  {
    name: "Narendra Goswami",
    rating: 5,
    text: "Excellent work, I'm very happy, you have make my website as I want.... Thank you so much.",
  },
  {
    name: "RAVI RANJAN",
    localGuide: true,
    rating: 5,
    text: "Excellent service excellent work great work complete satisfaction",
  },
  {
    name: "awanish kumar",
    rating: 5,
    text: "On of the best for Your First Page to website development and Search engine optimisation…also best in facebook Instagram ads.",
  },
  {
    name: "RadheyShyam Shah",
    rating: 5,
    text: "Best website developer.one website for my frnd created from here.Working very smoothly.He has started his business in Patna and have created his website from here.",
  },
  {
    name: "Tripti Srivastava",
    rating: 5,
    text: "All staff behaviour are very good. Best SEO services in gorakhpur with affordable price.",
  },
  {
    name: "Sachin Sharma",
    rating: 5,
    text: "Amazing services and outstanding team who is always to troubleshoot your queries..",
  },
  {
    name: "Shabya Srivastav",
    rating: 5,
    text: "Thankyou team...You have done a lot for my social media facebook Instagram ads..",
  },
  {
    name: "Raj Raj",
    rating: 5,
    text: "Your services are best for all thankyou sar for creat my website and social media Ads",
  },
  {
    name: "ashwany pandey",
    rating: 5,
    text: "All work is good in best price and place",
  },
  {
    name: "Kshitij Pratap Singh",
    rating: 5,
    text: "The service was quick and the staff was friendly.",
  },
  {
    name: "Adarsh pratap Singh",
    rating: 5,
    text: "The Best website developer platform I'm happy 😊😊😊😊😊 Thankyou team Your First Page",
  },
  {
    name: "Arvind Kumar",
    rating: 5,
    text: "Best websites developer in gorakhpur city good work & good price 👍🙂",
  },
  {
    name: "mohit singh",
    rating: 5,
    text: "Best company for web development, SEO and meta ads.",
  },
  {
    name: "Anuj Rao",
    rating: 5,
    text: "Best seo company in Gorakhpur thank you your first page",
  },
  {
    name: "Aman Shahi",
    localGuide: true,
    rating: 5,
    text: "Best Website Developer SEO Great Work 👍👍",
  },
  {
    name: "Nirmal srivastava",
    rating: 5,
    text: "Best' company in Gorakhpur for digital services",
  },
  {
    name: "vaibhav srivastava",
    rating: 5,
    text: "These people are doing awesome job keep it up team 👍👍",
  },
  {
    name: "Sagar Ranjan",
    rating: 5,
    text: "Such a best platform in website developing @Gorakhpur",
  },
  {
    name: "OM PRAKASH YADAV",
    rating: 5,
    text: "Best website developing company in Up & bihar please visit",
  },
  {
    name: "Amusing Factor",
    rating: 5,
    text: "Best website company in UP east.",
  },
  {
    name: "Anshu Srivastava",
    rating: 5,
    text: "Great user experience.",
  },
  {
    name: "Kuhu Pandey",
    rating: 5,
    text: "Best SEO agency in Gorakhpur",
  },
  {
    name: "vikash mishra",
    rating: 5,
    text: "Very nice service for all your business. SEO, Mera Ads",
  },
  {
    name: "Pranav Chauhan",
    rating: 5,
    text: "Right place to be your organization live.",
  },
];
