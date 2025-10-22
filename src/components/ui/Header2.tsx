import React from "react";

const Header: React.FC = () => {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-blue-600">
          <svg
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z"
              fill="currentColor"
            ></path>
          </svg>
          <h2 className="text-lg font-bold text-gray-900">BusTickets Co.</h2>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          <a className="text-gray-600 hover:text-gray-900" href="#">
            Dashboard
          </a>
          <a className="text-gray-600 hover:text-gray-900" href="#">
            Bookings
          </a>
          <a className="text-blue-600 font-semibold" href="#">
            Customers
          </a>
          <a className="text-gray-600 hover:text-gray-900" href="#">
            Reports
          </a>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-full p-2 text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <div
          className="bg-center bg-no-repeat bg-cover rounded-full size-10"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBIhu9TKTstFX4XZ7HrR5ifS4ETqrcETgmtRUdnr0xLzJrT99OadckWN3wRlkyX4dGtwruhmGdesy8dfsb3i1IUzSEDAkM-FnTDedCXDbf7WKU3a8K50CXSGLIADzzEyyNpMQbatZcMIQ2BjcwjKstamgVP7XRCkogjmm8bM-ItDl3eKUK9xseNU0EXyHAgFI6nqamFxcFo7oTfctX49Kv5Qeu6E1uobQYrlX8jCOXOCKyV14E9ebCkg2-RcsYArlKkTLWZMpXHPF8")',
          }}
        ></div>
      </div>
    </header>
  );
};

export default Header;
