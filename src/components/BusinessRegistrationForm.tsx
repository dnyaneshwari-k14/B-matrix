import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, ArrowRight, ArrowLeft } from "lucide-react";

interface Package {
  _id: string;
  name: string;
  price: string;
  features: string[];
}

interface FormData {
  // Step 1: Business Info
  businessName: string;
  businessEmail: string;
  industry: string;
  businessType: string;

  // Step 2: Contact Details
  ownerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;

  // Step 3: Package Selection
  selectedPackage: string;
  website: string;
  description: string;

  // Step 4: Confirmation
  agreeTerms: boolean;
}

const BusinessRegistrationForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [packages, setPackages] = useState<Package[]>([]);
  const [formData, setFormData] = useState<FormData>({
    businessName: "",
    businessEmail: "",
    industry: "",
    businessType: "",
    ownerName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    selectedPackage: "",
    website: "",
    description: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const industries = [
    "Technology",
    "Healthcare",
    "Retail",
    "Finance",
    "Real Estate",
    "Manufacturing",
    "Education",
    "Hospitality",
    "Professional Services",
    "Other",
  ];

  const businessTypes = [
    "Sole Proprietorship",
    "Partnership",
    "LLC",
    "Corporation",
    "Non-Profit",
  ];

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch('http://localhost:5555/api/packages');
        const data = await response.json();
        // Map API response to expected format
        const mappedPackages = data.map((pkg: any) => ({
          _id: pkg._id,
          name: pkg.name,
          price: pkg.price,
          features: pkg.features,
        }));
        setPackages(mappedPackages);
      } catch (error) {
        console.error('Error fetching packages:', error);
        // Fallback to static data
        setPackages([
          {
            _id: "starter",
            name: "Starter",
            price: "Free",
            features: ["Basic business listing", "Up to 5 photos", "10 leads/month"],
          },
          {
            _id: "professional",
            name: "Professional",
            price: "₹1,500",
            features: ["Featured listing", "Unlimited photos & videos", "100 leads/month"],
          },
          {
            _id: "enterprise",
            name: "Enterprise",
            price: "₹12,000",
            features: ["Premium listing", "Unlimited everything", "Unlimited leads"],
          },
        ]);
      }
    };

    fetchPackages();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof FormData
  ) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const handleSelectChange = (value: string, field: keyof FormData) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.businessName.trim()) newErrors.businessName = "Business name is required";
      if (!formData.businessEmail.trim()) newErrors.businessEmail = "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail))
        newErrors.businessEmail = "Invalid email format";
      if (!formData.industry) newErrors.industry = "Industry is required";
      if (!formData.businessType) newErrors.businessType = "Business type is required";
    } else if (step === 2) {
      if (!formData.ownerName.trim()) newErrors.ownerName = "Owner name is required";
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
      if (!/^[0-9\-+()\s]+$/.test(formData.phone))
        newErrors.phone = "Invalid phone format";
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.state.trim()) newErrors.state = "State is required";
      if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";
    } else if (step === 3) {
      if (!formData.selectedPackage) newErrors.selectedPackage = "Please select a package";
      if (!formData.description.trim()) newErrors.description = "Business description is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (validateStep(currentStep)) {
      try {
        // For step 4 confirmation, submit the entire form
        if (currentStep === 4) {
            const response = await fetch('http://localhost:5555/api/businesses/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              businessName: formData.businessName,
              email: formData.businessEmail,
              password: formData.businessEmail.split('@')[0] + '123', // Generate a simple password - should be improved
              phone: formData.phone,
              category: formData.industry,
              contactPerson: formData.ownerName,
              address: {
                street: formData.address,
                city: formData.city,
                state: formData.state,
                zipCode: formData.zipCode,
              },
              website: formData.website,
              description: formData.description,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            alert(data.message || 'Registration failed. Please try again.');
            return;
          }

          // Store token in localStorage
          localStorage.setItem('businessToken', data.token);
          localStorage.setItem('businessId', data.business.id);
          localStorage.setItem('businessName', data.business.businessName);

          alert("Registration completed successfully!");
          // Redirect to login page
          navigate("/business-login");
        }
      } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed. Please check your connection and try again.');
      }
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex flex-col items-center flex-1">
              <div
                className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold mb-2 ${
                  step < currentStep
                    ? "bg-green-500 text-white"
                    : step === currentStep
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {step < currentStep ? <CheckCircle size={20} /> : step}
              </div>
              <span className="text-xs text-center text-muted-foreground">
                {step === 1 && "Business Info"}
                {step === 2 && "Contact Details"}
                {step === 3 && "Select Package"}
                {step === 4 && "Confirm"}
              </span>
            </div>
          ))}
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {currentStep === 1 && "Business Information"}
            {currentStep === 2 && "Contact Details"}
            {currentStep === 3 && "Select Your Package"}
            {currentStep === 4 && "Confirm Your Registration"}
          </CardTitle>
          <CardDescription>
            {currentStep === 1 && "Tell us about your business"}
            {currentStep === 2 && "How can we reach you?"}
            {currentStep === 3 && "Choose the best plan for your needs"}
            {currentStep === 4 && "Review and complete your registration"}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {/* Step 1: Business Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="businessName">Business Name*</Label>
                <Input
                  id="businessName"
                  placeholder="Enter your business name"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange(e, "businessName")}
                  className={errors.businessName ? "border-red-500" : ""}
                />
                {errors.businessName && (
                  <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>
                )}
              </div>

              <div>
                <Label htmlFor="businessEmail">Business Email*</Label>
                <Input
                  id="businessEmail"
                  type="email"
                  placeholder="business@example.com"
                  value={formData.businessEmail}
                  onChange={(e) => handleInputChange(e, "businessEmail")}
                  className={errors.businessEmail ? "border-red-500" : ""}
                />
                {errors.businessEmail && (
                  <p className="text-red-500 text-sm mt-1">{errors.businessEmail}</p>
                )}
              </div>

              <div>
                <Label htmlFor="industry">Industry*</Label>
                <Select value={formData.industry} onValueChange={(value) => handleSelectChange(value, "industry")}>
                  <SelectTrigger className={errors.industry ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((ind) => (
                      <SelectItem key={ind} value={ind}>
                        {ind}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.industry && (
                  <p className="text-red-500 text-sm mt-1">{errors.industry}</p>
                )}
              </div>

              <div>
                <Label htmlFor="businessType">Business Type*</Label>
                <Select
                  value={formData.businessType}
                  onValueChange={(value) => handleSelectChange(value, "businessType")}
                >
                  <SelectTrigger className={errors.businessType ? "border-red-500" : ""}>
                    <SelectValue placeholder="Select business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.businessType && (
                  <p className="text-red-500 text-sm mt-1">{errors.businessType}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Contact Details */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="ownerName">Owner/Manager Name*</Label>
                <Input
                  id="ownerName"
                  placeholder="Full name"
                  value={formData.ownerName}
                  onChange={(e) => handleInputChange(e, "ownerName")}
                  className={errors.ownerName ? "border-red-500" : ""}
                />
                {errors.ownerName && (
                  <p className="text-red-500 text-sm mt-1">{errors.ownerName}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone">Phone Number*</Label>
                <Input
                  id="phone"
                  placeholder="(123) 456-7890"
                  value={formData.phone}
                  onChange={(e) => handleInputChange(e, "phone")}
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <div>
                <Label htmlFor="address">Street Address*</Label>
                <Input
                  id="address"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={(e) => handleInputChange(e, "address")}
                  className={errors.address ? "border-red-500" : ""}
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City*</Label>
                  <Input
                    id="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => handleInputChange(e, "city")}
                    className={errors.city ? "border-red-500" : ""}
                  />
                  {errors.city && (
                    <p className="text-red-500 text-sm mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="state">State*</Label>
                  <Input
                    id="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={(e) => handleInputChange(e, "state")}
                    className={errors.state ? "border-red-500" : ""}
                  />
                  {errors.state && (
                    <p className="text-red-500 text-sm mt-1">{errors.state}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="zipCode">ZIP Code*</Label>
                <Input
                  id="zipCode"
                  placeholder="12345"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange(e, "zipCode")}
                  className={errors.zipCode ? "border-red-500" : ""}
                />
                {errors.zipCode && (
                  <p className="text-red-500 text-sm mt-1">{errors.zipCode}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Package Selection */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="website">Website (Optional)</Label>
                <Input
                  id="website"
                  placeholder="https://yourwebsite.com"
                  value={formData.website}
                  onChange={(e) => handleInputChange(e, "website")}
                />
              </div>

              <div>
                <Label htmlFor="description">Business Description*</Label>
                <Textarea
                  id="description"
                  placeholder="Tell us about your business and what services you offer"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange(e, "description")}
                  className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && (
                  <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                )}
              </div>

              <div className="mt-6">
                <Label className="text-base font-semibold mb-4 block">Select Your Package*</Label>
                <div className="space-y-3">
                  {packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        formData.selectedPackage === pkg.id
                          ? "border-primary bg-primary/5"
                          : "border-muted hover:border-primary/50"
                      }`}
                      onClick={() => handleSelectChange(pkg.id, "selectedPackage")}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`h-5 w-5 rounded-full border-2 mt-1 ${
                            formData.selectedPackage === pkg.id
                              ? "border-primary bg-primary"
                              : "border-muted"
                          }`}
                        ></div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{pkg.name}</h3>
                          <p className="text-sm text-primary font-semibold mt-1">{pkg.price}</p>
                          <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                            {pkg.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <span className="text-primary">•</span> {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {errors.selectedPackage && (
                  <p className="text-red-500 text-sm mt-2">{errors.selectedPackage}</p>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Please review your information below. Click Submit to complete your registration.
                </AlertDescription>
              </Alert>

              <div className="bg-muted p-4 rounded-lg space-y-3 max-h-96 overflow-y-auto">
                <div>
                  <p className="text-sm text-muted-foreground">Business Name</p>
                  <p className="font-semibold">{formData.businessName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Business Email</p>
                  <p className="font-semibold">{formData.businessEmail}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Industry</p>
                  <p className="font-semibold">{formData.industry}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Business Type</p>
                  <p className="font-semibold">{formData.businessType}</p>
                </div>
                <hr className="my-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Owner/Manager Name</p>
                  <p className="font-semibold">{formData.ownerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-semibold">{formData.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-semibold">
                    {formData.address}, {formData.city}, {formData.state} {formData.zipCode}
                  </p>
                </div>
                <hr className="my-2" />
                <div>
                  <p className="text-sm text-muted-foreground">Selected Package</p>
                  <p className="font-semibold">
                    {packages.find((p) => p.id === formData.selectedPackage)?.name}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Business Description</p>
                  <p className="font-semibold">{formData.description}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={(e) =>
                    setFormData({ ...formData, agreeTerms: e.target.checked })
                  }
                  className="mt-1"
                />
                <label htmlFor="agreeTerms" className="text-sm cursor-pointer">
                  I agree to the Terms of Service and Privacy Policy
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-3 mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft size={16} /> Back
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                className="flex items-center gap-2"
              >
                Next <ArrowRight size={16} />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!formData.agreeTerms}
                className="flex items-center gap-2"
              >
                <CheckCircle size={16} /> Submit
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BusinessRegistrationForm;
