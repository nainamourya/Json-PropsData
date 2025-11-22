import "./App.css";
import Cards from "./Components/Cards.jsx";

function App() {
  const users = [
    {
      name: "Aarav Sharma",
      profession: "Software Engineer",
      city: "Bangalore",
      age: 25,
      photo: "https://randomuser.me/api/portraits/men/11.jpg",
    },
    {
      name: "Naina Mourya",
      profession: "Web Developer",
      city: "Mumbai",
      age: 22,
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rohan Mehta",
      profession: "Graphic Designer",
      city: "Pune",
      age: 28,
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Priya Singh",
      profession: "Digital Marketer",
      city: "Delhi",
      age: 24,
      photo: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      name: "Kartik Verma",
      profession: "UI/UX Designer",
      city: "Hyderabad",
      age: 27,
      photo: "https://randomuser.me/api/portraits/men/58.jpg",
    },
  ];

  return (
    <div className="p-10">
      <div className="flex flex-wrap gap-8 justify-center mt-10">
        {users.map((elem, index) => (
          <Cards
            key={index}
            username={elem.name}
            age={elem.age}
            city={elem.city}
            profession={elem.profession}
            photo={elem.photo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
