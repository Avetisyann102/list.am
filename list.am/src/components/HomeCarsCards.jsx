
import HomeCars from "./HomeCars";

const data = [
  {
    url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600",
    title: "BMW",
    description: "BMW is a German luxury vehicle and motorcycle manufacturer founded in 1916.",
  },
  {
    url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600",
    title: "Mercedes-Benz",
    description: "Mercedes-Benz is a German luxury automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600",
    title: "Audi",
    description: "Audi is a German automobile manufacturer known for luxury vehicles.",
  },
  {
    url: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600",
    title: "Toyota",
    description: "Toyota is a Japanese multinational automotive manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?w=600",
    title: "Honda",
    description: "Honda is a Japanese manufacturer of cars and motorcycles.",
  },
  {
    url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600",
    title: "Ford",
    description: "Ford is an American automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600",
    title: "Chevrolet",
    description: "Chevrolet is an American automobile brand.",
  },
  {
    url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
    title: "Nissan",
    description: "Nissan is a Japanese multinational automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600",
    title: "Volkswagen",
    description: "Volkswagen is a German automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600",
    title: "Hyundai",
    description: "Hyundai is a South Korean automobile manufacturer.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnwIj9qt5uO7WBdNz4Luzot0tm6-kbjDOO6J6AstQZaQ&s=10",
    title: "Porsche",
    description: "Porsche is a German luxury sports car manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600",
    title: "Ferrari",
    description: "Ferrari is an Italian luxury sports car manufacturer.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzq-i45iBTNrLvGthEgS6D4vGzv1y4XtgS5Rcrqb4npQ&s=10",
    title: "Lamborghini",
    description: "Lamborghini is an Italian luxury sports car brand.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3It9V6yMwtrcdFXtDARaaMmUVHeZk1RA-qcwDaxcdVQ&s=10",
    title: "Range Rover",
    description: "Range Rover is a British luxury SUV brand.",
  },
  {
    url: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600",
    title: "Jeep",
    description: "Jeep is an American SUV and off-road vehicle brand.",
  },
  {
    url: "https://images.unsplash.com/photo-1551830820-330a71b99659?w=600",
    title: "Tesla",
    description: "Tesla is an American electric vehicle manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1542362567-b07e54358753?w=600",
    title: "Mazda",
    description: "Mazda is a Japanese automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600",
    title: "Kia",
    description: "Kia is a South Korean automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600",
    title: "Lexus",
    description: "Lexus is the luxury vehicle division of Toyota.",
  },
  {
    url: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=600",
    title: "Volvo",
    description: "Volvo is a Swedish automobile brand.",
  },{
    url: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600",
    title: "BMW",
    description: "BMW is a German luxury vehicle and motorcycle manufacturer founded in 1916.",
  },
  {
    url: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600",
    title: "Mercedes-Benz",
    description: "Mercedes-Benz is a German luxury automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600",
    title: "Audi",
    description: "Audi is a German automobile manufacturer known for luxury vehicles.",
  },
  {
    url: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600",
    title: "Toyota",
    description: "Toyota is a Japanese multinational automotive manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?w=600",
    title: "Honda",
    description: "Honda is a Japanese manufacturer of cars and motorcycles.",
  },
  {
    url: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600",
    title: "Ford",
    description: "Ford is an American automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600",
    title: "Chevrolet",
    description: "Chevrolet is an American automobile brand.",
  },
  {
    url: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600",
    title: "Nissan",
    description: "Nissan is a Japanese multinational automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600",
    title: "Volkswagen",
    description: "Volkswagen is a German automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600",
    title: "Hyundai",
    description: "Hyundai is a South Korean automobile manufacturer.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnwIj9qt5uO7WBdNz4Luzot0tm6-kbjDOO6J6AstQZaQ&s=10",
    title: "Porsche",
    description: "Porsche is a German luxury sports car manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600",
    title: "Ferrari",
    description: "Ferrari is an Italian luxury sports car manufacturer.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzq-i45iBTNrLvGthEgS6D4vGzv1y4XtgS5Rcrqb4npQ&s=10",
    title: "Lamborghini",
    description: "Lamborghini is an Italian luxury sports car brand.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3It9V6yMwtrcdFXtDARaaMmUVHeZk1RA-qcwDaxcdVQ&s=10",
    title: "Range Rover",
    description: "Range Rover is a British luxury SUV brand.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ42fQkqLQP7pH5mEJIVDlZgCYyHRNz3uFCkbZ0_9Wn7A&s",
    title: "Jeep",
    description: "Jeep is an American SUV and off-road vehicle brand.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzW52Dh6SHwmbC6pOb5Rn0hBgjwJuOVYzYTkmhwV9BtQ&s",
    title: "Tesla",
    description: "Tesla is an American electric vehicle manufacturer.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKbN3zNZ5oFSgOMHGKvgKoncCcWmA5JivXIEdK9TzOIA&s=10",
    title: "Mazda",
    description: "Mazda is a Japanese automobile manufacturer.",
  },
  {
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPnBxlRS0UHo0xzhZTnLRO8aXSN8BIduIRcXTmKyetDA&s",
    title: "Kia",
    description: "Kia is a South Korean automobile manufacturer.",
  },
  {
    url: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=600",
    title: "Lexus",
    description: "Lexus is the luxury vehicle division of Toyota.",
  },
  {
    url: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=600",
    title: "Volvo",
    description: "Volvo is a Swedish automobile brand.",
  }
];

export default function HomeCarsCards() {
  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <h1 className="text-2xl font-bold col-span-full">Վազքով մեքենաներ</h1>  
      {data.map((el, i) => (
      <HomeCars
        key={i}
        url={el.url}
        title={el.title}
        description={el.description}
      />
    ))}
    </div>
  );
}
