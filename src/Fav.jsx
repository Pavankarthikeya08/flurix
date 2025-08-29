import { useState } from "react";

export const Faq = () => {
  const faqs = [
    {
      question: "How long are files stored?",
      answer:
        "Files are automatically deleted after exactly 10 minutes from upload. This ensures maximum privacy and prevents long-term storage of your data.",
    },
    {
      question: "What's the maximum file size?",
      answer:
        "You can upload files up to 100MB in size. We support all file types including documents, images, videos, audio files, and archives.",
    },
    {
      question: "Is my data really private?",
      answer:
        "Yes! We don't require any personal information, don't track downloads, and permanently delete files after 10 minutes. Your files are stored securely and accessed only via the unique ID.",
    },
    {
      question: "How do I use the QR code?",
      answer:
        "The QR code contains the download link for your file. Anyone can scan it with their phone's camera to instantly access the download page. Perfect for quick sharing!",
    },
    {
      question: "What happens if I lose the file ID?",
      answer:
        "Unfortunately, if you lose the file ID, there's no way to recover it. This is by design to ensure privacy - we don't store any metadata that could link files to users.",
    },
    {
      question: "Can I extend the 10-minute limit?",
      answer:
        "No, the 10-minute limit is fixed and cannot be extended. This ensures consistent privacy protection for all users. If you need longer storage, simply re-upload the file.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about Flurix
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg px-6 py-4 bg-white shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left font-medium focus:outline-none"
              >
                <span>{faq.question}</span>
                <span
                  className={`transform transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openIndex === index && (
                <div className="mt-2 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
