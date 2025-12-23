import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Dumbbell, Flame, Zap, Heart, Users, Target } from "lucide-react";

const programs = [
  {
    title: "Weight Training",
    description: "Build muscle, increase strength, and sculpt your ideal physique with our comprehensive weight training program.",
    icon: Dumbbell,
    features: ["Personalized routines", "Progressive overload", "Expert spotting"],
    color: "from-primary to-fire",
  },
  {
    title: "Cardio Training",
    description: "Boost your endurance and burn calories with our high-energy cardio sessions and state-of-the-art equipment.",
    icon: Heart,
    features: ["Treadmill & elliptical", "Stair climbers", "Rowing machines"],
    color: "from-fire to-accent",
  },
  {
    title: "CrossFit",
    description: "Challenge yourself with constantly varied functional movements performed at high intensity.",
    icon: Zap,
    features: ["WOD sessions", "Olympic lifting", "Metabolic conditioning"],
    color: "from-accent to-energy",
  },
  {
    title: "Personal Training",
    description: "Get one-on-one attention from our certified trainers for faster, more personalized results.",
    icon: Target,
    features: ["Custom workout plans", "Nutrition guidance", "Progress tracking"],
    color: "from-primary to-accent",
  },
  {
    title: "Zumba & Yoga",
    description: "Find your balance with our mind-body classes that combine fitness with relaxation.",
    icon: Users,
    features: ["Group sessions", "Flexibility training", "Stress relief"],
    color: "from-fire to-primary",
  },
  {
    title: "Fat Loss Program",
    description: "Scientifically designed program combining cardio, strength, and nutrition for maximum fat burn.",
    icon: Flame,
    features: ["HIIT workouts", "Diet planning", "Body composition tracking"],
    color: "from-primary to-fire",
  },
];

export default function Programs() {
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
              Our Programs
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wider text-foreground mb-6">
              TRAINING{" "}
              <span className="gradient-text">PROGRAMS</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Whether you're looking to build muscle, lose fat, or improve overall fitness, we have a program designed for you.
            </p>
          </motion.div>

          {/* Programs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group card-glass rounded-2xl p-8 hover:border-primary/50 transition-all duration-300"
              >
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon className="h-8 w-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl tracking-wider text-foreground mb-3">
                  {program.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {program.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {program.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
