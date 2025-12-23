import { motion } from "framer-motion";
import { Check, Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";

const plans = [
  {
    name: "Monthly",
    price: "49",
    period: "/month",
    description: "Perfect for beginners",
    popular: false,
    features: [
      "Access to all equipment",
      "Group classes included",
      "Locker room access",
      "Basic fitness assessment",
      "Mobile app access",
    ],
  },
  {
    name: "Quarterly",
    price: "129",
    period: "/3 months",
    description: "Most popular choice",
    popular: true,
    features: [
      "Everything in Monthly",
      "2 Personal Training sessions",
      "Personalized diet plan",
      "Progress tracking",
      "Priority class booking",
      "Guest passes (2/month)",
    ],
  },
  {
    name: "Yearly",
    price: "449",
    period: "/year",
    description: "Best value - Save 25%",
    popular: false,
    features: [
      "Everything in Quarterly",
      "Unlimited Personal Training",
      "Nutrition consultation",
      "Body composition analysis",
      "Premium app features",
      "Exclusive member events",
      "Freeze membership (30 days)",
    ],
  },
];

export default function Membership() {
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
              Membership Plans
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wider text-foreground mb-6">
              CHOOSE YOUR{" "}
              <span className="gradient-text">PLAN</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Invest in yourself with our flexible membership options. All plans include full gym access and expert support.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative card-glass rounded-2xl p-8 ${
                  plan.popular ? "border-primary ring-2 ring-primary/20" : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="flex items-center gap-1 px-4 py-2 gradient-fire rounded-full text-primary-foreground font-display text-sm tracking-wider">
                      <Star className="h-4 w-4 fill-current" />
                      MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Plan Info */}
                <div className="text-center mb-8 pt-4">
                  <h3 className="font-display text-2xl tracking-wider text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-2xl text-muted-foreground">$</span>
                    <span className="font-display text-6xl tracking-wider gradient-text">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground ml-2">{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="p-1 bg-primary/20 rounded-full mt-0.5">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.popular ? "hero" : "outline"}
                  size="lg"
                  className="w-full"
                  asChild
                >
                  <Link to="/contact">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground">
              FREQUENTLY ASKED{" "}
              <span className="gradient-text">QUESTIONS</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto grid gap-4">
            {[
              {
                q: "Can I freeze my membership?",
                a: "Yes! Yearly members can freeze for up to 30 days. Monthly and quarterly plans can freeze for 7 days.",
              },
              {
                q: "Is there a signup fee?",
                a: "No signup fees! The price you see is what you pay. Start your fitness journey without hidden costs.",
              },
              {
                q: "Can I bring a friend?",
                a: "Quarterly and yearly members get complimentary guest passes. Monthly members can purchase day passes.",
              },
              {
                q: "What's included in Personal Training?",
                a: "Personal training includes one-on-one sessions with certified trainers, customized workout plans, and progress tracking.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-glass p-6 rounded-xl"
              >
                <h3 className="font-display text-lg tracking-wider text-foreground mb-2">
                  {item.q}
                </h3>
                <p className="text-muted-foreground text-sm">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
