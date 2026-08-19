// import { Button } from "@/components/ui/button";
import Link from "next/link";
const Home = () => {
  return(
    <div className="min-h-screen ">
      Click {" "} <Link href="/documents/123" className="text-blue-600 underline">here</Link> {" "} to go to document id
    </div>
  );
}
export default Home;