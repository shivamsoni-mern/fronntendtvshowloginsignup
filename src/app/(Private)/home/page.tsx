
import { HomePage } from "@/components/Home";
import { getAllShows } from "@/services/tvShowService";

// export default async function Home() {
//   const data = await getAllShows();

//   return <HomePage data={data.slice(0, 20) || null} />;
// }

const Home = async ()=>{
  const data = await getAllShows();
  return <HomePage response={data.slice(0, 20) || null} />;
}
export default Home