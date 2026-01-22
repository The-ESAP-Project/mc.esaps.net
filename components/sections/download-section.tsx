"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Globe, MapPin, Info } from "lucide-react";
import { motion } from "framer-motion";

export function DownloadSection() {
  return (
    <section id="download" className="py-24 px-4 gradient-warm">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            下载整合包
          </h2>
          <p className="text-muted-foreground">
            选择适合你的下载源
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {/* 国内下载 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-card border-primary/30 card-hover h-full ring-1 ring-primary/10">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">国内下载</CardTitle>
                    <CardDescription className="text-sm">
                      中国大陆用户推荐
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full">
                  <a href="https://esap.cc/meowap.in" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    立即下载
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground text-center font-mono">
                  esap.cc/meowap.in
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* 国外下载 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-card border-border card-hover h-full">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Globe className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">国外下载</CardTitle>
                    <CardDescription className="text-sm">
                      海外用户推荐
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild variant="secondary" className="w-full">
                  <a href="https://esap.cc/meowap.out" target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground text-center font-mono">
                  esap.cc/meowap.out
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* 下载说明 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-card/50 border-border">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-sm font-medium text-muted-foreground">下载须知</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                <li>• 整合包已内置 PCL2 启动器</li>
                <li>• 需设置正版或 LittleSkin 登录</li>
                <li>• 建议分配至少 4GB 内存</li>
                <li>• 下载问题请切换下载源</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
