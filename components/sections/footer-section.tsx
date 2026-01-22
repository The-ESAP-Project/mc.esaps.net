"use client";

import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 bg-gradient-to-t from-secondary/50 to-transparent">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Separator className="mb-8" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="font-medium text-foreground">
              喵喵 ap~!
            </div>

            <div>
              © {currentYear} The ESAP Project. All rights reserved.
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
