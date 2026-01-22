"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const serverAddress = "mc.esaps.net";

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(serverAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden">
      {/* 装饰性光晕 */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-chart-2/10 rounded-full blur-3xl pointer-events-none" />

      <div className="text-center space-y-8 px-4 max-w-3xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-muted-foreground text-sm tracking-widest uppercase"
        >
          Minecraft 模组服务器
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gradient"
        >
          喵喵 ap~!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-lg text-muted-foreground max-w-md mx-auto"
        >
          与朋友一起探索模组世界
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4"
        >
          <Button
            onClick={copyToClipboard}
            size="lg"
            className="px-6 h-12 text-base glow-primary"
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                已复制
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                复制服务器地址
              </>
            )}
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="px-6 h-12 text-base"
            asChild
          >
            <a href="#download">下载整合包</a>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="px-6 h-12 text-base"
            asChild
          >
            <a href="https://map.mc.esaps.host" target="_blank" rel="noopener noreferrer">实时地图</a>
          </Button>
        </motion.div>
      </div>

      {/* 向下滚动指示器 */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
          <ChevronDown className="h-6 w-6" />
        </a>
      </motion.div>
    </section>
  );
}
