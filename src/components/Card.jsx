import React from "react";

const Card = () => {
  const data = [
    {
      title: "Sunset Beach",
      discripetion:
        "A peaceful beach known for its golden sunsets and calm waves.",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",

      instock: true,
    },
    {
      title: "Mountain View",
      discripetion:
        "Snow-covered mountains with fresh air and breathtaking views.",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",

      instock: false,
    },
    {
      title: "City Lights",
      discripetion: "A vibrant city skyline glowing with lights at night.",
      img: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",
    },
    {
      title: "Forest Path",
      discripetion:
        "A quiet path through dense green forest, perfect for walks.",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      instock: true,
    },
  ];

  return (
    <div className=" bg-zinck-400 h-screen w-full ">
      <div className="flex  justify-center  items-center w-full h-screen ">
        {data.map(function (elem, idx) {
          return (
            <div className="card  h-fit  w-53 bg-zinck-300  rounded-lg shadow-lg p-4 m-4">
              <div className="h-40 w-full overflow-hidden rounded-md mb-1">
                <img
                  className="h-full w-full object-cover"
                  src={elem.img}
                  alt=""
                />
              </div>

              <div className="font-bold text-2xl">{elem.title}</div>

              <div className="text-xs my-2 text-gray-800 mb-2">
                {elem.discripetion}
              </div>

              <button
                className={` px-4 py-2 mt-1 ${elem.instock ? "bg-blue-600" : "bg-red-500"} text-white rounded  `}
              >
                {elem.instock ? "instock" : "out of stock"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Card;
