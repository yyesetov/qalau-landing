import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "50px",minHeight:"80vh" }}>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
        <h1>Страница не найдена</h1>
        <p>К сожалению, запрашиваемая страница не существует.</p>
        <Link href="/" >
          <button className="button">На главную</button>
        </Link>
      </div>
      
    </div>
  );
}
  