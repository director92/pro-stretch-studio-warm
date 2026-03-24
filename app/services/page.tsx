import Link from 'next/link';
import { services } from '@/data/services';
import { instructors } from '@/data/instructors';
import { classPricing } from '@/data/pricing';
import { Sparkles, HeartPulse, Waves, Zap, Hand, Users, Flower2, Star, Baby, Music4, Theater, PartyPopper, Ribbon } from 'lucide-react';

const serviceIcons: Record<string, React.ReactNode> = {
  'assisted-stretching-initial':  <Sparkles size={22} strokeWidth={1.5} />,
  'lower-body-assisted-stretch':  <Waves size={22} strokeWidth={1.5} />,
  'upper-body-assisted-stretch':  <Zap size={22} strokeWidth={1.5} />,
  'full-body-assisted-stretch':   <Ribbon size={22} strokeWidth={1.5} />,
  'duo-stretch-session':          <Users size={22} strokeWidth={1.5} />,
  'massotherapy':                 <Hand size={22} strokeWidth={1.5} />,
  'stretching-mobility-class':    <Ribbon size={22} strokeWidth={1.5} />,
  'mat-pilates':                  <Flower2 size={22} strokeWidth={1.5} />,
  'workshops':                    <Star size={22} strokeWidth={1.5} />,
  'kids-gymnastics':              <Baby size={22} strokeWidth={1.5} />,
  'belly-dance':                  <Music4 size={22} strokeWidth={1.5} />,
  'dance-workshops':              <Theater size={22} strokeWidth={1.5} />,
  'performances':                 <PartyPopper size={22} strokeWidth={1.5} />,
  'kids-dance':                   <Users size={22} strokeWidth={1.5} />,
};

