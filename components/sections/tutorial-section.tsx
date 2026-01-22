"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { Download, FolderOpen, UserCheck, Server } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    id: "step-1",
    icon: Download,
    title: "下载整合包",
    content: (
      <div className="space-y-2 text-sm">
        <p>从上方选择合适的下载源，下载整合包压缩文件。</p>
        <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
          <li>国内用户推荐「国内下载」</li>
          <li>海外用户推荐「国外下载」</li>
        </ul>
      </div>
    ),
  },
  {
    id: "step-2",
    icon: FolderOpen,
    title: "解压并运行",
    content: (
      <div className="space-y-2 text-sm">
        <p>解压下载的压缩包，找到并运行 PCL2 启动器。</p>
        <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
          <li>整合包已内置 PCL2 启动器</li>
          <li>首次启动会自动下载游戏文件</li>
          <li>建议分配至少 4GB 内存</li>
        </ul>
      </div>
    ),
  },
  {
    id: "step-3",
    icon: UserCheck,
    title: "设置登录方式",
    content: (
      <div className="space-y-2 text-sm">
        <p>在 PCL2 中设置你的登录方式：</p>
        <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
          <li><strong>正版登录</strong> - 已购买正版的玩家</li>
          <li><strong>LittleSkin</strong> - 外置登录，需注册 LittleSkin 账号</li>
        </ul>
        <p className="text-muted-foreground mt-2">设置路径：启动器设置 → 账户</p>
      </div>
    ),
  },
  {
    id: "step-4",
    icon: Server,
    title: "连接服务器",
    content: (
      <div className="space-y-2 text-sm">
        <p>启动游戏后，进入多人游戏：</p>
        <ol className="list-decimal list-inside text-muted-foreground space-y-1 ml-2">
          <li>选择「多人游戏」</li>
          <li>点击「添加服务器」</li>
          <li>输入地址：<code className="bg-secondary px-1.5 py-0.5 rounded text-foreground font-mono text-xs">mc.esaps.net</code></li>
          <li>双击服务器加入</li>
        </ol>
      </div>
    ),
  },
];

export function TutorialSection() {
  return (
    <section id="tutorial" className="py-24 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            加入教程
          </h2>
          <p className="text-muted-foreground">
            跟随以下步骤，轻松加入服务器
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-card border-border card-hover">
            <Accordion type="single" collapsible defaultValue="step-1" className="w-full">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <AccordionItem key={step.id} value={step.id} className="border-border">
                    <AccordionTrigger className="px-4 hover:no-underline hover:bg-secondary/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-gradient-to-br from-primary/15 to-chart-2/15 text-primary font-medium">
                          {index + 1}
                        </div>
                        <span className="text-sm font-medium">
                          {step.title}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="ml-11 text-foreground/90">
                        {step.content}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
