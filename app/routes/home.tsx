import  { places } from "./data/Place";
import HomePage from "./components/Home";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4 text-center">Top 5 Tourist Destinations In 2023👏</h1>
      <h2 className="text-3xl font-bold mb-4 text-center">Welcome to Tourist Destinations</h2>
      <p className="mb-6 font-bold text-center">Explore the top tourist destinations around the world!</p>

    <div className="min-h-screen py-10 px-10 mx-auto">
      <div className="grid lg:grid-cols-5">
        
    
    {places.map(Place => {
      return (
        <HomePage places={Place} />
      );
    })}
        </div>
      </div>
    </div>
  );
}

