"use client";
import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  Menu,
  X,
  Gauge,
  Timer,
  Armchair,
  Settings,
  Fuel,
  MessageCircle,
  ChevronDown,
  Check,
} from "lucide-react";
import BlurText from "../bits/BlurText";
import ScrollReveal from "../bits/ScrollReveal";
import CountUp from "../bits/CountUp";
const fb = "https://www.facebook.com/mottomikke";
const cars = [
  [27, "Mercedes-AMG GT", "GT R Coupé", 577, "3.6", 318, 2, 1425000],
  [48, "BMW 7 Series", "740i Sedan", 335, "5.5", 250, 5, 695000],
  [13, "Mercedes-AMG GT", "GT S Coupé", 503, "3.8", 310, 2, 965000],
  [72, "BMW X5", "xDrive30d", 258, "6.9", 230, 5, 465000],
  [26, "Mercedes-Benz G-Class", "G 500", 422, "5.9", 210, 5, 2450000],
  [21, "Mercedes-AMG S-Class", "S 63 Coupé", 603, "3.5", 250, 4, 1650000],
  [12, "Mercedes-AMG C-Class", "C 43 Coupé", 385, "4.7", 250, 4, 845000],
  [50, "BMW 3 Series", "330i Sedan", 255, "5.8", 250, 5, 710000],
];
const links = [
  ["Home", "home"],
  ["About Us", "about"],
  ["Buy a Car", "cars"],
  ["How It Works", "guide"],
  ["Financing", "finance"],
  ["FAQs", "faq"],
];
const steps = [
  [
    "Find a car that fits",
    "Tell us what you drive today, how much space you need and what you want to spend.",
  ],
  [
    "Check the vehicle",
    "Ask for current photos, mileage and service records. For local stock, arrange a viewing.",
  ],
  [
    "Review the quote",
    "Check the total in pula, including delivery, duties and registration, before you commit.",
  ],
  [
    "Plan your collection",
    "Confirm the arrival date, paperwork and handover location with the dealership.",
  ],
];
const faq = [
  [
    "How do I check if a car is available?",
    "Send the model and trim to Motto Mikke Motors on Facebook. The team can confirm current stock and sourcing options.",
  ],
  [
    "Can I request a specific import?",
    "Share your preferred year, model, mileage and budget so the team can check what is available.",
  ],
  [
    "Can I book a test drive?",
    "For vehicles already in Gaborone, ask the team to confirm a time and meeting point before visiting.",
  ],
  [
    "What does the monthly estimate include?",
    "The calculator includes the amount borrowed and interest at a fixed annual rate. Insurance, fees and any balloon payment are excluded.",
  ],
  [
    "Where are you based?",
    "Motto Mikke Motors is in Gaborone, Botswana. Contact the team for directions and opening hours.",
  ],
];
const money = (n) => "P" + Math.round(n).toLocaleString("en-US");
function Rows({ items }) {
  return items.map(([q, a], i) => (
    <details key={q} open={i === 0}>
      <summary>
        {q}
        <ChevronDown size={19} />
      </summary>
      <p>{a}</p>
    </details>
  ));
}
function Newsletter() {
  const [status, setStatus] = useState("");
  async function subscribe(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("pending");
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "saved" : "error");
    } catch {
      setStatus("error");
    }
  }
  return (
    <aside className="deals">
      <img className="suv" src="/mm.webp" alt="" />
      <div>
        <h2>
          Join our <em>Great Deals</em>
          <br />
          mailing list
        </h2>
        <p>Get new arrivals and monthly offers by email.</p>
        <form onSubmit={subscribe}>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            aria-label="Email address"
            placeholder="Enter your email"
            onChange={() => setStatus("")}
            disabled={status === "pending"}
          />
          <button
            className="btn"
            disabled={status === "pending" || status === "saved"}
          >
            {status === "saved"
              ? "Saved"
              : status === "pending"
                ? "Saving…"
                : "Subscribe"}
          </button>
        </form>
        <small role="status">
          {status === "saved"
            ? "Your email has been added to the list."
            : status === "error"
              ? "Couldn’t save your email. Please try again."
              : "Subscribe for occasional emails from Motto Mikke Motors."}
        </small>
      </div>
      <img className="rep" src="/biz.webp" alt="" />
    </aside>
  );
}
function Finance({ ask, price, setPrice }) {
  const [deposit, D] = useState(50000),
    [term, T] = useState(60),
    [rate, R] = useState(9);
  const principal = Math.max(0, price - deposit),
    r = rate / 1200,
    payment = r ? (principal * r) / (1 - (1 + r) ** -term) : principal / term;
  return (
    <section id="finance">
      <div className="wrap split">
        <div className="calc">
          <h2>Plan your payments</h2>
          <p>Adjust the loan details to estimate your monthly cost in pula.</p>
          {[
            ["Car price (P)", price, setPrice],
            ["Deposit (P)", deposit, D],
          ].map(([label, value, set]) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min="0"
                value={value}
                onChange={(e) =>
                  set(
                    e.target.value === ""
                      ? ""
                      : Math.min(1e9, Math.max(0, +e.target.value)),
                  )
                }
              />
            </label>
          ))}
          <label>
            Loan term
            <select value={term} onChange={(e) => T(+e.target.value)}>
              {[12, 24, 36, 48, 60, 72, 84].map((m) => (
                <option key={m} value={m}>
                  {m} months
                </option>
              ))}
            </select>
          </label>
          <label>
            Annual interest rate <b>{rate}%</b>
            <input
              type="range"
              min="0"
              max="25"
              step=".25"
              value={rate}
              onChange={(e) => R(+e.target.value)}
            />
          </label>
        </div>
        <div className="result">
          <h3>Estimated monthly payment</h3>
          {+deposit > +price || !+price ? (
            <p>Enter a positive price and a deposit up to that price.</p>
          ) : (
            <div aria-live="polite">
              <strong>{money(payment)}</strong>
              <span> / month</span>
              <div className="meter" aria-hidden="true">
                <i
                  style={{
                    width:
                      (payment ? (100 * principal) / (payment * term) : 0) +
                      "%",
                  }}
                />
              </div>
              {[
                ["Amount borrowed", principal],
                ["Total interest", payment * term - principal],
                ["Total including deposit", payment * term + +deposit],
              ].map(([l, v]) => (
                <p key={l}>
                  {l}
                  <b>{money(v)}</b>
                </p>
              ))}
            </div>
          )}
          <small>
            Estimate only. Insurance, registration and lender fees are excluded.
          </small>
          <button className="btn" onClick={() => ask("Financing enquiry")}>
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
  );
}
export default function Page() {
  const [index, I] = useState(0),
    [menu, M] = useState(false),
    [active, A] = useState("cars"),
    [tab, B] = useState(0),
    [price, P] = useState(465000),
    [topic, Q] = useState(""),
    [copy, C] = useState(false),
    [story, S] = useState(0);
  const dialog = useRef(),
    message = useRef();
  function ask(t) {
    C(false);
    Q(t);
    dialog.current.showModal();
  }
  const car = cars[index],
    name = (c) => c[1] + " " + (c[1].endsWith(" GT") ? c[2].slice(3) : c[2]);
  const specs = [
    [Settings, car[3] + " HP", "Max power"],
    [Timer, car[4] + " sec", "0–100 km/h"],
    [Gauge, car[5] + " km/h", "Top speed"],
    [Armchair, car[6] + " seats", "Seating"],
  ];
  const stories = [
    [
      "City driving",
      "For a daily commute, compare fuel use, parking space and the cost of routine servicing. A shorter car can make tight turns and crowded car parks easier.",
      "1492144534655-ae79c964c9d7",
    ],
    [
      "Weekend drives",
      "Look beyond peak power. Try the seats, listen for road noise and check how much luggage fits before choosing a coupé.",
      "1503376780353-7e6692767b70",
    ],
    [
      "Family trips",
      "Take the family along to a viewing. Check rear legroom, child seat anchors and boot space with every seat in use.",
      "1549317661-bd32c8ce0db2",
    ],
  ];
  return (
    <main id="home">
      <header>
        <div className="wrap bar">
          <a href="#home">
            <img className="logo" src="/logo.png" alt="Motto Mikke Motors" />
          </a>
          <nav className={menu ? "open" : ""}>
            {links.map(([label, id]) => (
              <a
                key={id}
                href={"#" + id}
                className={active === id ? "active" : ""}
                onClick={() => {
                  A(id);
                  M(false);
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <button className="btn" onClick={() => ask("Vehicle quote")}>
            Get a Quote
          </button>
          <button
            className="toggle"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => M(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="hero wrap">
        <h1>
          {["New and Used Cars", "Imported for You"].map((t) => (
            <BlurText
              key={t}
              text={t}
              delay={45}
              distance={10}
              stepDuration={0.23}
            />
          ))}
        </h1>
        <p>Ready to hit the road? Book a test drive in Gaborone.</p>
        <button
          className="btn dark"
          onClick={() => ask("Test drive for " + name(car))}
        >
          Book a Test Drive <ArrowRight size={20} />
        </button>
        <div className="stage">
          {[-1, 0, 1].map((d) => {
            let i = (index + d + 3) % 3,
              c = cars[i];
            return (
              <button
                key={i}
                className={d ? "side" : "center"}
                aria-label={(d ? "Show " : "Enquire about ") + name(c)}
                onClick={() => (d ? I(i) : ask(name(c)))}
              >
                <img src={"/" + c[0] + ".webp"} alt={name(c)} />
              </button>
            );
          })}
        </div>
        <div className="specs" aria-live="polite">
          <h2>
            {car[1]}
            <br />
            {car[2]}
          </h2>
          {specs.map(([Icon, v, l]) => (
            <div key={l}>
              <Icon strokeWidth={1.5} />
              <span>
                <strong>{v}</strong>
                {l}
              </span>
            </div>
          ))}
        </div>
      </div>
      <section id="about">
        <div className="wrap intro">
          <img
            src="/1492144534655-ae79c964c9d7.jpg"
            alt="Front view of a sports car"
            loading="lazy"
          />
          <div>
            <ScrollReveal baseRotation={0} baseOpacity={0.8} blurStrength={1}>
              Why choose Motto Mikke Motors?
            </ScrollReveal>
            <p>
              Our Gaborone team helps you compare new and used imports, from the
              first shortlist to collection.
            </p>
            <dl>
              {[
                [
                  "Vehicle search",
                  "Tell us your budget, preferred model and mileage.",
                ],
                [
                  "Import costs",
                  "Ask for a quote covering the car, shipping and duties.",
                ],
                [
                  "Local support",
                  "Arrange a viewing or collection in Gaborone.",
                ],
              ].map(([title, detail]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <button onClick={() => ask("Help finding a car")}>
              Talk to our team <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
      <section id="cars" className="wrap">
        <h2>Find your next car</h2>
        <p>
          Sample vehicles and prices in pula. Ask us for current availability.
        </p>
        <div className="tabs">
          {["Used Cars", "New Cars"].map((l, i) => (
            <button key={l} aria-pressed={tab === i} onClick={() => B(i)}>
              {l}
            </button>
          ))}
        </div>
        <div className="grid">
          {cars.slice(tab * 4, tab * 4 + 4).map((c) => (
            <article key={c[0]}>
              <div className="line">
                <div>
                  <small>{c[2]}</small>
                  <h3>{c[1]}</h3>
                </div>
                <strong>
                  P<CountUp to={c[7]} separator="," duration={0.65} />
                </strong>
              </div>
              <img loading="lazy" src={"/" + c[0] + ".webp"} alt={name(c)} />
              <div className="line meta">
                <span>
                  <Fuel />
                  {c[0] === 72 ? "Diesel" : "Petrol"}
                </span>
                <span>
                  <Settings />
                  Auto
                </span>
                <span>
                  <Gauge />
                  {c[3]} HP
                </span>
                <span>
                  <Armchair />
                  {c[6]} seats
                </span>
              </div>
              <a href="#finance" onClick={() => P(c[7])}>
                Calculate payments <ArrowRight size={16} />
              </a>
              <button
                className="btn"
                onClick={() => ask("Quote for " + name(c))}
              >
                Get a Quote
              </button>
            </article>
          ))}
        </div>
      </section>
      <section id="guide">
        <div className="wrap split">
          <div>
            <h2>From your first search to your first drive</h2>
            <Rows items={steps} />
          </div>
          <div className="collage">
            <img
              src="/1503376780353-7e6692767b70.jpg"
              alt="Sports car on the road"
            />
            <img src="/1552519507-da3b142c6e3d.jpg" alt="Sports car" />
            <img src="/27.webp" alt="Mercedes-AMG GT" />
          </div>
        </div>
      </section>
      <Finance ask={ask} price={price} setPrice={P} />
      <section>
        <div className="wrap">
          <h2>What fits your lifestyle?</h2>
          <div className="split story">
            <div aria-live="polite">
              <h3>{stories[story][0]}</h3>
              <p>{stories[story][1]}</p>
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  aria-label={d < 0 ? "Previous tip" : "Next tip"}
                  onClick={() => S((story + d + 3) % 3)}
                >
                  {d < 0 ? <ArrowLeft /> : <ArrowRight />}
                </button>
              ))}
            </div>
            <img src={"/" + stories[story][2] + ".jpg"} alt="" />
          </div>
        </div>
      </section>
      <section id="faq">
        <h2>Frequently asked questions</h2>
        <div className="questions">
          <Rows items={faq} />
        </div>
        <button
          className="btn dark"
          onClick={() => ask("Question about imports")}
        >
          Ask a Question <MessageCircle size={18} />
        </button>
      </section>
      <Newsletter />
      <footer>
        <div className="wrap">
          <div className="columns">
            <div>
              <img className="logo" src="/logo.png" alt="Motto Mikke Motors" />
              <p>New and used vehicle imports in Gaborone, Botswana.</p>
            </div>
            <div>
              <strong>Explore</strong>
              <a href="#home">Home</a>
              <a href="#about">About us</a>
              <a href="#cars">Buy a car</a>
            </div>
            <div>
              <strong>Services</strong>
              <button onClick={() => ask("Vehicle quote")}>Get a quote</button>
              <button onClick={() => ask("Test drive")}>
                Book a test drive
              </button>
              <a href="#finance">Financing</a>
            </div>
            <div>
              <strong>Buying guide</strong>
              <a href="#guide">How it works</a>
              <a href="#faq">FAQs</a>
            </div>
            <div>
              <strong>Contact details</strong>Gaborone, Botswana
              <a href={fb}>Facebook</a>
              <a href="https://m.me/mottomikke">Messenger</a>
            </div>
          </div>
          <div className="copyright">
            © Motto Mikke Motors. All rights reserved.
            <a href="#home" aria-label="Back to top">
              <ArrowUp size={20} />
            </a>
          </div>
        </div>
      </footer>
      <dialog ref={dialog} aria-labelledby="title">
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <h3 id="title">{topic}</h3>
        <p>
          Copy your message, then paste it into Messenger to contact Motto Mikke
          Motors.
        </p>
        <textarea
          ref={message}
          key={topic}
          defaultValue={
            "Hello Motto Mikke Motors, I’m interested in the following request.\n" +
            topic +
            "\nCould you share more details?"
          }
          onChange={() => C(false)}
        />
        <button
          className="btn dark"
          onClick={async () => {
            message.current.select();
            try {
              await navigator.clipboard.writeText(message.current.value);
              C(true);
            } catch {
              C(document.execCommand("copy"));
            }
          }}
        >
          {copy ? (
            <>
              <Check />
              Copied
            </>
          ) : (
            "Copy message"
          )}
        </button>{" "}
        <a
          className="btn"
          href="https://m.me/mottomikke"
          target="_blank"
          rel="noreferrer"
        >
          Open Messenger
        </a>
      </dialog>
    </main>
  );
}
