import { useState, useEffect, useRef } from "react";
import { Bell, Moon, Sun } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import NotificationDropdown from "../components/NotificationDropdown.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
const greeting = () => {
  const h = new Date().getHours();

  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

const formatToday = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

const Topbar = () => {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "";

  const [showNotifications, setShowNotifications] = useState(false);
const notificationRef = useRef(null);
  const notifications = [
    {
      id: 1,
      title: "Transaction Added",
      message: "Salary of ₹80,000 was added.",
      time: "2 min ago",
    },
    {
      id: 2,
      title: "Expense Added",
      message: "Shopping expense of ₹500.",
      time: "10 min ago",
    },
    {
      id: 3,
      title: "Budget Alert",
      message: "Shopping budget reached 90%.",
      time: "1 hr ago",
    },
  ];
useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setShowNotifications(false);
    }
  };

  if (showNotifications) {
    document.addEventListener("mousedown", handleClickOutside);
  }

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, [showNotifications]);
  return (
    <header
      className="relative h-16 flex items-center justify-between px-6 shrink-0"
      style={{
        background: "#0f1117",
        borderBottom: "1px solid #1e2535",
      }}
    >
      {/* Greeting */}
      <div>
        <div className="text-sm font-semibold text-white tracking-tight">
          {greeting()}
          {firstName && `, ${firstName}`} 👋
        </div>

        <div className="text-xs" style={{ color: "#64748b" }}>
          {formatToday()}
        </div>
      </div>

      {/* Right Side */}
     <div
  ref={notificationRef}
  className="relative flex items-center gap-2"
>

        
        {/* Notification Button */}
        <button
          title="Notifications"
          onClick={() => setShowNotifications((prev) => !prev)}
          className="relative h-9 w-9 rounded-xl flex items-center justify-center transition"
          style={{
            color: "#64748b",
            background: "transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#1e2535";
            e.currentTarget.style.color = "#e2e8f0";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "#64748b";
          }}
        >
          <Bell size={16} />

          <span
            className="absolute top-2 right-2 h-2 w-2 rounded-full"
            style={{ background: "#06b6d4" }}
          />
        </button>

        {/* Notifications Dropdown */}
        {showNotifications && (
          <NotificationDropdown notifications={notifications} />
        )}
      </div>
    </header>
  );
};

export default Topbar;