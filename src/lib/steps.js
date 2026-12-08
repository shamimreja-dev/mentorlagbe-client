import { FiCheckCircle, FiEdit3, FiSearch, FiSend, FiShield, FiUserPlus } from "react-icons/fi";

export const generalSteps = [
  { Icon: FiUserPlus, title: "Create an Account", text: "Sign up as a Student or Tutor in under a minute." },
  { Icon: FiSearch, title: "Search & Filter", text: "Find approved tuitions by subject, class level and mode." },
  { Icon: FiSend, title: "Apply or Post", text: "Students apply with one form, tutors post their batches." },
  { Icon: FiCheckCircle, title: "Track in Real Time", text: "Follow every application from pending to accepted." },
];

export const studentSteps = [
  { Icon: FiUserPlus, title: "Sign up as Student", text: "Create your free student account." },
  { Icon: FiSearch, title: "Find a Tuition", text: "Use search and filters to shortlist the best batches." },
  { Icon: FiSend, title: "Apply Online", text: "Send phone, preferred schedule and a short note." },
  { Icon: FiCheckCircle, title: "Get Accepted", text: "Track status and review your tutor after acceptance." },
];

export const tutorSteps = [
  { Icon: FiUserPlus, title: "Sign up as Tutor", text: "Create your tutor account and complete your profile." },
  { Icon: FiEdit3, title: "Post a Tuition", text: "Add subject, fee, schedule and a banner image." },
  { Icon: FiShield, title: "Admin Approval", text: "Our team reviews your post before it goes live." },
  { Icon: FiCheckCircle, title: "Manage Applicants", text: "Accept or reject student applications from your dashboard." },
];