"use client"

import type React from "react"
import { useState } from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, Linkedin, Github } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })


  return (
    <section id="contact" className="py-20 border-t border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Let&apos;s collaborate on exciting projects and innovations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* LEFT SIDE */}
            <div className="space-y-6">
              <Card className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href="mailto:srishanbangera@gmail.com"
                      className="hover:text-accent transition-colors"
                    >
                      srishanbangera@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a href="tel:+918217056823" className="hover:text-accent transition-colors">
                      +91 82170 56823
                    </a>
                  </div>
                </div>
              </Card>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Connect With Me</h3>
                <div className="flex gap-4">
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href="https://www.linkedin.com/in/srishan-bangera-6b48b6330"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a
                      href="https://github.com/srishanbangera-sys"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE – CONTACT FORM */}
            <Card className="p-6">
              <form
                action="https://formspree.io/f/xgowrgga"
                method="POST"
                className="space-y-4"
              >
                <Input
                  name="name"
                  placeholder="Your Name"
                  required
                />

                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  required
                />

                <Textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  required
                />

                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>

            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
