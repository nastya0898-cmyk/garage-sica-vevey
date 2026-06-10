import { testimonials } from "@/data/testimonials"
import ScrollReveal from "@/components/animations/ScrollReveal"
import {
  CardTransformed,
  CardsContainer,
  ContainerScroll,
  ReviewStars,
} from "@/components/ui/animated-cards-stack"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function TestimonialsSection() {
  return (
    <section className="bg-black">
      {/* Header — вне зоны скролла, сразу видно */}
      <div className="container-custom text-center pt-24 pb-16">
        <ScrollReveal variant="slide-up">
          <span className="eyebrow">Ce qu'ils disent</span>
        </ScrollReveal>
        <ScrollReveal variant="slide-up" delay={0.1}>
          <h2 className="section-title mt-4">
            Témoignages <span className="text-accent">Clients</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal variant="slide-up" delay={0.2}>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            La satisfaction de nos clients est notre plus grande récompense.
          </p>
        </ScrollReveal>
      </div>

      {/* Animated card stack — высота = кол-во карточек × 90vh */}
      <ContainerScroll style={{ height: `${testimonials.length * 90}vh` }}>
        <div
          className="sticky top-0 flex items-center justify-center"
          style={{ height: "100vh" }}
        >
          <CardsContainer
            style={{ position: "relative", width: 380, height: 440 }}
          >
            {testimonials.map((testimonial, index) => (
              <CardTransformed
                key={testimonial.id}
                arrayLength={testimonials.length}
                index={index}
                variant="dark"
                role="article"
              >
                {/* Stars + Quote */}
                <div className="flex flex-col items-center gap-4 text-center w-full">
                  <ReviewStars
                    rating={testimonial.rating}
                    className="text-accent justify-center"
                  />
                  <blockquote className="text-gray-300 text-sm md:text-base leading-relaxed italic px-2">
                    "{testimonial.content}"
                  </blockquote>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 w-full border-t border-orange/20 pt-4">
                  <Avatar className="border-2 border-orange/40 shrink-0" style={{ width: 48, height: 48 }}>
                    <AvatarFallback className="text-sm font-bold">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <span className="block text-white font-display font-bold text-base tracking-tight">
                      {testimonial.name}
                    </span>
                    <span className="block text-gray-500 text-xs font-body">
                      {testimonial.role}
                    </span>
                    {testimonial.vehicule && (
                      <span className="block text-accent text-xs font-body font-semibold uppercase tracking-wider mt-0.5">
                        {testimonial.vehicule}
                      </span>
                    )}
                  </div>
                </div>
              </CardTransformed>
            ))}
          </CardsContainer>
        </div>
      </ContainerScroll>
    </section>
  )
}
