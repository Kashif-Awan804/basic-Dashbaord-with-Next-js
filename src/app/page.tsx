"use client"; // Required for client-side interactions

export default function HomePage() {
  const stats = [
    { id: 1, title: "Users", value: 1200, emoji: "👥" },
    { id: 2, title: "Orders", value: 350, emoji: "🛒" },
    { id: 3, title: "Revenue", value: "$24,500", emoji: "💰" },
    { id: 4, title: "Products", value: 45, emoji: "📦" },
  ];

  const quickLinks = [
    { id: 1, name: "Products", href: "/products", emoji: "📦" },
    { id: 2, name: "Orders", href: "/orders", emoji: "🛒" },
    { id: 3, name: "Settings", href: "/settings", emoji: "⚙️" },
  ];

  return (
    <div className="p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Welcome Back, Admin! 🚀
        </h1>
        <p className="text-gray-300 mt-2">
          Here’s an overview of your dashboard.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-white/10 backdrop-blur-md border border-gray-700 p-5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="text-4xl mb-2">{stat.emoji}</div>
            <h2 className="text-xl font-semibold">{stat.title}</h2>
            <p className="text-gray-300 text-lg mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Quick Links</h2>
        <div className="flex gap-4 flex-wrap">
          {quickLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-gray-700 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
            >
              <span className="text-2xl">{link.emoji}</span>
              <span className="font-semibold">{link.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
