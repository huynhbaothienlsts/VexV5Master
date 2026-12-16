import * as React from "react";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  BrainCircuit,
  ChevronRight,
  ClipboardCheck,
  Download,
  ExternalLink,
  FlaskConical,
  Gauge,
  Home,
  Lightbulb,
  Menu,
  Moon,
  Play,
  Presentation,
  RotateCcw,
  Save,
  Sun,
  Trophy,
  Upload,
  UserRound,
  Volume2,
  Wrench,
  X,
} from "lucide-react";
import { modules, officialSources } from "./data/modules";
import { lessonContent } from "./data/lessonContent";
import {
  defaultProgress,
  downloadJson,
  loadNotes,
  loadProgress,
  saveNotes,
  saveProgress,
} from "./storage";
import type { ModuleData, Note, Page, Progress } from "./types";
const nav: [Page, string, typeof Home][] = [
  ["home", "Trang chủ", Home],
  ["roadmap", "Lộ trình", Gauge],
  ["learning", "Học tập", UserRound],
  ["lab", "Engineering Lab", FlaskConical],
  ["notebook", "Notebook", BookOpen],
  ["resources", "Tài nguyên", ExternalLink],
  ["teacher", "Teacher Mode", Presentation],
];
function App() {
  const [page, setPage] = useState<Page>("home");
  const [activeModule, setActiveModule] = useState(1);
  const [mobile, setMobile] = useState(false);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  useEffect(() => {
    saveProgress(progress);
    document.documentElement.dataset.theme = progress.theme;
    document.documentElement.classList.toggle(
      "reduce-motion",
      progress.reducedMotion,
    );
  }, [progress]);
  useEffect(() => saveNotes(notes), [notes]);
  const go = (p: Page, id?: number) => {
    if (id) {
      setActiveModule(id);
      setProgress((v) => ({ ...v, lastModule: id }));
    }
    setPage(p);
    setMobile(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const award = (key: string, xp: number) =>
    setProgress((v) =>
      v.activities[key]
        ? v
        : { ...v, xp: v.xp + xp, activities: { ...v.activities, [key]: true } },
    );
  const complete = (id: number) =>
    setProgress((v) =>
      v.completed.includes(id)
        ? v
        : {
            ...v,
            xp: v.xp + 100,
            completed: [...v.completed, id],
            lastModule: Math.min(7, id + 1),
          },
    );
  const reset = () => {
    if (confirm("Xóa toàn bộ tiến độ và notebook trên thiết bị này?")) {
      setProgress(defaultProgress);
      setNotes([]);
    }
  };
  const ctx = {
    progress,
    setProgress,
    notes,
    setNotes,
    go,
    award,
    complete,
    activeModule,
    reset,
  };
  return (
    <div className="app">
      <a className="skip" href="#main">
        Bỏ qua điều hướng
      </a>
      <header>
        <button className="brand" onClick={() => go("home")}>
          <span className="brand-mark">V5</span>
          <span>
            VEX V5 <b>MASTER</b>
            <small>Robotics Engineering Academy</small>
          </span>
        </button>
        <nav aria-label="Điều hướng chính">
          {nav.map(([p, l, I]) => (
            <button
              className={page === p ? "active" : ""}
              onClick={() => go(p)}
              key={p}
            >
              <I size={17} />
              {l}
            </button>
          ))}
        </nav>
        <div className="top-actions">
          <button
            className="icon"
            title="Đổi giao diện"
            onClick={() =>
              setProgress((v) => ({
                ...v,
                theme: v.theme === "dark" ? "light" : "dark",
              }))
            }
          >
            {progress.theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <button
            className="icon menu"
            aria-label="Mở menu"
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {mobile && (
        <div className="mobile-nav">
          {nav.map(([p, l, I]) => (
            <button onClick={() => go(p)} key={p}>
              <I />
              {l}
            </button>
          ))}
        </div>
      )}
      <main id="main">
        {page === "home" && <HomePage {...ctx} />}{" "}
        {page === "roadmap" && <Roadmap {...ctx} />}{" "}
        {page === "learning" && <Dashboard {...ctx} />}{" "}
        {page === "lab" && <Lab {...ctx} />}{" "}
        {page === "notebook" && <Notebook {...ctx} />}{" "}
        {page === "resources" && <Resources />}{" "}
        {page === "teacher" && <Teacher {...ctx} />}{" "}
        {page === "module" && (
          <ModulePage module={modules[activeModule - 1]} {...ctx} />
        )}
      </main>
      <footer>
        <div>
          <b>VEX V5 MASTER</b>
          <p>Think. Design. Document. Communicate like an Engineer.</p>
        </div>
        <p>
          Tư duy bằng EDP · Thiết kế và thử nghiệm · Ghi chép bằng chứng · Trình
          bày bằng lập luận.
        </p>
        <button
          onClick={() =>
            setProgress((v) => ({ ...v, reducedMotion: !v.reducedMotion }))
          }
        >
          Giảm chuyển động: {progress.reducedMotion ? "Bật" : "Tắt"}
        </button>
      </footer>
    </div>
  );
}
type Ctx = {
  progress: Progress;
  setProgress: (v: Progress | ((p: Progress) => Progress)) => void;
  notes: Note[];
  setNotes: (v: Note[] | ((n: Note[]) => Note[])) => void;
  go: (p: Page, id?: number) => void;
  award: (k: string, x: number) => void;
  complete: (id: number) => void;
  activeModule: number;
  reset: () => void;
};
function EngineerIdentity() {
  const pillars = [
    {
      icon: BrainCircuit,
      label: "THINK",
      title: "Tư duy",
      text: "Đặt câu hỏi, nghiên cứu luật và phân tích vấn đề trước khi chọn giải pháp.",
    },
    {
      icon: Wrench,
      label: "DESIGN",
      title: "Thiết kế",
      text: "Lên nhiều ý tưởng, chế tạo, thử nghiệm và cải tiến theo EDP.",
    },
    {
      icon: BookOpen,
      label: "DOCUMENT",
      title: "Ghi chép",
      text: "Lưu bản vẽ, quyết định, dữ liệu, thất bại và bài học trong Notebook.",
    },
    {
      icon: Presentation,
      label: "COMMUNICATE",
      title: "Trình bày & lập luận",
      text: "Dùng bằng chứng để giải thích điều nhóm đã học, đã làm và sẽ cải tiến.",
    },
  ];
  return (
    <section className="section engineer-identity">
      <div className="engineer-message">
        <span className="eyebrow">HÔM NAY EM SẼ LÀM GÌ?</span>
        <h2>Think. Design. Document. Communicate.</h2>
        <p>
          Trong mỗi buổi học, em không chỉ hoàn thành một robot. Em học cách{" "}
          <strong>
            tư duy, thiết kế, ghi chép và trình bày như một kỹ sư.
          </strong>
        </p>
      </div>
      <div className="identity-grid">
        {pillars.map(({ icon: Icon, label, title, text }, index) => (
          <article key={label}>
            <span className="identity-number">0{index + 1}</span>
            <Icon />
            <small>{label}</small>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="engineering-loop">
        <b>Một vòng học tập xuyên suốt</b>
        <span>EDP</span>
        <i />
        <span>Ý tưởng & phân tích</span>
        <i />
        <span>Lắp ráp robot</span>
        <i />
        <span>Thử nghiệm & cải tiến</span>
        <i />
        <span>Notebook</span>
        <i />
        <span>Phỏng vấn kỹ thuật</span>
      </div>
    </section>
  );
}
function HomePage({ progress, go }: Ctx) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">VEX V5RC 2026–2027 · OVERRIDE</span>
          <h1>
            Học cách làm việc
            <br />
            <em>như một kỹ sư.</em>
          </h1>
          <p>
            Tư duy có phương pháp, thiết kế theo EDP, chế tạo và thử nghiệm
            robot, ghi lại bằng chứng trong Notebook, rồi trình bày điều mình đã
            học và đã làm.
          </p>
          <div className="hero-actions">
            <button
              className="primary"
              onClick={() => go("module", progress.lastModule)}
            >
              <Play /> {progress.xp ? "Tiếp tục hành trình" : "Bắt đầu học"}
            </button>
            <button className="secondary" onClick={() => go("roadmap")}>
              Xem lộ trình <ChevronRight />
            </button>
          </div>
          <div className="metrics">
            <span>
              <b>7</b> buổi học
            </span>
            <span>
              <b>4</b> năng lực kỹ sư
            </span>
            <span>
              <b>1</b> hành trình EDP
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orb">
            <BrainCircuit />
            <span className="scan" />
          </div>
          <div className="score-card">
            <small>ENGINEERING MINDSET</small>
            <b>THINK · DESIGN</b>
            <div className="mini-bar">
              <i
                style={{
                  width: `${Math.max(20, Math.min(100, progress.xp / 10))}%`,
                }}
              />
            </div>
            <small>DOCUMENT · COMMUNICATE</small>
          </div>
        </div>
      </section>
      <EngineerIdentity />
      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">LEARNING ROADMAP</span>
          <h2>Một dự án. Bảy vòng lặp tiến bộ.</h2>
          <p>
            Mỗi buổi phát triển một phần năng lực của kỹ sư. Sản phẩm của buổi
            trước trở thành đầu vào cho buổi sau, còn Engineering Notebook kết
            nối toàn bộ quá trình bằng quyết định và bằng chứng.
          </p>
        </div>
        <div className="road-strip">
          {modules.map((m) => (
            <button
              key={m.id}
              style={{ "--accent": m.color } as React.CSSProperties}
              onClick={() => go("module", m.id)}
            >
              <small>0{m.id}</small>
              <b>{m.verb}</b>
              <span>{m.subtitle}</span>
            </button>
          ))}
        </div>
      </section>
      <section className="section notebook-banner">
        <BookOpen />
        <div>
          <span className="eyebrow">ENGINEERING NOTEBOOK</span>
          <h2>Ghi lại cách em tư duy, không chỉ sản phẩm cuối cùng.</h2>
          <p>
            Notebook là bằng chứng cho EDP: vấn đề, nghiên cứu, ý tưởng, phương
            án bị loại, dữ liệu thử nghiệm, thất bại, quyết định cải tiến và
            điều em có thể giải thích khi phỏng vấn.
          </p>
        </div>
        <button className="secondary" onClick={() => go("notebook")}>
          Mở Notebook
        </button>
      </section>
    </>
  );
}
function Roadmap({ progress, go }: Ctx) {
  return (
    <section className="section page-head">
      <span className="eyebrow">7-MISSION ROADMAP</span>
      <h1>Hành trình trở thành người học như một kỹ sư</h1>
      <p>
        Mỗi mission đưa em qua một phần của hành trình: tư duy bằng EDP, phát
        triển thiết kế, ghi lại bằng chứng và trình bày quyết định bằng lập luận
        kỹ thuật.
      </p>
      <div className="roadmap-mindset">
        <span>THINK</span>
        <span>DESIGN</span>
        <span>DOCUMENT</span>
        <span>COMMUNICATE</span>
      </div>
      <div className="timeline">
        {modules.map((m) => (
          <button
            key={m.id}
            className={progress.completed.includes(m.id) ? "done" : ""}
            style={{ "--accent": m.color } as React.CSSProperties}
            onClick={() => go("module", m.id)}
          >
            <span className="num">0{m.id}</span>
            <div>
              <small>
                {m.date} · {m.teacher}
              </small>
              <h2>{m.verb}</h2>
              <p>{m.subtitle}</p>
              <b>
                {progress.completed.includes(m.id)
                  ? "Đã hoàn thành"
                  : "Mở mission"}{" "}
                <ChevronRight />
              </b>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
function Dashboard({ progress, setProgress, go, reset }: Ctx) {
  const file = useRef<HTMLInputElement>(null);
  const importData = (f?: File) => {
    if (!f) return;
    f.text().then((t) => {
      try {
        const d = JSON.parse(t);
        if (d.progress) setProgress({ ...defaultProgress, ...d.progress });
        alert("Đã khôi phục dữ liệu học tập.");
      } catch {
        alert("Tệp sao lưu không hợp lệ.");
      }
    });
  };
  return (
    <section className="section page-head">
      <span className="eyebrow">MY LEARNING</span>
      <h1>Trạm điều khiển cá nhân</h1>
      <div className="profile-grid">
        <div className="panel profile">
          <div className="avatar">
            <UserRound />
          </div>
          <label>
            Tên hoặc biệt danh
            <input
              value={progress.name}
              onChange={(e) =>
                setProgress({ ...progress, name: e.target.value })
              }
              placeholder="Ví dụ: Minh"
            />
          </label>
          <label>
            Mã đội (không bắt buộc)
            <input
              value={progress.team}
              onChange={(e) =>
                setProgress({ ...progress, team: e.target.value })
              }
              placeholder="Ví dụ: 12345A"
            />
          </label>
        </div>
        <div className="panel stats">
          <div>
            <Trophy />
            <b>{progress.xp}</b>
            <span>XP tích lũy</span>
          </div>
          <div>
            <ClipboardCheck />
            <b>{progress.completed.length}/7</b>
            <span>Mission hoàn thành</span>
          </div>
          <div>
            <Gauge />
            <b>{Math.round((progress.completed.length / 7) * 100)}%</b>
            <span>Tiến độ khóa học</span>
          </div>
        </div>
      </div>
      <div className="progress-big">
        <i style={{ width: `${(progress.completed.length / 7) * 100}%` }} />
      </div>
      <div className="module-grid">
        {modules.map((m) => (
          <button
            key={m.id}
            onClick={() => go("module", m.id)}
            style={{ "--accent": m.color } as React.CSSProperties}
          >
            <span>0{m.id}</span>
            <div>
              <b>{m.verb}</b>
              <small>
                {progress.completed.includes(m.id)
                  ? "Hoàn thành + huy hiệu"
                  : "Đang chờ bạn"}
              </small>
            </div>
            <ChevronRight />
          </button>
        ))}
      </div>
      <div className="panel backup">
        <div>
          <h2>Sao lưu dữ liệu</h2>
          <p>
            Dữ liệu chỉ lưu trên thiết bị này. Xuất JSON để chuyển thiết bị hoặc
            giữ bản dự phòng.
          </p>
        </div>
        <button
          onClick={() =>
            downloadJson(
              {
                version: 1,
                exportedAt: new Date().toISOString(),
                progress,
                notes: loadNotes(),
              },
              "vex-v5-master-backup.json",
            )
          }
        >
          <Download /> Xuất dữ liệu
        </button>
        <button onClick={() => file.current?.click()}>
          <Upload /> Nhập dữ liệu
        </button>
        <input
          hidden
          ref={file}
          type="file"
          accept="application/json"
          onChange={(e) => importData(e.target.files?.[0])}
        />
        <button className="danger" onClick={reset}>
          <RotateCcw /> Đặt lại
        </button>
      </div>
    </section>
  );
}
function LessonResources({ moduleId }: { moduleId: number }) {
  const content = lessonContent[moduleId];
  const pending = !content.materials.length && !content.homework.length;
  return (
    <article className="lesson-card learning-resources">
      <span className="step">06 · TỔNG KẾT, TÀI LIỆU & BÀI TẬP</span>
      <h2>Ôn tập sau buổi học</h2>
      {pending ? (
        <div className="content-pending">
          <b>Nội dung đang được cập nhật</b>
          <p>
            BTC sẽ bổ sung tài liệu, video và bài tập về nhà của buổi học này
            sau.
          </p>
        </div>
      ) : (
        <>
          {content.recap?.length ? (
            <section className="session-recap">
              <h3>Tổng kết Buổi {moduleId}</h3>
              <p>Buổi học đã khép lại với các nội dung trọng tâm:</p>
              <ul>
                {content.recap.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          <div className="material-links">
            {content.materials.map((item) => (
              <div className="material-item" key={item.url}>
                <a
                  className="material-open"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    {item.kind === "livestream"
                      ? "LIVE"
                      : item.kind === "recording"
                        ? "VIDEO"
                        : item.kind === "resource"
                          ? "WEB"
                          : item.kind === "pdf"
                            ? "PDF"
                            : "SLIDE"}
                  </span>
                  <b>{item.label}</b>
                  <ExternalLink />
                </a>
                {item.qrUrl && (
                  <div className="material-qr">
                    <img src={item.qrUrl} alt={`Mã QR mở ${item.label}`} />
                    <div>
                      <b>Quét mã QR để mở thư mục Notebook</b>
                      {item.description && <small>{item.description}</small>}
                    </div>
                  </div>
                )}
                {item.downloadUrl && (
                  <a
                    className="material-download"
                    href={item.downloadUrl}
                    download
                  >
                    <Download /> Tải PDF
                  </a>
                )}
              </div>
            ))}
          </div>
          {content.homework.length > 0 && (
            <div className="homework-list">
              <h3>Bài tập về nhà Buổi {moduleId}</h3>
              {content.homework.map((task) => (
                <section key={task.title}>
                  <h4>{task.title}</h4>
                  <ul>
                    {task.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {task.submissionUrl && (
                    <a
                      className="submission-link"
                      href={task.submissionUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Nộp đường link Sổ tay Kỹ thuật <ExternalLink />
                    </a>
                  )}
                </section>
              ))}
            </div>
          )}
          {content.note && (
            <aside className="session-note">
              <b>Lưu ý về Engineering Notebook</b>
              <p>{content.note}</p>
            </aside>
          )}
          {content.honors?.length ? (
            <section className="student-honors">
              <span>🏆 VINH DANH MINIGAME BUỔI {moduleId}</span>
              <h3>Học sinh xuất sắc</h3>
              <div>
                {content.honors.map((name) => (
                  <b key={name}>🌟 {name}</b>
                ))}
              </div>
            </section>
          ) : null}
          {content.nextSession && (
            <section className="next-session">
              <span>HẸN GẶP TẠI BUỔI {moduleId + 1}</span>
              <h3>{content.nextSession.title}</h3>
              <p>{content.nextSession.description}</p>
            </section>
          )}
        </>
      )}
    </article>
  );
}
function ModulePage({
  module,
  progress,
  award,
  complete,
  go,
}: Ctx & {
  module: ModuleData;
}) {
  const [phase, setPhase] = useState<"before" | "live" | "after">("live");
  const [answer, setAnswer] = useState<number | null>(null);
  const done = progress.completed.includes(module.id);
  return (
    <section
      className="module-page"
      style={{ "--accent": module.color } as React.CSSProperties}
    >
      <div className="module-hero">
        <span className="module-no">MISSION 0{module.id}</span>
        <h1>
          {module.verb}
          <small>{module.title}</small>
        </h1>
        <p>{module.mission}</p>
        <div>
          <span>{module.date}</span>
          <span>{module.teacher}</span>
        </div>
      </div>
      <div className="module-mindset">
        <b>Trong mission này, em sẽ làm việc như một kỹ sư</b>
        <span>
          <BrainCircuit /> THINK<small>Đặt câu hỏi và phân tích</small>
        </span>
        <span>
          <Wrench /> DESIGN<small>Tạo, thử và cải tiến</small>
        </span>
        <span>
          <BookOpen /> DOCUMENT<small>Ghi quyết định và bằng chứng</small>
        </span>
        <span>
          <Presentation /> COMMUNICATE<small>Giải thích bằng lập luận</small>
        </span>
      </div>
      <div className="phase-tabs">
        <button
          className={phase === "before" ? "active" : ""}
          onClick={() => setPhase("before")}
        >
          Before Class
        </button>
        <button
          className={phase === "live" ? "active" : ""}
          onClick={() => setPhase("live")}
        >
          Live Session
        </button>
        <button
          className={phase === "after" ? "active" : ""}
          onClick={() => setPhase("after")}
        >
          After Class
        </button>
      </div>
      {phase === "before" && (
        <div className="lesson-layout">
          <article className="lesson-card">
            <span className="step">01 · MISSION BRIEFING</span>
            <h2>Chuẩn bị xuất phát</h2>
            <p>{module.mission}</p>
            <h3>Mục tiêu học tập</h3>
            <ul>
              {module.objectives.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <button
              className="primary"
              onClick={() => award(`m${module.id}-before`, 20)}
            >
              Đánh dấu đã chuẩn bị · +20 XP
            </button>
          </article>
        </div>
      )}
      {phase === "live" && (
        <div className="lesson-layout">
          <article className="lesson-card">
            <span className="step">02 · EXPLORE</span>
            <h2>Khám phá nền tảng</h2>
            {module.explore.map((x, i) => (
              <div className="concept" key={x}>
                <b>0{i + 1}</b>
                <p>{x}</p>
              </div>
            ))}
            <button onClick={() => award(`m${module.id}-explore`, 25)}>
              Hoàn thành Explore · +25 XP
            </button>
          </article>
          <article className="lesson-card accent">
            <span className="step">03 · INTERACTIVE LAB</span>
            <h2>Thao tác, quan sát, điều chỉnh</h2>
            <p>
              {module.id === 2
                ? "Mở EDP Explorer và Decision Matrix để so sánh các phương án."
                : module.id === 3
                  ? "Dùng Gear Ratio Simulator và Stability Lab để kiểm chứng dự đoán."
                  : module.id === 5
                    ? "Dùng Robot Path Simulator để xây và sửa thuật toán."
                    : "Thực hiện công cụ tương tác gắn với mission này trong Engineering Lab."}
            </p>
            <button className="primary" onClick={() => go("lab")}>
              Mở Engineering Lab <ChevronRight />
            </button>
          </article>
          <article className="lesson-card">
            <span className="step">04 · ENGINEERING CHALLENGE</span>
            <h2>{module.challenge}</h2>
            <div className="levels">
              <div>
                <b>BASIC</b>
                <p>Dùng câu hỏi gợi ý và mẫu có sẵn.</p>
              </div>
              <div>
                <b>ADVANCED</b>
                <p>Tự xây dựng và giải thích giải pháp.</p>
              </div>
              <div>
                <b>EXPERT</b>
                <p>Tối ưu theo một tình huống mới.</p>
              </div>
            </div>
          </article>
          <article className="lesson-card">
            <span className="step">05 · KNOWLEDGE CHECK</span>
            <h2>{module.quiz[0].q}</h2>
            <div className="answers">
              {module.quiz[0].options.map((o, i) => (
                <button
                  className={
                    answer === i
                      ? i === module.quiz[0].answer
                        ? "correct"
                        : "wrong"
                      : ""
                  }
                  onClick={() => {
                    setAnswer(i);
                    if (i === module.quiz[0].answer)
                      award(`m${module.id}-quiz`, 30);
                  }}
                  key={o}
                >
                  {o}
                </button>
              ))}
            </div>
            {answer !== null && (
              <p className="feedback">
                {answer === module.quiz[0].answer
                  ? "Chính xác. "
                  : "Chưa đúng. "}
                {module.quiz[0].explain}
              </p>
            )}
          </article>
        </div>
      )}
      {phase === "after" && (
        <div className="lesson-layout">
          <LessonResources moduleId={module.id} />
          <article className="lesson-card">
            <span className="step">06 · ENGINEERING NOTEBOOK</span>
            <h2>Sản phẩm đầu ra</h2>
            <p>{module.output}</p>
            <button className="primary" onClick={() => go("notebook")}>
              Tạo Notebook Entry
            </button>
          </article>
          <article className="lesson-card">
            <span className="step">07 · EXIT TICKET</span>
            <h2>Trước khi rời mission</h2>
            <p>
              Điều gì bạn đã thay đổi trong cách nghĩ? Bằng chứng nào khiến bạn
              đổi quyết định? Bạn sẽ thử gì tiếp theo?
            </p>
            <button
              disabled={done}
              className="primary"
              onClick={() => complete(module.id)}
            >
              {done ? "Mission đã hoàn thành" : "Hoàn thành mission · +100 XP"}
            </button>
          </article>
        </div>
      )}
    </section>
  );
}
function Lab({ award }: Ctx) {
  const [tool, setTool] = useState<"gear" | "matrix" | "stability" | "edp">(
    "gear",
  );
  return (
    <section className="section page-head">
      <span className="eyebrow">ENGINEERING LAB</span>
      <h1>Thử nghiệm trước khi chế tạo</h1>
      <p>
        Các mô hình dưới đây phục vụ học tập và so sánh. Chúng không thay thế
        phép đo trên robot thật.
      </p>
      <div className="tool-tabs">
        {[
          ["gear", "Gear Ratio"],
          ["matrix", "Decision Matrix"],
          ["stability", "Stability"],
          ["edp", "EDP Explorer"],
        ].map(([k, l]) => (
          <button
            className={tool === k ? "active" : ""}
            onClick={() => setTool(k as typeof tool)}
            key={k}
          >
            {l}
          </button>
        ))}
      </div>
      {tool === "gear" && <Gear award={award} />}{" "}
      {tool === "matrix" && <Matrix award={award} />}{" "}
      {tool === "stability" && <Stability award={award} />}{" "}
      {tool === "edp" && <Edp award={award} />}
    </section>
  );
}
function Gear({ award }: { award: Ctx["award"] }) {
  const motorOptions = [
    {
      id: "red",
      name: "Mô-tơ đỏ",
      ratio: "36:1",
      rpm: 100,
      image: "./resources/v5-motor-cartridge-red.png",
      characteristic: "Mô-men xoắn cao & tốc độ thấp",
      use: "Tốt nhất cho tay nâng, móng vuốt di chuyển và các cơ chế cần mô-men xoắn cao.",
    },
    {
      id: "green",
      name: "Mô-tơ xanh lá",
      ratio: "18:1",
      rpm: 200,
      image: "./resources/v5-motor-cartridge-green.png",
      characteristic: "Tỷ số truyền động tiêu chuẩn",
      use: "Phù hợp cho các ứng dụng truyền động tiêu chuẩn.",
    },
    {
      id: "blue",
      name: "Mô-tơ xanh dương",
      ratio: "6:1",
      rpm: 600,
      image: "./resources/v5-motor-cartridge-blue.png",
      characteristic: "Mô-men xoắn thấp & tốc độ cao",
      use: "Tốt nhất cho con lăn nạp, bánh đà và các cơ chế chuyển động nhanh.",
    },
  ] as const;
  const [driver, setDriver] = useState(12),
    [driven, setDriven] = useState(36),
    [rpm, setRpm] = useState(200),
    [running, setRunning] = useState(false),
    [motorId, setMotorId] =
      useState<(typeof motorOptions)[number]["id"]>("green");
  const ratio = driven / driver;
  const motor = motorOptions.find((option) => option.id === motorId)!;
  const selectMotor = (option: (typeof motorOptions)[number]) => {
    setMotorId(option.id);
    setRpm(option.rpm);
  };
  return (
    <div className="lab-panel gear-lab">
      <div className="sim-stage">
        <div
          className={"gear g1 " + (running ? "spin" : "")}
          style={{ width: 80 + driver * 2, height: 80 + driver * 2 }}
        >
          <span>{driver}T</span>
        </div>
        <div
          className={"gear g2 " + (running ? "spin reverse" : "")}
          style={{
            width: 80 + driven * 2,
            height: 80 + driven * 2,
            animationDuration: `${ratio}s`,
          }}
        >
          <span>{driven}T</span>
        </div>
      </div>
      <div className="controls">
        <section className="motor-picker">
          <div>
            <small>CHỌN HỘP SỐ MOTOR V5</small>
            <h2>Nhấp vào màu motor để đổi cấu hình</h2>
          </div>
          <div className="motor-options">
            {motorOptions.map((option) => (
              <button
                type="button"
                className={
                  motorId === option.id ? `active ${option.id}` : option.id
                }
                aria-pressed={motorId === option.id}
                onClick={() => selectMotor(option)}
                key={option.id}
              >
                <img src={option.image} alt={`Hộp số ${option.name} V5`} />
                <span>
                  <b>{option.name}</b>
                  <small>
                    {option.ratio} · {option.rpm} RPM
                  </small>
                </span>
              </button>
            ))}
          </div>
          <article className={`motor-description ${motor.id}`}>
            <span>
              <b>{motor.name}</b>
              <small>
                Tỷ số truyền đầu ra {motor.ratio} · {motor.rpm} vòng/phút
              </small>
            </span>
            <strong>{motor.characteristic}</strong>
            <p>{motor.use}</p>
          </article>
        </section>
        <label>
          <span>
            Driver teeth<small>Răng dẫn</small>
          </span>
          <input
            type="range"
            min="12"
            max="60"
            step="12"
            value={driver}
            onChange={(e) => setDriver(+e.target.value)}
          />
          <b>{driver}</b>
        </label>
        <label>
          <span>
            Driven teeth<small>Răng bị dẫn</small>
          </span>
          <input
            type="range"
            min="12"
            max="60"
            step="12"
            value={driven}
            onChange={(e) => setDriven(+e.target.value)}
          />
          <b>{driven}</b>
        </label>
        <label>
          <span>
            Input RPM<small>Tốc độ đầu vào</small>
          </span>
          <input
            type="range"
            min="50"
            max="600"
            step="10"
            value={rpm}
            onChange={(e) => setRpm(+e.target.value)}
          />
          <b>{rpm}</b>
        </label>
        <div className="gear-formula">
          <small>CÔNG THỨC TỈ SỐ TRUYỀN</small>
          <b>Tỉ số truyền = Số răng bị dẫn / Số răng dẫn</b>
          <span>
            {driven} / {driver} = {ratio.toFixed(2)} : 1
          </span>
          <a
            href="https://kb.vex.com/hc/en-us/articles/360035590932-Using-Gear-Ratios-with-the-V5-Motor"
            target="_blank"
            rel="noreferrer"
          >
            Tham khảo VEX Library <ExternalLink />
          </a>
        </div>
        <div className="readouts">
          <span>
            <small>GEAR RATIO</small>
            <b>{ratio.toFixed(2)} : 1</b>
          </span>
          <span>
            <small>OUTPUT RPM</small>
            <b>{(rpm / ratio).toFixed(0)}</b>
          </span>
          <span>
            <small>IDEAL TORQUE</small>
            <b>{ratio.toFixed(2)}×</b>
          </span>
        </div>
        <button
          className="primary"
          onClick={() => {
            setRunning(!running);
            award("lab-gear", 35);
          }}
        >
          {running ? "Tạm dừng" : "Khởi động mô phỏng"}
        </button>
        <p className="limit">
          Mô hình lý tưởng, chưa tính tải, ma sát và tổn hao truyền động.
        </p>
      </div>
    </div>
  );
}
function Matrix({ award }: { award: Ctx["award"] }) {
  const presets = [
    "Độ tin cậy",
    "Độ đơn giản",
    "Tốc độ",
    "Độ ổn định",
    "Khối lượng",
    "Chi phí",
    "Khả năng ghi điểm",
  ];
  const [criteria, setCriteria] = useState([
    "Độ tin cậy",
    "Độ đơn giản",
    "Tốc độ",
  ]);
  const [weights, setWeights] = useState([55, 10, 35]);
  const [scores, setScores] = useState([
    [4, 3, 3],
    [3, 4, 5],
  ]);
  const [names, setNames] = useState([
    "A – Tay gắp và nâng",
    "B – Máng dẫn và con lăn",
  ]);
  const weightTotal = weights.reduce((a, b) => a + b, 0);
  const totals = scores.map(
    (row) => row.reduce((sum, score, i) => sum + score * weights[i], 0) / 5,
  );
  const winner = totals[0] === totals[1] ? -1 : totals[0] > totals[1] ? 0 : 1;
  const updateCriterion = (index: number, value: string) =>
    setCriteria(criteria.map((item, i) => (i === index ? value : item)));
  const updateWeight = (index: number, value: number) =>
    setWeights(weights.map((item, i) => (i === index ? value : item)));
  const updateScore = (option: number, criterion: number, value: number) =>
    setScores(
      scores.map((row, r) =>
        r === option
          ? row.map((item, c) => (c === criterion ? value : item))
          : row,
      ),
    );
  const addCriterion = () => {
    if (criteria.length < 5) {
      setCriteria([...criteria, "Tiêu chí mới"]);
      setWeights([...weights, 0]);
      setScores(scores.map((row) => [...row, 3]));
    }
  };
  const removeCriterion = (index: number) => {
    if (criteria.length > 2) {
      setCriteria(criteria.filter((_, i) => i !== index));
      setWeights(weights.filter((_, i) => i !== index));
      setScores(scores.map((row) => row.filter((_, i) => i !== index)));
    }
  };
  const reset = () => {
    setCriteria(["Độ tin cậy", "Độ đơn giản", "Tốc độ"]);
    setWeights([55, 10, 35]);
    setScores([
      [4, 3, 3],
      [3, 4, 5],
    ]);
    setNames(["A – Tay gắp và nâng", "B – Máng dẫn và con lăn"]);
  };
  return (
    <div className="lab-panel matrix decision-matrix">
      <header>
        <div>
          <span className="eyebrow">ENGINEERING TRADE-OFF</span>
          <h2>Engineering Decision Matrix</h2>
          <p>
            Thay đổi mức ưu tiên và điểm giả định để khám phá vì sao phương án
            được lựa chọn có thể thay đổi.
          </p>
        </div>
        <button onClick={reset}>
          <RotateCcw /> Khôi phục ví dụ
        </button>
      </header>
      <div className="option-names">
        {names.map((name, i) => (
          <label key={i}>
            Phương án {i === 0 ? "A" : "B"}
            <input
              value={name}
              onChange={(e) =>
                setNames(
                  names.map((item, j) => (j === i ? e.target.value : item)),
                )
              }
            />
          </label>
        ))}
      </div>
      <section className="criteria-editor">
        <div className="criteria-title">
          <h3>Tiêu chí và trọng số</h3>
          <b className={weightTotal === 100 ? "ok" : "warn"}>
            {weightTotal}/100%
          </b>
        </div>
        {criteria.map((criterion, i) => (
          <div className="criterion-row" key={i}>
            <div>
              <input
                list="criterion-presets"
                aria-label={`Tên tiêu chí ${i + 1}`}
                value={criterion}
                onChange={(e) => updateCriterion(i, e.target.value)}
              />
              <button
                aria-label={`Xóa ${criterion}`}
                disabled={criteria.length <= 2}
                onClick={() => removeCriterion(i)}
              >
                ×
              </button>
            </div>
            <input
              aria-label={`Trọng số ${criterion}`}
              type="range"
              min="0"
              max="100"
              value={weights[i]}
              onChange={(e) => updateWeight(i, +e.target.value)}
            />
            <output>{weights[i]}%</output>
          </div>
        ))}
        <datalist id="criterion-presets">
          {presets.map((item) => (
            <option value={item} key={item} />
          ))}
        </datalist>
        <button disabled={criteria.length >= 5} onClick={addCriterion}>
          + Thêm tiêu chí
        </button>
        {weightTotal !== 100 && (
          <p className="weight-warning">
            Tổng trọng số cần bằng 100% để kết quả có ý nghĩa.
          </p>
        )}
      </section>
      <div className="matrix-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>Trọng số</th>
              <th>Phương án A</th>
              <th>Phương án B</th>
            </tr>
          </thead>
          <tbody>
            {criteria.map((criterion, ci) => (
              <tr key={ci}>
                <th>{criterion}</th>
                <td>{weights[ci]}%</td>
                {scores.map((row, ri) => (
                  <td key={ri}>
                    <select
                      aria-label={`Điểm ${names[ri]} cho ${criterion}`}
                      value={row[ci]}
                      onChange={(e) => updateScore(ri, ci, +e.target.value)}
                    >
                      {[1, 2, 3, 4, 5].map((score) => (
                        <option value={score} key={score}>
                          {score}/5
                        </option>
                      ))}
                    </select>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="matrix-results">
        {totals.map((total, i) => (
          <article className={winner === i ? "winner" : ""} key={i}>
            <small>{names[i]}</small>
            <strong>
              {total.toFixed(1)}
              <span>/100</span>
            </strong>
            <i>
              <b style={{ width: `${Math.min(100, total)}%` }} />
            </i>
          </article>
        ))}
      </div>
      <div className="tradeoff-result">
        <b>
          {weightTotal !== 100
            ? "Hãy điều chỉnh tổng trọng số về 100%."
            : winner < 0
              ? "Kết quả: Hai phương án đang bằng điểm."
              : `Kết quả: Phương án ${winner === 0 ? "A" : "B"} đang có điểm cao hơn.`}
        </b>
        <p>
          Điểm số là giả định phục vụ giảng dạy, chưa phải kết quả thử nghiệm cơ
          cấu thực tế.
        </p>
        <h3>Câu hỏi khám phá</h3>
        <p>
          Tại sao khi thay đổi mức độ ưu tiên của các tiêu chí, phương án được
          lựa chọn có thể thay đổi? Đó là Engineering Trade-off nào?
        </p>
      </div>
      <label className="matrix-reflection">
        Lý do và giả định cần kiểm chứng
        <textarea placeholder="Giải thích lựa chọn của nhóm. Thử nghiệm nào sẽ kiểm tra các điểm số giả định?" />
      </label>
      <button className="primary" onClick={() => award("lab-matrix", 40)}>
        Lưu kết quả học tập · +40 XP
      </button>
    </div>
  );
}
function Stability({ award }: { award: Ctx["award"] }) {
  const [base, setBase] = useState(60),
    [height, setHeight] = useState(45),
    [position, setPosition] = useState(0);
  const heightRisk = ((height - 20) / 60) * 75;
  const positionRisk = (Math.abs(position) / 100) * 75;
  const baseBonus = ((base - 30) / 60) * 15;
  const risk = Math.min(
    100,
    Math.max(5, 8 + heightRisk + positionRisk - baseBonus),
  );
  const comLeft = 50 + (position / 100) * ((base / 2) * 0.9);
  const comBottom = 70 + height * 3;
  const level = risk < 35 ? "Thấp" : risk < 65 ? "Trung bình" : "Cao";
  const riskClass = risk < 35 ? "low" : risk < 65 ? "medium" : "high";
  const location =
    position < -25
      ? "gần bánh sau"
      : position > 25
        ? "gần bánh trước"
        : "gần giữa chân đế";
  const warning =
    risk < 35
      ? "Hình chiếu CoM còn xa các mép chân đế."
      : risk < 65
        ? "Biên ổn định đang giảm. Hãy hạ CoM hoặc đưa tải về giữa."
        : `Robot có nguy cơ lật về phía ${position < 0 ? "sau" : position > 0 ? "trước" : "có lực tác động"}.`;
  return (
    <div className="lab-panel stability com-lab">
      <div className="stability-visual">
        <div className="com-definition">
          <span className="eyebrow">CENTER OF MASS · TÂM KHỐI</span>
          <p>
            <b>Tâm khối (CoM)</b> là điểm cân bằng trung bình của toàn bộ khối
            lượng robot, nơi các lực như trọng lực và mô-men xoắn có thể được
            xem như tác động tại đó.
          </p>
        </div>
        <div className="stability-stage">
          <div
            className="stability-zone"
            style={{ width: `${base}%`, left: `${50 - base / 2}%` }}
          >
            <span>VÙNG CHÂN ĐẾ</span>
          </div>
          <div className="edge rear" style={{ left: `${50 - base / 2}%` }}>
            <span>MÉP SAU</span>
          </div>
          <div className="edge front" style={{ left: `${50 + base / 2}%` }}>
            <span>MÉP TRƯỚC</span>
          </div>
          <div
            className="robot-shape"
            style={{ width: `${base}%`, left: `${50 - base / 2}%` }}
          >
            <i className="wheel rear-wheel" />
            <i className="wheel front-wheel" />
            <span>ROBOT</span>
          </div>
          <div
            className="com-projection"
            style={{ left: `${comLeft}%`, height: `${comBottom - 50}px` }}
          />
          <div
            className={`com-point ${riskClass}`}
            style={{ left: `${comLeft}%`, bottom: `${comBottom}px` }}
          >
            <b>CoM</b>
            <small>Trọng lực ↓</small>
          </div>
          <div className="ground">
            <span>SAU</span>
            <span>TRƯỚC</span>
          </div>
        </div>
      </div>
      <div className="controls stability-controls">
        <label>
          <span>
            Chiều rộng chân đế
            <small>Khoảng cách giữa bánh sau và bánh trước</small>
          </span>
          <input
            type="range"
            min="30"
            max="90"
            value={base}
            onChange={(e) => setBase(+e.target.value)}
          />
          <b>{base}%</b>
        </label>
        <label>
          <span>
            Chiều cao CoM<small>Càng cao càng dễ lật</small>
          </span>
          <input
            type="range"
            min="20"
            max="80"
            value={height}
            onChange={(e) => setHeight(+e.target.value)}
          />
          <b>{height}%</b>
        </label>
        <label>
          <span>
            Vị trí CoM trước–sau<small>Gần mép bánh sẽ giảm ổn định</small>
          </span>
          <input
            type="range"
            min="-100"
            max="100"
            value={position}
            onChange={(e) => setPosition(+e.target.value)}
          />
          <b>
            {position === 0
              ? "Giữa"
              : position < 0
                ? `${Math.abs(position)}% Sau`
                : `${position}% Trước`}
          </b>
        </label>
        <div className={`stability-summary ${riskClass}`}>
          <div>
            <small>VỊ TRÍ HIỆN TẠI</small>
            <b>CoM {location}</b>
          </div>
          <div>
            <small>NGUY CƠ LẬT MINH HỌA</small>
            <strong>
              {level} · {Math.round(risk)}%
            </strong>
          </div>
          <p>{warning}</p>
        </div>
        <div className="risk">
          <i style={{ width: risk + "%" }} />
          <b>
            Ổn định tốt nhất khi CoM thấp và hình chiếu CoM nằm gần giữa vùng
            chân đế.
          </b>
        </div>
        <button onClick={() => award("lab-stability", 35)}>
          Ghi nhận thử nghiệm
        </button>
        <p className="limit">
          Mô hình định tính giúp quan sát xu hướng. Robot thật còn chịu ảnh
          hưởng của gia tốc, va chạm, độ bám bánh xe và phân bố khối lượng.
        </p>
      </div>
    </div>
  );
}
function Edp({ award }: { award: Ctx["award"] }) {
  const steps = [
    ["ASK", "Xác định vấn đề, tiêu chí và giới hạn."],
    [
      "RESEARCH",
      "Tìm hiểu luật, dữ liệu, giải pháp hiện có và nhu cầu người dùng.",
    ],
    ["IMAGINE", "Đề xuất nhiều giải pháp khả thi."],
    ["PLAN", "Chọn phương án, phác thảo và lập phép đo."],
    ["CREATE", "Chế tạo nguyên mẫu có thể kiểm tra."],
    ["TEST", "Thu dữ liệu trong điều kiện rõ ràng."],
    ["IMPROVE", "Dùng bằng chứng để điều chỉnh rồi lặp lại."],
  ] as const;
  const rounds = [
    {
      prompt:
        "Robot cần chuyển vật nhanh nhưng thường bị lật khi vào cua. Nhóm nên làm gì trước tiên?",
      answer: 0,
      choices: [0, 4, 5],
      feedback:
        "Bắt đầu bằng ASK để làm rõ tiêu chí tốc độ, độ ổn định và các giới hạn.",
    },
    {
      prompt:
        "Nhóm đã xác định yêu cầu. Trước khi đề xuất thiết kế, cần đọc luật OVERRIDE, xem giải pháp hiện có và thu thập dữ liệu.",
      answer: 1,
      choices: [1, 2, 4],
      feedback:
        "RESEARCH giúp nhóm dựa trên luật, dữ liệu và kiến thức đã có thay vì phỏng đoán.",
    },
    {
      prompt:
        "Thông tin nền đã đầy đủ. Nhóm cần tạo nhiều ý tưởng khác nhau trước khi lựa chọn.",
      answer: 2,
      choices: [1, 2, 6],
      feedback:
        "IMAGINE khuyến khích nhiều phương án và tránh chọn ngay ý tưởng đầu tiên.",
    },
    {
      prompt:
        "Ba ý tưởng đã có. Nhóm cần chọn, vẽ kích thước và quy định cách đo độ ổn định.",
      answer: 3,
      choices: [0, 3, 5],
      feedback:
        "Đó là PLAN: biến ý tưởng thành kế hoạch có thể chế tạo và kiểm chứng.",
    },
    {
      prompt: "Bản vẽ và danh sách chi tiết đã sẵn sàng. Hành động phù hợp?",
      answer: 4,
      choices: [2, 4, 6],
      feedback: "CREATE là lúc chế tạo nguyên mẫu theo kế hoạch.",
    },
    {
      prompt:
        "Nguyên mẫu đã chạy được. Nhóm cần chạy 5 lượt và ghi thời gian, số lần lật.",
      answer: 5,
      choices: [0, 3, 5],
      feedback: "TEST cần dữ liệu lặp lại trong cùng điều kiện.",
    },
    {
      prompt: "Kết quả: 21 giây nhưng lật 2/5 lượt. Nhóm nên làm gì?",
      answer: 6,
      choices: [2, 5, 6],
      feedback:
        "IMPROVE dùng dữ liệu để hạ trọng tâm hoặc mở rộng vùng đỡ rồi thử lại.",
    },
  ];
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const correct = selected === rounds[round].answer;
  const finished = round === rounds.length - 1 && correct;
  const choose = (choice: number) => {
    setSelected(choice);
    setActive(choice);
    if (choice === rounds[round].answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (round < rounds.length - 1) {
      setRound((r) => r + 1);
      setSelected(null);
    } else {
      award("lab-edp-simulator", 60);
    }
  };
  const restart = () => {
    setRound(0);
    setSelected(null);
    setScore(0);
    setActive(0);
  };
  return (
    <div className="lab-panel edp edp-simulator">
      <div className="edp-reference">
        <div className="edp-ring">
          {steps.map((s, i) => (
            <button
              className={active === i ? "active" : ""}
              onClick={() => setActive(i)}
              key={s[0]}
            >
              <span>{i + 1}</span>
              {s[0]}
            </button>
          ))}
        </div>
        <article>
          <Lightbulb />
          <span className="eyebrow">BƯỚC {active + 1}</span>
          <h2>{steps[active][0]}</h2>
          <p>{steps[active][1]}</p>
        </article>
      </div>
      <section className="edp-mission">
        <div className="mission-status">
          <span>TÌNH HUỐNG THỰC HÀNH</span>
          <b>
            {round + 1}/{rounds.length}
          </b>
        </div>
        <h2>Giải cứu robot vận chuyển</h2>
        <p>{rounds[round].prompt}</p>
        <div className="edp-choices">
          {rounds[round].choices.map((choice) => (
            <button
              disabled={correct}
              className={
                selected === choice ? (correct ? "correct" : "wrong") : ""
              }
              onClick={() => choose(choice)}
              key={choice}
            >
              {steps[choice][0]}
              <small>{steps[choice][1]}</small>
            </button>
          ))}
        </div>
        {selected !== null && (
          <div className={"sim-feedback " + (correct ? "correct" : "wrong")}>
            <b>{correct ? "Chính xác!" : "Chưa phù hợp, hãy thử lại."}</b>
            {correct && <p>{rounds[round].feedback}</p>}
          </div>
        )}
        <div className="sim-metrics">
          <span>
            <small>Tiến độ</small>
            <b>
              {Math.round(((round + (correct ? 1 : 0)) / rounds.length) * 100)}%
            </b>
          </span>
          <span>
            <small>Điểm</small>
            <b>
              {score}/{rounds.length}
            </b>
          </span>
          <span>
            <small>Độ tin cậy robot</small>
            <b>{finished ? "92%" : `${55 + round * 6}%`}</b>
          </span>
        </div>
        {correct && (
          <button className="primary" onClick={finished ? restart : next}>
            {finished ? "Hoàn thành · Chơi lại" : "Sang tình huống tiếp theo"}
          </button>
        )}
      </section>
    </div>
  );
}
function Notebook({ notes, setNotes, award }: Ctx) {
  const empty = (): Note => ({
    id: crypto.randomUUID(),
    module: 1,
    date: new Date().toISOString().slice(0, 10),
    members: "",
    title: "",
    problem: "",
    criteria: "",
    ideas: "",
    decision: "",
    evidenceType: "Thực nghiệm",
    testData: "",
    failure: "",
    improvement: "",
    next: "",
    reflection: "",
    edp: [],
  });
  const [draft, setDraft] = useState<Note>(empty);
  const [query, setQuery] = useState("");
  const file = useRef<HTMLInputElement>(null);
  const save = () => {
    if (!draft.title.trim()) {
      alert("Hãy đặt tiêu đề cho entry.");
      return;
    }
    setNotes((n) => [draft, ...n.filter((x) => x.id !== draft.id)]);
    award(`note-${draft.id}`, 50);
    setDraft(empty());
  };
  const edit = (n: Note) => setDraft(n);
  const imported = (f?: File) => {
    if (!f) return;
    f.text().then((t) => {
      try {
        const d = JSON.parse(t);
        const list = Array.isArray(d) ? d : d.notes;
        if (!Array.isArray(list)) throw Error();
        setNotes(list);
        alert("Đã nhập Notebook.");
      } catch {
        alert("Tệp Notebook không hợp lệ.");
      }
    });
  };
  return (
    <section className="section page-head notebook-page">
      <span className="eyebrow">DIGITAL ENGINEERING NOTEBOOK</span>
      <h1>Bằng chứng cho hành trình kỹ thuật</h1>
      <div className="notebook-purpose">
        <BookOpen />
        <div>
          <b>Notebook kết nối EDP với phần phỏng vấn kỹ thuật</b>
          <p>
            Ghi đủ vấn đề, nghiên cứu, ý tưởng, quyết định, thử nghiệm và cải
            tiến để em có thể trả lời rõ: nhóm đã làm gì, học được gì, bằng
            chứng nào hỗ trợ quyết định và bước tiếp theo là gì.
          </p>
        </div>
      </div>
      <section className="notebook-reference-library">
        <div className="notebook-reference-heading">
          <span>TÀI LIỆU THAM KHẢO</span>
          <h2>Học từ những Engineering Notebook thực tế</h2>
          <p>
            Xem cách các đội ghi lại quá trình thiết kế, sau đó tham khảo mẫu 8
            trang để xây dựng Notebook của chính đội mình.
          </p>
        </div>
        <div className="notebook-reference-grid">
          <article className="notebook-reference-card featured-notebooks">
            <img
              src="./resources/session-3-top-notebooks-qr.png"
              alt="Mã QR mở ba Engineering Notebook tham khảo mùa giải 2025–2026"
            />
            <div>
              <small>MÙA GIẢI 2025–2026</small>
              <h3>3 Engineering Notebook tiêu biểu</h3>
              <p>
                Tham khảo Notebook của 50922T LSTS MAKO MANIACS, 50922S LSTS
                VERTEX và 27908V LSTS SINGULARITY.
              </p>
              <a
                href="https://drive.google.com/drive/folders/1ZSE-JEkYbCspUL4hNDP3JcuVaR-gENe_?usp=sharing"
                target="_blank"
                rel="noreferrer"
              >
                Mở thư mục Notebook <ExternalLink />
              </a>
            </div>
          </article>
          <article className="notebook-reference-card sample-notebook">
            <div className="pdf-badge">PDF</div>
            <div>
              <small>MÙA GIẢI 2026–2027</small>
              <h3>Engineering Notebook mẫu – 8 trang</h3>
              <p>
                Ví dụ ngắn gọn giúp học sinh tham khảo cấu trúc, cách trình bày
                và ghi chép quá trình thiết kế cho V5RC Override.
              </p>
              <div className="notebook-reference-buttons">
                <a
                  href="./resources/Engineering_Notebook_Override_Example_A4.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Xem PDF <ExternalLink />
                </a>
                <a
                  className="download"
                  href="./resources/Engineering_Notebook_Override_Example_A4.pdf"
                  download
                >
                  <Download /> Tải PDF
                </a>
              </div>
            </div>
          </article>
        </div>
        <details className="notebook-team-achievements">
          <summary>
            <span>
              <b>Thành tích của các đội có Notebook tham khảo</b>
              <small>Engineering Notebook các team LSTS tham gia VEX Worlds 2026</small>
            </span>
            <span className="details-hint">Xem thành tích</span>
          </summary>
          <div className="notebook-achievement-grid">
            <article>
              <span>50922T</span>
              <h3>LSTS MAKO MANIACS</h3>
              <p>Tham gia VEX Worlds 2024, 2025, 2026</p>
              <ul>
                <li>Excellence Award, Robot Skills Champion, Highest Autonomous Skills và Tournament Champion HS — Giải Miền Nam 2026</li>
                <li>Design Award HS — Giải Vô địch Quốc gia 2026</li>
                <li>Design Award HS — Giải Taiwan PAS-VEX Signature 2026</li>
                <li>Think Award HS — Giải SSIS New Year’s Mayhem Signature 2026</li>
              </ul>
            </article>
            <article>
              <span>50922S</span>
              <h3>LSTS VERTEX</h3>
              <p>Tham gia VEX Worlds 2026</p>
              <ul>
                <li>Judges Award HS — Giải Miền Nam 2026</li>
                <li>Create Award HS — Giải Vô địch Quốc gia 2026</li>
              </ul>
            </article>
            <article>
              <span>27908V</span>
              <h3>LSTS SINGULARITY</h3>
              <p>Tham gia VEX Worlds 2025, 2026</p>
              <ul>
                <li>Excellence Award MS — Giải Miền Nam 2026</li>
                <li>Design Award và Sportsmanship MS — Giải Vô địch Quốc gia 2026</li>
                <li>Design Award MS — VEX World Championship 2026</li>
              </ul>
            </article>
          </div>
          <p className="achievement-purpose">
            Thành tích được giới thiệu để cung cấp bối cảnh về kinh nghiệm của
            các đội; giá trị quan trọng nhất vẫn là cách các đội ghi lại tư duy,
            bằng chứng thử nghiệm và quá trình cải tiến trong Notebook.
          </p>
        </details>
      </section>
      <div className="notebook-actions">
        <button
          onClick={() =>
            downloadJson({ version: 1, notes }, "engineering-notebook.json")
          }
        >
          <Download /> Xuất JSON
        </button>
        <button onClick={() => file.current?.click()}>
          <Upload /> Nhập JSON
        </button>
        <button onClick={() => window.print()}>
          <BookOpen /> In / Lưu PDF
        </button>
        <input
          hidden
          ref={file}
          type="file"
          accept="application/json"
          onChange={(e) => imported(e.target.files?.[0])}
        />
      </div>
      <div className="notebook-layout">
        <form
          className="entry-form"
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <div className="form-head">
            <span>
              ENTRY · MODULE {draft.module.toString().padStart(2, "0")}
            </span>
            <select
              value={draft.module}
              onChange={(e) => setDraft({ ...draft, module: +e.target.value })}
            >
              {modules.map((m) => (
                <option value={m.id} key={m.id}>
                  Module {m.id}: {m.verb}
                </option>
              ))}
            </select>
          </div>
          <label>
            Tiêu đề
            <input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="Ví dụ: Thử nghiệm tỷ số truyền v2"
            />
          </label>
          <div className="two">
            <label>
              Ngày
              <input
                type="date"
                value={draft.date}
                onChange={(e) => setDraft({ ...draft, date: e.target.value })}
              />
            </label>
            <label>
              Thành viên
              <input
                value={draft.members}
                onChange={(e) =>
                  setDraft({ ...draft, members: e.target.value })
                }
              />
            </label>
          </div>
          <label>
            Vấn đề cần giải quyết
            <textarea
              value={draft.problem}
              onChange={(e) => setDraft({ ...draft, problem: e.target.value })}
            />
          </label>
          <label>
            Criteria & Constraints
            <textarea
              value={draft.criteria}
              onChange={(e) => setDraft({ ...draft, criteria: e.target.value })}
            />
          </label>
          <label>
            Ý tưởng và phương án đã cân nhắc
            <textarea
              value={draft.ideas}
              onChange={(e) => setDraft({ ...draft, ideas: e.target.value })}
            />
          </label>
          <label>
            Quyết định và lý do
            <textarea
              value={draft.decision}
              onChange={(e) => setDraft({ ...draft, decision: e.target.value })}
            />
          </label>
          <label>
            Loại bằng chứng
            <select
              value={draft.evidenceType}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  evidenceType: e.target.value as Note["evidenceType"],
                })
              }
            >
              <option>Thực nghiệm</option>
              <option>Mô phỏng</option>
              <option>Dự đoán</option>
            </select>
          </label>
          <label>
            Dữ liệu / quan sát
            <textarea
              value={draft.testData}
              onChange={(e) => setDraft({ ...draft, testData: e.target.value })}
            />
          </label>
          <label>
            Lỗi hoặc thất bại đáng học hỏi
            <textarea
              value={draft.failure}
              onChange={(e) => setDraft({ ...draft, failure: e.target.value })}
            />
          </label>
          <label>
            Cải tiến đã thực hiện
            <textarea
              value={draft.improvement}
              onChange={(e) =>
                setDraft({ ...draft, improvement: e.target.value })
              }
            />
          </label>
          <label>
            Kế hoạch tiếp theo
            <textarea
              value={draft.next}
              onChange={(e) => setDraft({ ...draft, next: e.target.value })}
            />
          </label>
          <label>
            Phản tư cá nhân
            <textarea
              value={draft.reflection}
              onChange={(e) =>
                setDraft({ ...draft, reflection: e.target.value })
              }
            />
          </label>
          <button className="primary" type="submit">
            <Save /> Lưu Entry · +50 XP
          </button>
        </form>
        <aside className="entry-list">
          <input
            className="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm trong Notebook..."
          />
          <div className="entry-count">
            <b>{notes.length}</b> entries
          </div>
          {notes
            .filter((n) =>
              JSON.stringify(n).toLowerCase().includes(query.toLowerCase()),
            )
            .map((n) => (
              <article key={n.id}>
                <small>
                  MODULE {n.module} · {n.date} · {n.evidenceType}
                </small>
                <h3>{n.title}</h3>
                <p>{n.problem || "Chưa mô tả vấn đề."}</p>
                <button onClick={() => edit(n)}>Chỉnh sửa</button>
                <button
                  className="danger"
                  onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}
                >
                  Xóa
                </button>
              </article>
            ))}
        </aside>
      </div>
    </section>
  );
}
function Resources() {
  return (
    <section className="section page-head">
      <span className="eyebrow">VERIFIED RESOURCES</span>
      <h1>Tài nguyên chính thức</h1>
      <p>
        Luật và tài liệu theo mùa có thể thay đổi. Luôn mở phiên bản mới nhất
        trước khi quyết định chiến thuật hoặc kiểm tra robot.
      </p>
      <div className="resource-grid">
        {officialSources.map((s, i) => (
          <a href={s.url} target="_blank" rel="noreferrer" key={s.url}>
            <span>0{i + 1}</span>
            <div>
              <h2>{s.title}</h2>
              <p>{s.note}</p>
            </div>
            <ExternalLink />
          </a>
        ))}
      </div>
      <div className="source-note">
        <b>Nguyên tắc kiểm chứng</b>
        <p>
          Khi có mâu thuẫn, ưu tiên Game Manual tiếng Anh mới nhất, sau đó là
          Q&A chính thức của mùa giải. Không áp dụng luật hoặc diễn giải từ mùa
          trước.
        </p>
      </div>
    </section>
  );
}
function Teacher({ go }: Ctx) {
  const [module, setModule] = useState(1),
    [seconds, setSeconds] = useState(300),
    [running, setRunning] = useState(false),
    [showHint, setShowHint] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [running]);
  const m = modules[module - 1];
  return (
    <section className="teacher-page">
      <div className="teacher-top">
        <span className="eyebrow">TEACHER MODE</span>
        <select value={module} onChange={(e) => setModule(+e.target.value)}>
          {modules.map((x) => (
            <option value={x.id} key={x.id}>
              Mission {x.id}: {x.verb}
            </option>
          ))}
        </select>
        <button onClick={() => document.documentElement.requestFullscreen?.()}>
          <Presentation /> Toàn màn hình
        </button>
      </div>
      <div
        className="teacher-stage"
        style={{ "--accent": m.color } as React.CSSProperties}
      >
        <small>WARM-UP QUESTION</small>
        <h1>{m.mission}</h1>
        <p>
          {showHint
            ? m.explore[0]
            : "Hãy dự đoán trước khi xem gợi ý. Giải thích bằng một nguyên lý hoặc dữ liệu."}
        </p>
        <div className="teacher-controls">
          <button onClick={() => setShowHint(!showHint)}>
            {showHint ? "Ẩn gợi ý" : "Hiện gợi ý"}
          </button>
          <button onClick={() => go("lab")}>Mở Interactive Lab</button>
        </div>
      </div>
      <div className="teacher-bottom">
        <div className="timer">
          <span>
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:
            {String(seconds % 60).padStart(2, "0")}
          </span>
          <button onClick={() => setRunning(!running)}>
            {running ? "Tạm dừng" : "Bắt đầu"}
          </button>
          <button
            onClick={() => {
              setSeconds(300);
              setRunning(false);
            }}
          >
            Đặt lại
          </button>
        </div>
        <article>
          <h2>Kịch bản 90 phút</h2>
          <ol>
            <li>0–10’: Khởi động và dự đoán</li>
            <li>10–30’: Khám phá có hướng dẫn</li>
            <li>30–55’: Interactive Lab</li>
            <li>55–80’: Engineering Challenge trong breakout rooms</li>
            <li>80–90’: Chia sẻ, Notebook và Exit Ticket</li>
          </ol>
        </article>
        <article>
          <h2>Câu hỏi phản biện</h2>
          <ul>
            <li>Bằng chứng nào hỗ trợ quyết định này?</li>
            <li>Giả định nào dễ sai nhất?</li>
            <li>Đánh đổi kỹ thuật quan trọng là gì?</li>
            <li>Bạn sẽ thay đổi một biến nào trong vòng thử tiếp theo?</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
export default App;
