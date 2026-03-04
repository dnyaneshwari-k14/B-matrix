import { motion } from "framer-motion";
import {
  Utensils, Wrench, Briefcase, Heart, GraduationCap, Home,
  Car, ShoppingBag, Laptop, Palette, Scale, Plane
} from "lucide-react";

const categories = [
  { name: "Restaurants", icon: Utensils, count: "8,500+", color: "bg-accent/10 text-accent" },
  { name: "Home Services", icon: Wrench, count: "5,200+", color: "bg-primary/10 text-primary" },
  { name: "Business Services", icon: Briefcase, count: "4,800+", color: "bg-success/10 text-success" },
  { name: "Healthcare", icon: Heart, count: "3,900+", color: "bg-destructive/10 text-destructive" },
  { name: "Education", icon: GraduationCap, count: "3,100+", color: "bg-primary/10 text-primary" },
  { name: "Real Estate", icon: Home, count: "6,700+", color: "bg-accent/10 text-accent" },
  { name: "Automotive", icon: Car, count: "2,400+", color: "bg-success/10 text-success" },
  { name: "Shopping", icon: ShoppingBag, count: "7,300+", color: "bg-destructive/10 text-destructive" },
  { name: "IT & Software", icon: Laptop, count: "4,100+", color: "bg-primary/10 text-primary" },
  { name: "Creative Arts", icon: Palette, count: "1,800+", color: "bg-accent/10 text-accent" },
  { name: "Legal", icon: Scale, count: "2,600+", color: "bg-success/10 text-success" },
  { name: "Travel", icon: Plane, count: "3,500+", color: "bg-primary/10 text-primary" },
];

const CategoriesSection = () => {
  return (
    <section id="categories" className="py-20 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-xs font-semibold tracking-widest text-accent uppercase">Browse Categories</span>
          <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
            Explore Business Categories
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            Find the right business across dozens of industries and services
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border/50 bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${cat.color} transition-transform duration-300 group-hover:scale-110`}>
                <cat.icon className="h-6 w-6" />
              </div>
              <div className="text-center">
                <div className="text-sm font-semibold text-foreground">{cat.name}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{cat.count}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
