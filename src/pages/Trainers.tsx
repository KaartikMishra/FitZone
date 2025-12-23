import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import trainer1 from "@/assets/trainer-1.jpg";
import trainer2 from "@/assets/trainer-2.jpg";
import trainer3 from "@/assets/trainer-3.jpg";
import { Instagram, Twitter } from "lucide-react";

const trainers = [
  {
    name: "FitZone Expert",
    role: "Head Coach",
    experience: "12 Years",
    specialization: "Body Transformation",
    image: trainer1,
    bio: "Certified fitness expert specializing in physique development and muscle building at FitZone Kanpur.",
  },
  {
    name: "Sarah Williams",
    role: "Fitness Coach",
    experience: "8 Years",
    specialization: "HIIT & CrossFit",
    image: trainer2,
    bio: "Certified CrossFit Level 3 trainer passionate about functional fitness.",
  },
  {
    name: "David Chen",
    role: "Personal Trainer",
    experience: "10 Years",
    specialization: "Body Transformation",
    image: trainer3,
    bio: "Nutrition specialist and transformation expert helping clients achieve their dream physique.",
  },
];

export default function Trainers() {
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
              Our Team
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wider text-foreground mb-6">
              MEET OUR{" "}
              <span className="gradient-text">EXPERT TRAINERS</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our certified professionals are dedicated to helping you achieve your fitness goals with personalized guidance and proven methods.
            </p>
          </motion.div>

          {/* Trainers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group card-glass rounded-2xl overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                  {/* Social Links */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href="#"
                      className="p-2 bg-background/80 backdrop-blur-sm rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href="#"
                      className="p-2 bg-background/80 backdrop-blur-sm rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full">
                      {trainer.experience}
                    </span>
                    <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full">
                      {trainer.role}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl tracking-wider text-foreground mb-1">
                    {trainer.name}
                  </h3>
                  <p className="text-primary font-medium text-sm mb-3">
                    {trainer.specialization}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {trainer.bio}
                  </p>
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
              { value: "15+", label: "Expert Trainers" },
              { value: "500+", label: "Happy Members" },
              { value: "50+", label: "Years Combined Experience" },
              { value: "10K+", label: "Training Sessions" },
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
