import Navbar from "@/components/Navbar";
import UserLoginForm from "@/components/UserLoginForm";
import Footer from "@/components/Footer";

const UserLogin = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="container py-8">
        <div className="mb-4 text-center">
          <h1 className="text-3xl font-bold mb-2">User Login</h1>
          <p className="text-base text-muted-foreground text-gray-500">
            Sign in to explore businesses and services
          </p>
        </div>
        
        <div className="flex items-center justify-center py-4">
          <UserLoginForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UserLogin;
