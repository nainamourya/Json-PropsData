const Cards = (props) => {
  return (
    <div className="flex flex-col gap-2 p-5 bg-white shadow-md rounded-xl w-[280px] items-center mt-10">
      <img
        className="w-28 h-28 rounded-full object-cover mb-3"
        src={props.photo}
        alt="profile"
      />

      <h1 className="text-xl font-semibold text-gray-800">{props.username}</h1>

      <p className="text-gray-600 text-sm">{props.profession}</p>

      <p className="text-gray-700">
        Age: <span className="font-medium">{props.age}</span>
      </p>

      <p className="text-gray-700">
        City: <span className="font-medium">{props.city}</span>
      </p>

      <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full text-center">
        ADD FRIEND
      </button>
    </div>
  );
};

export default Cards;
