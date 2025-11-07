import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitContact } from "@/lib/contact";

const Contact = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const result = await submitContact(formData);
      if (!result.ok && "error" in result) {
        toast({ title: "Failed to send", description: result.error, variant: "destructive" });
      } else if (result.method === "webhook") {
        toast({ title: "Message Sent! ✨", description: "Thanks! I'll get back to you soon." });
        setFormData({ name: "", email: "", message: "" });
      } else if (result.method === "mailto") {
        // Navigate to the mailto link to open user's email client
        window.location.href = result.mailtoUrl;
      }
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "praveenguna2005@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 96774 55852" },
    { icon: MapPin, label: "Location", value: "Kumbakonam" }
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-center mb-8 gradient-text">
            Let's Create Together
          </h2>
          <p className="text-center text-muted-foreground text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-2">
            Have a project in mind? Let's discuss how we can bring your vision to life.
          </p>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-12 items-start">
            {/* Contact Info */}
            <div className="space-y-8">
              {contactInfo.map((info, idx) => (
                <div
                  key={info.label}
                  className={`flex items-start gap-4 p-6 bg-card/30 backdrop-blur rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover-scale w-full ${idx % 2 === 0 ? "aos-item-left" : "aos-item-right"}`}
                  style={{
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore custom CSS var
                    "--aos-item-delay": `${idx * 120}ms`,
                  } as React.CSSProperties}
                >
                  <div className="w-12 h-12 bg-gradient-button rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-background" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-muted-foreground mb-1">{info.label}</div>
                    <div className="text-lg font-semibold break-words">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 max-w-md md:max-w-none w-full mx-auto">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-card/50 backdrop-blur border-primary/20 focus:border-primary rounded-xl h-11 sm:h-12 text-sm sm:text-base aos-item-left"
                  style={{
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore custom CSS var
                    "--aos-item-delay": `0ms`,
                  } as React.CSSProperties}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-card/50 backdrop-blur border-primary/20 focus:border-primary rounded-xl h-11 sm:h-12 text-sm sm:text-base aos-item-right"
                  style={{
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore custom CSS var
                    "--aos-item-delay": `120ms`,
                  } as React.CSSProperties}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-card/50 backdrop-blur border-primary/20 focus:border-primary rounded-xl min-h-[120px] sm:min-h-[150px] resize-none text-sm sm:text-base aos-item-left"
                  style={{
                    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                    // @ts-ignore custom CSS var
                    "--aos-item-delay": `240ms`,
                  } as React.CSSProperties}
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-button hover:opacity-90 text-foreground py-4 sm:py-6 text-base sm:text-lg font-semibold rounded-xl animate-glow shadow-glow-pink disabled:opacity-60"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send Message ✨"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
