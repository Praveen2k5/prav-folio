import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-primary/10">
  <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © 2025 Praveen G. All rights reserved.
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Crafted with</span>
            <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
            <span>and creativity</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
