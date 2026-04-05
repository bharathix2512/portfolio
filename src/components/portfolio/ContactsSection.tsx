import { Github, Mail, Phone, MapPin, Send, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import emailjs from "@emailjs/browser";

// Initialize EmailJS - Replace with your Service ID
emailjs.init("ByRcscY3DJXQ9gwzW");

const contactLinks = [
  { icon: Mail, label: "bharathiff12345@gmail.com", href: "mailto:bharathiff12345@gmail.com" },
  { icon: Phone, label: "+91 7338969239", href: "tel:+917338969239" },
  { icon: Github, label: "github.com/bharathix2512", href: "https://github.com/bharathix2512" },
  { icon: MapPin, label: "Thanjavur, Tamil Nadu, India", href: null },
];

const ContactsSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await emailjs.send(
        "12345678@new", // Replace with your Service ID
        "template_8qlp4bh", // Replace with your Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "bharathiff12345@gmail.com",
        }
      );
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus(null), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacts" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-mono mb-2">
          <span className="text-primary">#</span>contacts
        </h2>
        <p className="text-sm text-muted-foreground font-mono mb-12">Work with me?</p>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-6">
            <h3 className="font-mono text-lg text-foreground">
              <span className="text-primary">#</span>support-me-here
            </h3>
            <div className="space-y-3">
              {contactLinks.map(({ icon: Icon, label, href }) => {
                const content = (
                  <div className="group flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-[0_0_15px_-5px_hsl(271_91%_65%_/_0.15)]">
                    <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon size={16} className="text-primary" />
                    </div>
                    <span className="text-sm font-mono text-muted-foreground group-hover:text-foreground transition-colors flex-1">
                      {label}
                    </span>
                    {href && <ArrowUpRight size={14} className="text-muted-foreground/50 group-hover:text-primary transition-colors" />}
                  </div>
                );
                return href ? (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={label}>{content}</div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-mono text-lg text-foreground">
              <span className="text-primary">#</span>send-a-message
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_-5px_hsl(271_91%_65%_/_0.2)] transition-all duration-300"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_-5px_hsl(271_91%_65%_/_0.2)] transition-all duration-300"
              />
              <textarea
                name="message"
                rows={4}
                placeholder="Your message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-card border border-border rounded-lg px-4 py-3 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_-5px_hsl(271_91%_65%_/_0.2)] transition-all duration-300 resize-none"
              />
              <div className="flex items-center justify-between">
                <button 
                  type="submit"
                  disabled={loading}
                  className="group flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-mono text-sm rounded-lg hover:shadow-[0_0_25px_-5px_hsl(271_91%_65%_/_0.4)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  {loading ? "Sending..." : "Send Message"}
                </button>
                {status === "success" && <p className="text-xs text-green-500 font-mono">✓ Message sent!</p>}
                {status === "error" && <p className="text-xs text-red-500 font-mono">✗ Error sending message</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactsSection;
