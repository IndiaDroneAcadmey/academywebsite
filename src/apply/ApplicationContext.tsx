import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export interface ApplicationData {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  location: string;
  batchDate: string;
  message: string;
  Class: string;
  preferredCourses: string[];
  city: string;
  state: string;
  pinCode: string;
  isEmployed: string;
  careerPurpose: string;
  heardFrom: string;
  groupDetails: string;
  discountCode: string;
}

const empty: ApplicationData = {
  fullName: '', phone: '', email: '', course: '', location: '', batchDate: '', message: '',
  Class: '', preferredCourses: [], city: '', state: '', pinCode: '',
  isEmployed: '', careerPurpose: '', heardFrom: '', groupDetails: '', discountCode: ''
};

/**
 * The application form's state, validation and submit. Both themes use it, and it sits above
 * the theme switch, so typed values survive switching.
 */
const useApplicationState = () => {
  const [formData, setFormData] = useState<ApplicationData>(empty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // As before, leaving the application page clears the form.
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === '/apply') return;
    setFormData(empty);
    setErrors({});
    setIsSubmitted(false);
  }, [pathname]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  const handleCheckboxChange = (courseLabel: string) => {
    setFormData(prev => {
      const isChecked = prev.preferredCourses.includes(courseLabel);
      const updatedCourses = isChecked
        ? prev.preferredCourses.filter(c => c !== courseLabel)
        : [...prev.preferredCourses, courseLabel];
      return { ...prev, preferredCourses: updatedCourses };
    });
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};


    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.email.trim()) newErrors.email = "Email address is required.";

    if (!formData.location.trim()) newErrors.location = "Location is required.";

    if (!formData.city.trim()) newErrors.city = "City is required.";
    if (!formData.state.trim()) newErrors.state = "State is required.";
    if (!formData.pinCode.trim()) newErrors.pinCode = "PIN Code is required.";
    if (!formData.isEmployed.trim()) newErrors.isEmployed = "Please select employment status.";
    if (!formData.careerPurpose.trim()) newErrors.careerPurpose = "Please select a career purpose.";
    if (!formData.heardFrom.trim()) newErrors.heardFrom = "Please tell us how you heard about us.";

    console.log("🛑 Validation Errors:", newErrors);

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default page reload

    console.log("✅ Apply Now clicked");

    const isValid = validateForm(); // Optional: if you have validation
    if (!isValid) {
      console.log("❌ Validation failed");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://ipivcp0xd5.execute-api.ap-south-1.amazonaws.com/PostApplyform", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      console.log("📡 Status Code:", response.status);

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`❌ API Error: ${text}`);
      }

      const result = await response.json();
      console.log("✅ Success:", result);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("❌ Submission error:", error);
      alert("Something went wrong! Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { formData, errors, isSubmitting, isSubmitted, handleInputChange, handleCheckboxChange, handleSubmit };
};

const ApplicationContext = createContext<ReturnType<typeof useApplicationState> | null>(null);

export const ApplicationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ApplicationContext.Provider value={useApplicationState()}>{children}</ApplicationContext.Provider>
);

// eslint-disable-next-line react-refresh/only-export-components
export const useApplication = () => {
  const value = useContext(ApplicationContext);
  if (!value) throw new Error('useApplication needs ApplicationProvider');
  return value;
};
