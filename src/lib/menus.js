import {
  FiBookmark, FiCheckSquare, FiCreditCard, FiFileText, FiGrid,
  FiList, FiPlusSquare, FiUser, FiUsers,
} from "react-icons/fi";

const profile = { href: "/dashboard/profile", label: "Update Profile", Icon: FiUser };

export const menus = {
  student: [
    { href: "/dashboard/student", label: "Overview", Icon: FiGrid, exact: true },
    { href: "/dashboard/student/my-applications", label: "My Applications", Icon: FiFileText },
    { href: "/dashboard/student/saved", label: "Saved Tuitions", Icon: FiBookmark },
    profile,
  ],
  tutor: [
    { href: "/dashboard/tutor", label: "Overview", Icon: FiGrid, exact: true },
    { href: "/dashboard/tutor/post-tuition", label: "Post Tuition", Icon: FiPlusSquare },
    { href: "/dashboard/tutor/my-tuitions", label: "My Tuitions", Icon: FiList },
    { href: "/dashboard/tutor/applicants", label: "Applicants", Icon: FiUsers },
    profile,
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", Icon: FiGrid, exact: true },
    { href: "/dashboard/admin/users", label: "User Management", Icon: FiUsers },
    { href: "/dashboard/admin/tuitions", label: "Tuition Approval", Icon: FiCheckSquare },
    { href: "/dashboard/admin/transactions", label: "Transactions", Icon: FiCreditCard },
    profile,
  ],
};