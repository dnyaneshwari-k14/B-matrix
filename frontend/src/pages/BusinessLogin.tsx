import Navbar from "@/components/Navbar";
import BusinessLoginForm from "@/components/BusinessLoginForm";
import Footer from "@/components/Footer";

const BusinessLogin = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="container py-16">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">Business Login</h1>
          <p className="text-lg text-muted-foreground">
            Access your BusinessMatrix account to manage leads and grow your business
          </p>
        </div>
        
        <div className="flex items-center justify-center py-8">
          <BusinessLoginForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessLogin;
