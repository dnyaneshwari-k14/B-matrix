import Navbar from "@/components/Navbar";
import UserRegistrationForm from "@/components/UserRegistrationForm";
import Footer from "@/components/Footer";

const UserRegistration = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="container py-16">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">Create User Account</h1>
          <p className="text-lg text-muted-foreground">
            Join our community to discover and connect with amazing local businesses
          </p>
        </div>
        
        <div className="flex items-center justify-center py-8">
          <UserRegistrationForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UserRegistration;
