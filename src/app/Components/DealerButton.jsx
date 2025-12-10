"use client";

export default function DealerButton() {
  const scrollToForm = () => {
    // Update URL without refreshing
    const params = new URLSearchParams(window.location.search);
    params.set("subject", "Vill bli återförsäljare");

    // Push updated URL (no reload)
    window.history.pushState({}, "", `/?${params.toString()}`);

    // Smooth scroll to the form
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={scrollToForm}
      className="px-4 py-2 rounded-full bg-orange-600 text-white 
                 font-medium shadow-md hover:bg-orange-700 hover:shadow-lg 
                 transition-all duration-200"
    >
      Bli återförsäljare
    </button>
  );
}
