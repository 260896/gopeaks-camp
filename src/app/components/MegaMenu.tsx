import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';

interface MegaMenuCard {
  title: string;
  description: string;
  image: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

interface MegaMenuLink {
  label: string;
  href: string;
}

interface MegaMenuColumn {
  title: string;
  links: MegaMenuLink[];
}

interface Props {
  isOpen: boolean;
  cards: MegaMenuCard[];
  columns: MegaMenuColumn[];
}

export function MegaMenu({ isOpen, cards, columns }: Props) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="absolute left-0 right-0 top-full z-40 border-t bg-white shadow-xl"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-12">
            <div className="grid grid-cols-12 gap-12">
              <div className="col-span-7">
                <div className="grid grid-cols-2 gap-8">
                  {cards.map((card, i) => (
                    <div key={i} className="group">
                      <div className="mb-4 aspect-[4/3] overflow-hidden rounded-xl">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <h3 className="mb-1 text-lg font-semibold text-black">{card.title}</h3>
                      <p className="mb-4 text-sm text-gray-600">{card.description}</p>

                      <div className="flex items-center gap-3">
                        <Link to={card.primaryCta.href} className="edge-glow-btn edge-glow-ready inline-flex rounded-full p-[1.25px]">
                          <span className="edge-glow-btn__inner inline-flex rounded-full bg-black px-5 py-2 text-sm font-medium text-white">
                            {card.primaryCta.label}
                          </span>
                        </Link>

                        <Link to={card.secondaryCta.href} className="text-sm font-medium text-gray-700 transition hover:text-black">
                          {card.secondaryCta.label}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-5">
                <div className="grid grid-cols-2 gap-10">
                  {columns.map((column, i) => (
                    <div key={i}>
                      <h4 className="mb-4 text-sm font-semibold text-black">{column.title}</h4>
                      <ul className="space-y-3">
                        {column.links.map((link, index) => (
                          <li key={index}>
                            <Link to={link.href} className="text-sm text-gray-600 transition hover:text-black">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
