import moongoose from "mongoose";

// TutorProfile
// Example:
// │
// ├── user
// ├── headline
// ├── bio
// ├── subjects[]
// ├── qualifications[]
// ├── experience
// ├── hourlyRate
// ├── languages[]
// ├── profileImage
// ├── rating
// ├── totalReviews
// ├── totalLessons
// ├── isVerified
// └── timezone
// User 1 ───── 1 TutorProfile

// Example:
// Tutor
// ├── Mathematics
// ├── Physics
// ├── 5 Years Experience
// ├── ₹800/hour
// ├── 4.8 Rating
// └── 124 Reviews

const tutorProfileSchema = new moongoose.Schema({
  user: {
    type: moongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  headline: {
    type: String,
    default: null,
  },
  bio: {
    type: String,
    required: true,
  },
  subjects: {
    type: [String],
    required: true,
  },
  qualifications: {
    type: [String],
    required: true,
  },
  experienceInYears: {
    type: String,
    required: true,
  },
  hourlyRate: {
    type: Number,
    required: true,
  },
  languages: {
    type: [String],
    required: true,
  },
  profileImage: {
    type: String,
    default:
      "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y",
  },
  rating: {
    type: Number,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
  totalLessons: {
    type: Number,
    default: 0,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  timezone: {
    type: String,
    required: true,
  },
});

const TutorProfile = moongoose.model("TutorProfile", tutorProfileSchema);
export default TutorProfile;
