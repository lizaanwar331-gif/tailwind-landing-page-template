export default function LargeTestimonial() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="py-14 text-center md:py-20">
          <div className="mx-auto mb-6 h-16 w-16 overflow-hidden rounded-full bg-gray-200">
            <img
              className="h-full w-full object-cover"
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80"
              alt="Customer portrait"
            />
          </div>
          <p className="text-2xl font-bold leading-snug text-gray-950 md:text-3xl">
            "The AeroFlex Runner feels like a performance shoe but looks clean
            enough for meetings. I wore it on a travel day and did not think
            about my feet once."
          </p>
          <div className="mt-5 text-sm font-medium text-gray-500">
            <span className="text-gray-800">Daniel Morgan</span>
            <span className="px-2 text-gray-300">/</span>
            Verified customer
          </div>
        </div>
      </div>
    </section>
  );
}
