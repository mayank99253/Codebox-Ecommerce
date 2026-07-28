const FacebookSignInButton = ({ onClick, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="
        relative flex items-center justify-between
        w-auto max-w-[400px] min-w-fit h-10
        px-3 rounded
        bg-[#1877F2] border border-[#1877F2]
        text-white text-sm font-medium
        font-['Roboto',_arial,_sans-serif]
        tracking-[0.25px]
        cursor-pointer select-none
        transition-colors duration-200
        outline-none overflow-hidden
        disabled:cursor-default disabled:bg-[#1877F2]/40 disabled:border-transparent
        hover:bg-[#166FE5]
        hover:shadow-[0_1px_2px_0_rgba(60,64,67,0.30),0_1px_3px_1px_rgba(60,64,67,0.15)]
        group
      "
    >
      {/* hover/active overlay */}
      <span
        className="
          absolute inset-0
          opacity-0 group-active:opacity-[0.12] group-focus:opacity-[0.12]
          bg-black
          transition-opacity duration-200
        "
      ></span>

      <div className="flex items-center w-full h-full relative">
        <div className="h-5 w-5 min-w-[20px] mr-2.5 disabled:opacity-[0.38]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="block"
          >
            <path
              fill="#ffffff"
              d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z"
            ></path>
          </svg>
        </div>
        <span className="flex-grow text-left overflow-hidden text-ellipsis whitespace-nowrap">
          Continue with Facebook
        </span>
      </div>
    </button>
  );
};

export default FacebookSignInButton;