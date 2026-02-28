import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, CheckCircle2 } from "lucide-react";
import { z } from "zod";

const formSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  email: z.string().trim().email("Enter a valid email address").max(255),
  dob: z.string().min(1, "Date of birth is required"),
  language: z.string().min(1, "Please select a language"),
  reason: z.string().trim().min(10, "Please tell us a bit more (at least 10 characters)").max(1000),
});

type FormData = z.infer<typeof formSchema>;

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

const ReportFormModal = ({ open, onClose }: ModalProps) => {
  const [form, setForm] = useState<FormData>({ fullName: "", phone: "", email: "", dob: "", language: "", reason: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = formSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof FormData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 2000));
    setSubmitting(false);
    setSuccess(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setForm({ fullName: "", phone: "", email: "", dob: "", language: "", reason: "" });
      setErrors({});
      setSuccess(false);
    }, 300);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-lg border text-foreground bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-colors ${
      errors[field] ? "border-destructive" : "border-border"
    }`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-card w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  {success ? "Report Requested!" : "Get Your Free Numerology Report"}
                </h2>
                <button onClick={handleClose} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Close modal">
                  <X size={22} />
                </button>
              </div>

              {success ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle2 className="mx-auto text-accent mb-4" size={56} />
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">Thank You!</h3>
                  <p className="text-muted-foreground">Your personalized numerology report will be sent to your email within 24–48 hours.</p>
                  <button onClick={handleClose} className="mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                    <input id="fullName" type="text" value={form.fullName} onChange={(e) => handleChange("fullName", e.target.value)} className={inputClass("fullName")} placeholder="Your full name" />
                    {errors.fullName && <p className="text-destructive text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number</label>
                    <input id="phone" type="tel" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className={inputClass("phone")} placeholder="+91 98765 43210" />
                    {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email Address</label>
                    <input id="email" type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass("email")} placeholder="you@example.com" />
                    {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="dob" className="block text-sm font-medium text-foreground mb-1.5">Date of Birth</label>
                    <input id="dob" type="date" value={form.dob} onChange={(e) => handleChange("dob", e.target.value)} className={inputClass("dob")} />
                    {errors.dob && <p className="text-destructive text-xs mt-1">{errors.dob}</p>}
                  </div>

                  <div>
                    <label htmlFor="language" className="block text-sm font-medium text-foreground mb-1.5">Preferred Language</label>
                    <select id="language" value={form.language} onChange={(e) => handleChange("language", e.target.value)} className={inputClass("language")}>
                      <option value="">Select language</option>
                      <option value="Sindhi">Sindhi</option>
                      <option value="Hindi">Hindi</option>
                      <option value="English">English</option>
                    </select>
                    {errors.language && <p className="text-destructive text-xs mt-1">{errors.language}</p>}
                  </div>

                  <div>
                    <label htmlFor="reason" className="block text-sm font-medium text-foreground mb-1.5">Why Do You Want This Report?</label>
                    <p className="text-muted-foreground text-xs mb-2">
                      Tell us what guidance you are seeking so we can personalize your numerology report for you (career clarity, relationships, business decisions, personal growth, or any specific concern).
                    </p>
                    <textarea id="reason" rows={3} value={form.reason} onChange={(e) => handleChange("reason", e.target.value)} className={inputClass("reason")} placeholder="Share your thoughts..." />
                    {errors.reason && <p className="text-destructive text-xs mt-1">{errors.reason}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-accent text-accent-foreground py-3.5 rounded-xl font-bold text-base hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Generating...
                      </>
                    ) : (
                      "Generate My Free Report"
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReportFormModal;
