export default function HomePage({places} : {places: any}) {
    return (<div className="p-4">
        
        
            
                <div key={places.Code} className="border rounded-lg overflow-hidden shadow-lg">
                    <img src={places.Cover} 
                    alt={places.Name} 
                    className="w-full h-48 object-cover"/>
                    <div className="p-4">
                        <h3 className="text-xl font-semibold mb-2">{places.Name}</h3>
                        <p className="text-gray-600 mb-2">{places.Description}</p>
                        <p className="text-sm text-gray-500">Author: {places.Author}</p>
                        <p className="text-sm text-gray-500">Source: {places.Source}</p>
                        <p className="text-sm text-gray-500 ">Location: {places.Location}</p>
                        <p className="text-sm text-gray-500">Rating: {places.Rating} ล้านคน</p>
                        <p className="font-semibold">Top 5: { places.Top5 ? "❤️‍🔥" : "💔"}</p>

                    </div>
                </div>
            
    
    
    
    </div>
    );
}
