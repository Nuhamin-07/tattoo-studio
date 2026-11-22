"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "Pick your artist, then use the Book Appointment page or call the studio. Send a description of your design and any photo references so the artist can plan the session.",
  },
  {
    question: "Does it hurt?",
    answer:
      "Most people describe it as a scratching or buzzing feeling. Pain depends on the placement, your tolerance and how rested you are. Eat a good meal before you come in.",
  },
  {
    question: "How long does a tattoo take to heal?",
    answer:
      "The surface of most tattoos heals in two to three weeks. The deeper skin can take a few months to fully settle.",
  },
  {
    question: "How old do I have to be?",
    answer:
      "Our studio policy is 18 and over, with a valid government photo ID. We do not tattoo minors.",
  },
  {
    question: "How much does a tattoo cost?",
    answer:
      "Price depends on size, detail, placement and the artist. Your artist will give you a quote after the consultation.",
  },
  {
    question: "How do I care for my new tattoo?",
    answer:
      "Follow the aftercare card your artist gives you. Keep it clean, moisturise lightly, and avoid sun, swimming and soaking until it has healed.",
  },
  {
    question: "What forms of payment are accepted?",
    answer:
      "Please confirm the accepted payment methods when you book, so you know what to bring.",
  },
  {
    question: "Do I need a deposit to book?",
    answer:
      "A deposit is usually needed to secure your appointment. Confirm the current amount when you book.",
  },
  {
    question: "Can I bring my own design?",
    answer:
      "Yes. Bring your reference images or a sketch. Your artist will review it, suggest changes for placement and sizing, and make it work on skin.",
  },
  {
    question: "Can I get a cover-up or rework?",
    answer:
      "Many older tattoos can be covered or reworked. Send a clear photo of the existing piece so the artist can judge what is possible before you book.",
  },
  {
    question: "How long does a session take?",
    answer:
      "It depends on size and detail. Small pieces can take under an hour, while larger designs may need several sessions. Your artist will tell you the estimate during the consultation.",
  },
  {
    question: "Can I bring a friend to my appointment?",
    answer:
      "Please check with the studio first. Space is limited, and guests are usually welcome as long as they wait quietly and follow studio rules.",
  },
  {
    question: "Is tattooing safe?",
    answer:
      "We use single-use needles, sterilised equipment and disposable barriers for every client. Your artist will also explain the aftercare steps that keep healing safe.",
  },
  {
    question: "Can I cancel or reschedule my appointment?",
    answer:
      "Yes, but please give as much notice as you can. Check the studio's cancellation terms when you book, since the deposit may depend on timing.",
  },
  {
    question: "Do you tattoo over scars or on sensitive areas?",
    answer:
      "Your artist will assess the skin before you book. Some scars and sensitive areas need extra planning, so describe the area in your booking request.",
  },
  {
    question: "How do I choose the right artist?",
    answer:
      "Look through the artist gallery for the style you like. Each artist specialises in different work, so choose the one whose portfolio matches your idea.",
  },
];

function FaqItem({ question, answer, isOpen, onToggle, index }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 last:mb-0"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d999] focus-visible:ring-offset-4 focus-visible:ring-offset-[#141414]"
      >
        <span
          className="block text-[clamp(1.9rem,3vw,2.75rem)] uppercase leading-[1.02] tracking-[0.02em] text-[#e9e9e9] transition-colors duration-300 group-hover:text-[#f1d999]"
          style={{ fontFamily: "var(--font-condensed)" }}
        >
          {question}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p
              className="mt-6 text-[15px] leading-7 text-[#c9c9c9] sm:text-base"
              style={{ fontFamily: "var(--font-geist-mono)" }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FaqSection() {
  // Every answer starts open. Each one can close and reopen without affecting the others.
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set(faqs.map((_, index) => index)));

  const toggle = (index: number) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];

  return (
    <section className="bg-[#141414] px-6 py-20 text-white sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-x-20 md:grid-cols-2">
        {columns.map((column, columnIndex) => (
          <div key={columnIndex}>
            {column.map((faq, rowIndex) => {
              const index = columnIndex * half + rowIndex;
              return (
                <FaqItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                  index={index}
                  isOpen={openItems.has(index)}
                  onToggle={() => toggle(index)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
