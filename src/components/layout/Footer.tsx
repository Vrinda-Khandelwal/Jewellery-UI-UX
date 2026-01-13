import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = {
    'Shop': ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Gifts'],
    'About': ['Our Story', 'Craftsmanship', 'Sustainability', 'Press'],
    'Support': ['Contact', 'Shipping', 'Returns', 'Ring Size Guide', 'Care Guide'],
    'Legal': ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  };

  return (
    <footer className="bg-secondary py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-2 md:col-span-1"
          >
            <h3 className="font-serif text-2xl text-foreground mb-4">Zoya</h3>
            <p className="text-sm text-muted-foreground font-sans leading-relaxed">
              Crafting moments of brilliance since 1952. Every piece tells a story.
            </p>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h4 className="font-sans font-medium text-foreground mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground font-sans transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-sans">
            © 2026 Zoya. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground font-sans transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
