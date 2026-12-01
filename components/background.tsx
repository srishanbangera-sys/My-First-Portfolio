import { Award, GraduationCap, Trophy, Waypoints } from "lucide-react"

const education = [
  { icon: GraduationCap, label: "Education", title: "B.Tech in Computer Science and Engineering", place: "Srinivas University · Mangalore, Karnataka", body: "CGPA 8.5 / 10" },
  { icon: Waypoints, label: "Technical training", title: "Machine Learning & Deep Learning Bootcamp", place: "Bangalore, India · August", body: "One week of hands-on training in model development and practical applications of machine learning and deep learning." },
]
const achievements = [
  { icon: Trophy, label: "First place · November 2025", title: "Codeathon 2.0", body: "Won first place in competitive coding and problem-solving." },
  { icon: Award, label: "Hackathon finalist · 2025", title: "AI Innovation 2025", body: "One of five teams selected to represent Srinivas University. During the 24-hour hackathon, we built an AI assistant for patient management and medical information retrieval." },
]

export function Background() {
  return <>
    <section id="education" aria-labelledby="education-title" className="section split-section">
      <h2 id="education-title">Education<br/>&amp; training<i>.</i></h2>
      <div className="records">{education.map(({ icon: Icon, ...item }) =>
        <article className="record" key={item.title}><Icon aria-hidden="true"/><div>
          <p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.place}</p><p>{item.body}</p>
        </div></article>
      )}</div>
    </section>
    <section id="achievements" aria-labelledby="achievements-title" className="section split-section">
      <h2 id="achievements-title">Achievements<i>.</i></h2>
      <div className="records">{achievements.map(({ icon: Icon, ...item }) =>
        <article className="record" key={item.title}><Icon aria-hidden="true"/><div>
          <p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.body}</p>
        </div></article>
      )}</div>
    </section>
  </>
}
