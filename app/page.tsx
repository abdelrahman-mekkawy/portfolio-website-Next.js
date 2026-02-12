import Image from "next/image";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: "20px",
        minHeight: "100vh",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="boda"
        style={{
          width: "600px",
          padding: "10px",
          color: "black",
        }}
      >
<h1>
  Hello I'm <span style={{ color: "#5b95e0" }}>Abdelrahman.</span>
</h1>
<div className="write">
        <p>Frontend Developer specializing in React and Next.js</p>
        <p>I build responsive, scalable web applications using modern frontend technologies, with clean, maintainable code and a component-based approach.</p>
        <p>Currently studying Computer Science, with hands-on experience in JavaScript, TypeScript, and familiarity with Angular.</p>
        <p>Passionate about crafting high-quality frontend experiences that deliver real value.​</p>
      </div>
      </div>

      <div className="boda2"
>
        <Image
          src="/1740252839005.jpg"
          alt="my photo"
          width={300}
          height={300}
        />
      </div>
    </div>
  );
}
