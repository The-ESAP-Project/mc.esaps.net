"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Blocks, Users, Sparkles, Shield } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Blocks,
    title: "精选模组",
    description: "精心挑选的模组整合包，带来全新的游戏体验",
  },
  {
    icon: Users,
    title: "友好社区",
    description: "热情友好的玩家社区，一起探索、建造、冒险",
  },
  {
    icon: Sparkles,
    title: "稳定运行",
    description: "高性能服务器，保证流畅的游戏体验",
  },
  {
    icon: Shield,
    title: "安全保障",
    description: "完善的反作弊系统和数据备份，保护你的游戏成果",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-grid">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            服务器特色
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            我们致力于打造一个独特而有趣的 Minecraft 模组服务器体验
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="bg-card border-border card-hover h-full">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
