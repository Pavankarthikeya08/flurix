export const Foot = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-300">
      <div className="max-w-4xl mx-auto text-center">
        {/* Logo + Name */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            {/* Simple upload icon using emoji (can replace with SVG) */}
            <span className="text-white text-sm">⬆</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Flurix
          </span>
        </div>

        {/* Tagline */}
        <p className="text-gray-500 mb-6 max-w-md mx-auto">
          Instant file sharing without the hassle. Private, secure, and lightning fast.
        </p>

        {/* Links */}
        <div className="flex items-center justify-center gap-6 mb-6 text-sm">
          <a
            href="#"
            className="text-gray-500 hover:text-blue-500 transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-blue-500 transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-blue-500 transition-colors flex items-center gap-1"
          >
            {/* GitHub SVG icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.5 1.1 3.1.8.1-.7.3-1.1.6-1.4-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.2 11.2 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.4-2.7 5.4-5.3 5.7.4.4.6 1 .6 2v3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
            GitHub
          </a>
        </div>

        {/* Footer note */}
        <div className="flex items-center justify-center gap-1 text-sm text-gray-500">
          <span>Made with</span>
          <span className="text-red-500">❤️</span>
          <span>for privacy</span>
        </div>
      </div>
    </footer>
  );
};
