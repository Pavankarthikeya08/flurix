export const Sec= () => {
  const features = [
    {
      icon: "⏱️",
      title: "Auto-Delete",
      description: "Files are automatically deleted after 10 minutes",
      color: "text-blue-500"
    },
    {
      icon: "🔒",
      title: "Secure Storage",
      description: "Files stored securely in Cloudinary with encryption",
      color: "text-pink-500"
    },
    {
      icon: "🛡️",
      title: "No Tracking",
      description: "We don't track downloads or store user data",
      color: "text-green-500"
    },
    {
      icon: "👁️",
      title: "No Sign-Up",
      description: "Complete privacy - no accounts or personal info required",
      color: "text-yellow-500"
    }
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Security & Privacy First</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Your privacy matters. Flurix is designed with security and anonymity at its core.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4 text-xl ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-gray-100 border border-gray-300">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">How It Works</h3>
            <p className="text-gray-500 mb-4">
              Files are uploaded with a unique, random ID. No personal information is required or stored.
              After 10 minutes, files are permanently deleted from our servers.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                Upload
              </span>
              <span>→</span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-pink-500" />
                Share
              </span>
              <span>→</span>
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                Auto-Delete
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