export default function ServicesPage() {
  const privateSessions = services.filter((s) => s.category === 'private' && s.id !== 'performances');
  const groupClasses = services.filter((s) => s.category === 'group');
  const danceClasses = services.filter((s) => s.category === 'dance' && s.id !== 'performances');
  const performances = services.find((s) => s.id === 'performances');

  const getInstructors = (ids: string[]) =>
    instructors.filter((i) => ids.includes(i.id));

  const ServiceCard = ({
    service,
    variant = 'sage',
    isPrivate = false,
  }: {
    service: typeof services[0];
    variant?: 'sage' | 'dance' | 'private';
    isPrivate?: boolean;
  }) => {
    const serviceInstructors = getInstructors(service.instructors);
    const priceColor = '#BFA170';

    return (
      <div
        className="rounded-2xl p-7 hover:shadow-md transition-all duration-200 flex flex-col"
        style={{
          backgroundColor: '#241608',
          border: '1px solid rgba(191,161,112,0.18)',
        }}
      >
        <div className="flex items-start justify-between mb-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: 'rgba(191,161,112,0.12)', color: '#BFA170' }}
          >
            {serviceIcons[service.id] ?? <Sparkles size={22} strokeWidth={1.5} />}
          </div>
          <span
            className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
            style={{ color: '#BFA170', backgroundColor: 'rgba(191,161,112,0.12)' }}
          >
            {isPrivate ? 'Private' : 'Group'}
          </span>
        </div>
        <h3
          className="text-xl mb-3"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
        >
          {service.name}
        </h3>
        <p
          className="text-sm leading-relaxed flex-1 mb-6"
          style={{ color: 'rgba(245,240,232,0.65)' }}
        >
          {service.description}
        </p>
        <div
          className="pt-5 space-y-3"
          style={{ borderTop: '1px solid rgba(191,161,112,0.15)' }}
        >
          <div className="flex justify-between text-sm">
            <span style={{ color: 'rgba(245,240,232,0.65)' }}>Duration</span>
            <span className="font-medium" style={{ color: '#f5f0e8' }}>
              {service.duration} min
            </span>
          </div>
          {service.price > 0 && (
            <div className="flex justify-between text-sm items-baseline">
              <span style={{ color: 'rgba(245,240,232,0.65)' }}>Price</span>
              <span className="text-lg font-bold" style={{ color: priceColor }}>
                ${service.price}
                <span
                  className="text-xs font-normal"
                  style={{ color: 'rgba(245,240,232,0.55)' }}
                >
                  + tax
                </span>
              </span>
            </div>
          )}
          <div>
            <p className="text-xs mb-2" style={{ color: 'rgba(245,240,232,0.55)' }}>
              {isPrivate ? 'Available with' : 'Taught by'}
            </p>
            <div className="flex gap-2 flex-wrap">
              {serviceInstructors.map((ins) => (
                <span
                  key={ins.id}
                  className="text-xs px-2 py-1 rounded-full"
                  style={{
                    backgroundColor: 'rgba(191,161,112,0.1)',
                    color: '#D4BFA0',
                    border: '1px solid rgba(191,161,112,0.2)',
                  }}
                >
                  {ins.name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Link
          href={`/book?service=${service.id}`}
          className="mt-6 w-full inline-flex items-center justify-center py-3 rounded-xl font-medium text-sm transition-colors"
          style={{ backgroundColor: '#BFA170', color: '#0d0804' }}
        >
          {isPrivate ? 'Book This Session' : 'Book This Class'}
        </Link>
      </div>
    );
  };

  const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="mb-10">
      <div className="flex items-center gap-4 mb-3">
        <div className="h-px flex-1" style={{ backgroundColor: 'rgba(191,161,112,0.2)' }} />
        <h2
          className="text-2xl md:text-3xl px-4"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
        >
          {title}
        </h2>
        <div className="h-px flex-1" style={{ backgroundColor: 'rgba(191,161,112,0.2)' }} />
      </div>
      {subtitle && (
        <p className="text-center text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto text-center">
          <p
            className="text-sm font-semibold uppercase tracking-[0.2em] mb-3"
            style={{ color: '#BFA170' }}
          >
            What We Offer
          </p>
          <h1
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Our Services
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(245,240,232,0.7)' }}>
            From personalized kinesiology sessions to group classes and dance programs — find the perfect fit for your wellness journey.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Private Sessions */}
        <div>
          <SectionTitle
            title="Private Sessions"
            subtitle="One-on-one kinesiology services with Diana Cherkashin & Nadia Cherkashin"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {privateSessions.map((service) => (
              <ServiceCard key={service.id} service={service} isPrivate />
            ))}
          </div>
          <div
            className="mt-6 p-4 rounded-xl text-sm text-center"
            style={{
              backgroundColor: 'rgba(191,161,112,0.08)',
              border: '1px solid rgba(191,161,112,0.2)',
              color: '#D4BFA0',
            }}
          >
            💳 Insurance receipts available for naturopathy and massage therapy sessions.
          </div>
        </div>

        {/* Group Classes */}
        <div>
          <SectionTitle
            title="Group Classes"
            subtitle="Led by Diana Cherkashin & Jess Moryoussef"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupClasses.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Dance Academy N */}
        <div>
          <div className="mb-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(191,161,112,0.15)' }} />
              <div className="px-4 text-center">
                <h2
                  className="text-2xl md:text-3xl"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                >
                  Dance Academy N
                </h2>
                <p className="text-sm font-medium mt-1" style={{ color: '#BFA170' }}>
                  Group Classes &amp; Performances
                </p>
              </div>
              <div className="h-px flex-1" style={{ backgroundColor: 'rgba(191,161,112,0.15)' }} />
            </div>
            <p className="text-center text-sm" style={{ color: 'rgba(245,240,232,0.65)' }}>
              Belly dance, children&apos;s dance programs, workshops, and special event performances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {danceClasses.map((service) => (
              <ServiceCard key={service.id} service={service} variant="dance" />
            ))}
            {performances && (
              <div
                className="rounded-2xl p-7 flex flex-col"
                style={{
                  background: 'linear-gradient(135deg, rgba(191,161,112,0.08) 0%, #241608 100%)',
                  border: '1px solid rgba(191,161,112,0.25)',
                }}
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(191,161,112,0.12)', color: '#BFA170' }}
                  >
                    {serviceIcons['performances']}
                  </div>
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{ color: '#BFA170', backgroundColor: 'rgba(191,161,112,0.12)' }}
                  >
                    Event
                  </span>
                </div>
                <h3
                  className="text-xl mb-3"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                >
                  {performances.name}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1 mb-6"
                  style={{ color: 'rgba(245,240,232,0.65)' }}
                >
                  {performances.description}
                </p>
                <Link
                  href="/contact"
                  className="mt-auto w-full inline-flex items-center justify-center py-3 rounded-xl font-medium text-sm transition-colors"
                  style={{ backgroundColor: '#BFA170', color: '#0d0804' }}
                >
                  Contact Us to Book
                </Link>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Pricing / Class Passes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#150e06' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#BFA170' }}>
              Passes &amp; Pricing
            </p>
            <h2
              className="text-3xl md:text-4xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
            >
              Select a Pass
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {classPricing.map((cat) => (
              <div
                key={cat.category}
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(191,161,112,0.18)' }}
              >
                {/* Card header */}
                <div
                  className="px-6 py-5"
                  style={{ backgroundColor: '#241608', borderBottom: '1px solid rgba(191,161,112,0.15)' }}
                >
                  <h3
                    className="text-lg font-semibold"
                    style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
                  >
                    {cat.label}
                  </h3>
                </div>

                {/* Pass rows */}
                <div style={{ backgroundColor: '#1c1008' }}>
                  {cat.passes.map((pass, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-6 py-4"
                      style={{
                        borderBottom: i < cat.passes.length - 1 ? '1px solid rgba(191,161,112,0.1)' : 'none',
                      }}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium" style={{ color: '#f5f0e8' }}>{pass.name}</p>
                          {pass.deal && (
                            <span
                              className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                              style={{ color: '#BFA170', backgroundColor: 'rgba(191,161,112,0.12)' }}
                            >
                              Deal
                            </span>
                          )}
                        </div>
                        <p className="text-xs mt-0.5" style={{ color: 'rgba(245,240,232,0.45)' }}>
                          {pass.classes === 1 ? '1 Class' : `${pass.classes} Classes`}
                        </p>
                      </div>
                      <span className="text-lg font-bold" style={{ color: '#BFA170' }}>
                        ${pass.price}
                      </span>
                    </div>
                  ))}
                </div>


              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: '#241608', borderTop: '1px solid rgba(191,161,112,0.15)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif', color: '#f5f0e8' }}
          >
            Not sure which service is right for you?
          </h2>
          <p className="mb-8" style={{ color: 'rgba(245,240,232,0.65)' }}>
            Our team is happy to guide you to the best starting point based on your goals.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium transition-colors"
            style={{ backgroundColor: '#BFA170', color: '#0d0804' }}
          >
            Get Personalized Advice
          </Link>
        </div>
      </section>
    </div>
  );
}
