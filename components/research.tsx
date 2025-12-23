import { Card } from "@/components/ui/card"
import { FileText, Award } from "lucide-react"

export function Research() {
  return (
    <section id="research" className="py-20 border-t border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Research & Academic Work</h2>
            <p className="text-lg text-muted-foreground">Contributing to innovation through research and development</p>
          </div>

          <Card className="p-8 space-y-6">
            <div className="flex items-start gap-4">
              <FileText className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
              <div className="space-y-4 flex-1">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Gym Injury Prediction using Machine Learning</h3>
                  <p className="text-sm text-accent font-medium">Co-Author • Research Paper in Progress</p>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  Contributing as a co-author to a research paper focused on predicting gym-related injuries and
                  identifying safe exercise postures using AI and predictive analytics. The research aims to enhance
                  workout safety and improve performance optimization through data-driven insights.
                </p>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">Key Objectives:</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>Develop predictive models for injury prevention</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>Analyze exercise postures using computer vision and AI</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>Enhance workout safety through real-time feedback systems</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <div className="flex items-start gap-4">
              <Award className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
              <div className="space-y-4 flex-1">
                <div>
                  <h3 className="text-xl font-semibold mb-2">AI Innovation 2025 - Hackathon Finalist</h3>
                  <p className="text-sm text-accent font-medium">Microsoft Kyndryl • September 2025</p>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  Selected among the top 5 teams from Srinivas University to represent the college. Competed with the
                  top 50 teams across Mangalore and Udupi regions in an intensive 24-hour coding event, developing an
                  AI-assisted virtual assistant for doctors.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
