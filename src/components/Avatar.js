export default function Avatar({ user, size = "w-10" }) {
  return (
    <div className="avatar avatar-placeholder">
      <div className={`${size} rounded-full bg-primary text-primary-content ring-2 ring-primary/30 ring-offset-2 ring-offset-base-100`}>
        {user?.image ? (
          <img src={user.image} alt={user?.name || "User"} referrerPolicy="no-referrer" />
        ) : (
          <span className="font-bold">{user?.name?.[0]?.toUpperCase() || "U"}</span>
        )}
      </div>
    </div>
  );
}