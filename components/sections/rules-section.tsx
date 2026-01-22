"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, ShieldX, Handshake, TreePine, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const rules = [
  {
    icon: Users,
    title: "尊重他人",
    description: "友善对待每一位玩家，禁止辱骂、歧视、骚扰等行为。",
    important: false,
  },
  {
    icon: ShieldX,
    title: "禁止作弊",
    description: "禁止使用外挂、作弊客户端、刷物品漏洞等。",
    important: true,
  },
  {
    icon: Handshake,
    title: "团队协作",
    description: "鼓励玩家互帮互助，共同建设游戏社区。",
    important: false,
  },
  {
    icon: TreePine,
    title: "保护环境",
    description: "不在公共区域乱建乱挖，尊重他人建筑。",
    important: false,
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
  visible: { opacity: 1, y: 0 },
};

export function RulesSection() {
  return (
    <section id="rules" className="py-24 px-4 bg-grid">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            服务器规则
          </h2>
          <p className="text-muted-foreground">
            遵守规则，共建和谐游戏环境
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6"
        >
          {rules.map((rule) => {
            const Icon = rule.icon;
            return (
              <motion.div key={rule.title} variants={itemVariants}>
                <Card className="p-4 bg-card border-border card-hover h-full">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary text-foreground shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{rule.title}</h3>
                        {rule.important && (
                          <Badge variant="destructive" className="text-xs">
                            重要
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{rule.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-4 bg-destructive/5 border-destructive/20">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-destructive/10 text-destructive shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium text-destructive mb-1">违规处理</h3>
                <p className="text-sm text-muted-foreground">
                  违反规则将根据情节进行警告、临时封禁或永久封禁处理。
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
