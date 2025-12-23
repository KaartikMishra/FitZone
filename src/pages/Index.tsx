import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Dumbbell, Users, Heart, MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import { BMICalculator } from "@/components/BMICalculator";
import heroImage from "@/assets/hero-gym.jpg";

const highlights = [
  {
    icon: Award,
    title: "Certified Trainers",
    description: "Expert coaches with years of experience to guide your journey",
  },
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    description: "State-of-the-art machines and free weights for optimal training",
  },
  {
    icon: Heart,
    title: "Affordable Plans",
    description: "Flexible membership options that fit every budget",
  },
  {
    icon: Users,
    title: "Personal Training",
    description: "One-on-one sessions tailored to your specific goals",
  },
];

const quickInfo = [
  { icon: Clock, label: "Open Hours", value: "5AM - 11PM" },
  { icon: MapPin, label: "Location", value: "Kanpur" },
  { icon: Phone, label: "Contact", value: "7985508783" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="FitZone gym floor with weights and fitness equipment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-primary font-medium text-sm mb-6">
                #1 FITNESS CENTER IN THE CITY
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wider text-foreground leading-none mb-6 text-shadow-hero"
            >
              TRANSFORM YOUR{" "}
              <span className="gradient-text">BODY</span>
              <br />
              TRANSFORM YOUR{" "}
              <span className="text-accent">LIFE</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl"
            >
              Join FitZone and unlock your true potential. Expert trainers, world-class equipment, and a community that pushes you to be your best.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button variant="hero" size="xl" asChild>
                <Link to="/membership">
                  Join Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/contact">Start Free Trial</Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Quick Info Strip */}
      <section className="bg-primary py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {quickInfo.map((info, index) => (
              <div key={index} className="flex items-center gap-3 text-primary-foreground">
                <info.icon className="h-5 w-5" />
                <div>
                  <p className="text-xs opacity-80">{info.label}</p>
                  <p className="font-display text-lg tracking-wider">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              Why Choose Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wider text-foreground">
              WHAT MAKES US{" "}
              <span className="gradient-text">DIFFERENT</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group card-glass p-8 rounded-2xl hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                  <item.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-display text-2xl tracking-wider text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-fire opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wider text-foreground mb-6">
              READY TO START YOUR{" "}
              <span className="gradient-text">TRANSFORMATION?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Take the first step towards a healthier, stronger you. Join FitZone today and get access to world-class facilities, expert trainers, and a supportive community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" asChild>
                <Link to="/membership">
                  View Membership Plans <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <Link to="/programs">Explore Programs</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <BMICalculator />
    </Layout>
  );
}
