import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Layout } from "@/components/Layout";

const testimonials = [
  {
    name: "Michael Torres",
    role: "Lost 45 lbs",
    rating: 5,
    text: "FitZone completely changed my life. The trainers are incredibly supportive, and the community keeps me motivated every single day.",
    avatar: "MT",
  },
  {
    name: "Emma Richardson",
    role: "CrossFit Enthusiast",
    rating: 5,
    text: "Best CrossFit program in the city! The coaches know exactly how to push you to your limits while keeping it safe and fun.",
    avatar: "ER",
  },
  {
    name: "James Wilson",
    role: "Muscle Gain",
    rating: 5,
    text: "Gained 20 lbs of muscle in 8 months. The personal training sessions and nutrition guidance were game-changers for me.",
    avatar: "JW",
  },
  {
    name: "Sophie Martinez",
    role: "Yoga Member",
    rating: 5,
    text: "The yoga classes are incredibly peaceful yet challenging. It's the perfect balance of strength and mindfulness.",
    avatar: "SM",
  },
  {
    name: "David Kim",
    role: "Marathon Runner",
    rating: 5,
    text: "The cardio facilities are top-notch. Trained here for my first marathon and finished with a personal best time!",
    avatar: "DK",
  },
  {
    name: "Lisa Chen",
    role: "Fitness Beginner",
    rating: 5,
    text: "As someone new to fitness, I was nervous. The staff made me feel welcome from day one. Best decision I ever made!",
    avatar: "LC",
  },
];

export default function Testimonials() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-fire opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              Success Stories
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wider text-foreground mb-6">
              WHAT OUR{" "}
              <span className="gradient-text">MEMBERS SAY</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real stories from real members who transformed their lives at FitZone.
            </p>
          </motion.div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-glass rounded-2xl p-8 relative"
              >
                {/* Quote Icon */}
                <div className="absolute -top-4 -right-4 w-12 h-12 gradient-fire rounded-full flex items-center justify-center">
                  <Quote className="h-5 w-5 text-primary-foreground" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 gradient-fire rounded-full flex items-center justify-center font-display text-primary-foreground tracking-wider">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-display text-lg tracking-wider text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-primary text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "98%", label: "Member Satisfaction" },
              { value: "500+", label: "Active Members" },
              { value: "4.9", label: "Average Rating" },
              { value: "1000+", label: "Transformations" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="font-display text-4xl md:text-5xl tracking-wider gradient-text mb-2">
                  {stat.value}
                </p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
