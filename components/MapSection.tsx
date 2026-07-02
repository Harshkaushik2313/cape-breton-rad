export default function MapSection() {
  return (
    <section className="p-0 relative">
      <div className="w-full h-[450px] bg-gray-100 relative overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2752.5!2d-60.204!3d46.158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4b67ef3e3f8e5c1f%3A0x0!2s518+Grand+Lake+Rd%2C+Sydney%2C+NS+B1P+5T4!5e0!3m2!1sen!2sca!4v1"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps showing Cape Breton Auto-Radiator location"
          className="w-full h-full border-none"
          style={{ filter: 'grayscale(0.2)' }}
        />
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white px-8 py-4 rounded-2xl shadow-lg flex items-center gap-4 z-10">
          <svg width="20" height="28" viewBox="0 0 20 28" fill="none" className="text-secondary shrink-0">
            <path d="M10 0C4.477 0 0 4.477 0 10c0 7.5 10 18 10 18s10-10.5 10-18C20 4.477 15.523 0 10 0zm0 14a4 4 0 110-8 4 4 0 010 8z" fill="currentColor"/>
          </svg>
          <div>
            <h4 className="text-base text-primary font-bold">Cape Breton Auto-Radiator Co.</h4>
            <p className="text-[0.85rem] text-[#8a8a9a]">518 Grand Lake Rd, Sydney, NS</p>
          </div>
        </div>
      </div>
    </section>
  )
}
