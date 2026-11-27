import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Section10() {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  const faqItems = [
    {
      id: 'item-1',
      question: 'How long does shipping take?',
      answer:
        'Standard shipping takes 3-5 business days, depending on your location. Express shipping options are available at checkout for 1-2 business day delivery.',
    },
    {
      id: 'item-2',
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Google Pay. For enterprise customers, we also offer invoicing options.',
    },
    {
      id: 'item-3',
      question: 'Can I change or cancel my order?',
      answer:
        'You can modify or cancel your order within 1 hour of placing it. After this window, please contact our customer support team who will assist you with any changes.',
    },
    {
      id: 'item-4',
      question: 'Do you ship internationally?',
      answer:
        "Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days. Additional customs fees may apply depending on your country's import regulations.",
    },
    {
      id: 'item-5',
      question: 'What is your return policy?',
      answer:
        'We offer a 30-day return policy for most items. Products must be in original condition with tags attached. Some specialty items may have different return terms, which will be noted on the product page.',
    },
  ];

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="content-container">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-2xl lg:sticky lg:top-24 lg:col-span-5 lg:max-w-md">
            <h2 className="heading-lg text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted subtitle mt-3 text-balance sm:mt-4">
              Discover quick and comprehensive answers to common questions about our platform, services, and features.
            </p>

            <p className="text-muted mt-4 text-sm sm:mt-6 sm:text-base">
              Can&apos;t find what you&apos;re looking for? Contact our{' '}
              <a href="#" className="text-primary font-medium transition-opacity hover:underline hover:opacity-80">
                customer support team
              </a>
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full space-y-1">
              {faqItems.map((item) => {
                const isOpen = openItem === item.id;

                return (
                  <div
                    key={item.id}
                    className={`border-border rounded-xl border-b border-dotted transition-colors duration-300 ease-in-out last:border-none ${
                      isOpen ? 'bg-primary/5' : 'hover:bg-primary/5'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="group text-foreground focus-visible:ring-primary flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-4 py-4 text-left text-base font-medium transition-colors duration-200 hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none sm:px-5"
                      >
                        <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
                          {item.question}
                        </span>

                        <ChevronDown
                          className={`text-muted h-5 w-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                      </button>
                    </h3>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`text-muted px-4 pb-4 text-sm leading-relaxed transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-5 sm:text-base ${
                            isOpen ? 'translate-y-0' : '-translate-y-1.5'
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
