const NotificationDropdown = ({ notifications }) => {
  return (
    <div
      className="absolute right-0 top-12 w-80 rounded-2xl shadow-xl z-50"
      style={{
        background: "#141824",
        border: "1px solid #1e2535",
      }}
    >
      <div className="p-4 border-b border-[#1e2535]">
        <h3 className="text-white font-semibold text-lg">
          Notifications
        </h3>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <p className="text-slate-400 text-sm p-4">
            No notifications
          </p>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className="p-4 border-b border-[#1e2535] hover:bg-[#1e2535] transition"
            >
              <div className="flex justify-between">
                <h4 className="text-white text-sm font-medium">
                  {item.title}
                </h4>

                <span className="text-xs text-slate-500">
                  {item.time}
                </span>
              </div>

              <p className="text-slate-400 text-sm mt-1">
                {item.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;