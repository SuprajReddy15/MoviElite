export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm">© {new Date().getFullYear()} MoviElite. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="https://github.com/yourprofile" target="_blank" className="hover:text-white">
            GitHub
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" className="hover:text-white">
            LinkedIn
          </a>
          <a href="mailto:youremail@example.com" className="hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
