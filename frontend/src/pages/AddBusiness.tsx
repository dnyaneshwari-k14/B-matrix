import Footer from "@/components/Footer";
import AddBusinessForm from "@/components/AddBusinessForm";

const AddBusiness = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="container py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Add a Business</h1>
          <p className="text-lg text-muted-foreground">
            Submit a new business listing for approval. Admin will review and publish it for users.
          </p>
        </div>

        <AddBusinessForm />
      </section>
      <Footer />
    </div>
  );
};

export default AddBusiness;
