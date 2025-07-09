'use client';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function NotFound() {
 
  const router = useRouter();
  const pathname = usePathname();


  if(pathname === '/'){
    router.push("/");
    return;
  }

  return (
    <div style={{ textAlign: "center", padding: "50px",minHeight:"80vh" }}>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column"}}>
        <h1>Страница не найдена</h1>
        <p>К сожалению, запрашиваемая страница не существует.</p>
        {pathname}
        <Link href="/" >
          <button className="button">На главную</button>
        </Link>
      </div>
      
    </div>
  );
}
  