import moongoose from "mongoose";

// StudentProfile
// │
// ├── user
// ├── bio
// ├── preferredSubjects[]
// ├── preferredLanguage
// ├── timezone
// ├── learningGoals
// └── preferences
// User 1 ───── 1 StudentProfile

const studentProfileSchema = new moongoose.Schema({
  user: {
    type: moongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bio: {
    type: String,
    required: true,
  },
  preferredSubjects: {
    type: [String],
    required: true,
  },
  preferredLanguage: {
    type: String,
    required: true,
  },
  timezone: {
    type: String,
    required: true,
  },
  learningGoals: {
    type: String,
    required: true,
  },
  preferences: {
    type: String,
    required: true,
  },
});

const StudentProfile = moongoose.model("StudentProfile", studentProfileSchema);
export default StudentProfile;
