function Profile() {
  const members = [
    { name: "Nganji", img: "/1.jpg" },
    { name: "Lydia", img: "/2.jpg" },
    { name: "Kagango", img: "/3.heic" },
  ];

  return (
    <div className="min-h-screen bg-pink-100 p-10 transition-all duration-500">
      <h1 className="text-3xl font-bold mb-8 text-center tracking-wide">
        Our Group Members
      </h1>

      <div className="grid grid-cols-3 gap-6">
        {members.map((member, index) => (
          <div 
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg text-center
                       hover:shadow-2xl hover:-translate-y-2 hover:scale-105
                       transition-all duration-500 ease-in-out cursor-pointer"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4
                         border-4 border-pink-400
                         hover:scale-110 transition-transform duration-500"
            />
            <h2 className="text-xl font-semibold tracking-wide">
              {member.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;