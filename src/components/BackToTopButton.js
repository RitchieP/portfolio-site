"use client";

export default function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="cursor-pointer text-[#ced4c1] hover:text-[#edede6] transition-colors text-left"
    >
      Back to top ↑
    </button>
  );
}
