import { Mail, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground/80" role="contentinfo">
    <div className="container mx-auto section-padding pb-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <h3 className="font-display text-xl font-bold text-primary-foreground mb-4">
            Numero<span className="text-purple-glow">logy</span>
          </h3>
          <p className="text-sm leading-relaxed text-primary-foreground/60">
            Empowering you with the hidden wisdom of numbers for a more purposeful life.
          </p>
        </div>
        <div>
          <h4 className="font-display font-bold text-primary-foreground mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-purple-glow transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-purple-glow transition-colors">About</a></li>
            <li><a href="#how-it-works" className="hover:text-purple-glow transition-colors">How It Works</a></li>
            <li><a href="#services" className="hover:text-purple-glow transition-colors">Services</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-primary-foreground mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-purple-glow transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-purple-glow transition-colors">Terms & Conditions</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-bold text-primary-foreground mb-4">Contact</h4>
          <a href="mailto:hello@numerology.com" className="flex items-center gap-2 text-sm hover:text-purple-glow transition-colors mb-4">
            <Mail size={16} /> hello@numerology.com
          </a>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-purple-glow/20 transition-colors">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-purple-glow/20 transition-colors">
              <Facebook size={16} />
            </a>
            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-purple-glow/20 transition-colors">
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 pt-6 text-center text-sm text-primary-foreground/40">
        © {new Date().getFullYear()} Numerology. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
