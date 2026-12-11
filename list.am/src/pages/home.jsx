
function Home() {
  const categories = [
    {
      title: "Անշարժ գույք",
      image: "https://www.list.am/img/redesign/home/tiles/new-year/real-estate.webp",
    },
    {
      title: "Տրանսպորտ",
      image: "https://www.list.am/img/redesign/home/tiles/new-year/vehicles.webp",
    },
    {
      title: "Պահեստամասեր և աքսեսուարներ",
      image: "https://www.list.am/img/redesign/home/tiles/new-year/autoparts-2.webp",
    },
    {
      title: "Էլեկտրոնիկա",
      image: "https://www.list.am/img/redesign/home/tiles/new-year/electronics-2.webp",
    },
    {
      title: "Աշխատանք",
      image: "https://www.list.am/img/redesign/home/tiles/new-year/jobs.webp",
    },
    {
      title: "Ծառայություններ",
      image: "https://www.list.am/img/redesign/home/tiles/new-year/services.webp",
    },
  ];

  const businesses = [
    "27092.jpg",
    "21214.jpg",
    "21740.jpg",
    "23242.jpg",
    "23652.jpg",
    "22233.jpg",
    "18363.jpg",
    "24534.jpg",
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-800">
          Հայտարարությունների բաժիններ
        </h1>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group flex min-h-40 cursor-pointer items-center justify-between overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <h2 className="max-w-40 text-lg font-semibold text-gray-800 transition group-hover:text-blue-600">
                {category.title}
              </h2>

              <img
                src={category.image}
                alt={category.title}
                className="h-28 w-28 object-contain transition duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        <section className="mt-12 rounded-2xl bg-white p-7 shadow-sm">
          <h2 className="mb-7 text-2xl font-bold text-gray-800">
            Բիզնես էջեր
          </h2>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {businesses.map((business, index) => (
              <div
                key={index}
                className="flex h-32 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-4 transition duration-300 hover:border-blue-200 hover:bg-blue-50 hover:shadow-md"
              >
                <img
                  src={`https://upa.list.am/${business}`}
                  alt="Բիզնես էջ"
                  className="max-h-full max-w-full rounded-lg object-contain"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
