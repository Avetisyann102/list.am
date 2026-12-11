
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

  const offers = [
    { title: "Ձեր անվտանգությունը", emoji: "🔐", color: "from-pink-200 to-orange-100" },
    { title: "Նոր հնարավորություններ", emoji: "💎", color: "from-green-200 to-cyan-100" },
    { title: "Գրքի աշխարհը", emoji: "📚", color: "from-blue-200 to-indigo-100" },
    { title: "Ինչպես վաճառել List.am-ում", emoji: "🎧", color: "from-orange-200 to-yellow-100" },
    { title: "Զարգացրեք ձեր բիզնեսը", emoji: "🚀", color: "from-purple-200 to-pink-100" },
    { title: "Ուրիշ էջեր ուսումնասիրեք", emoji: "🏡", color: "from-cyan-200 to-blue-100" },
  ];

  return (
    <main className="min-h-screen bg-[#f7f8fa] px-4 py-6">
      <div className="mx-auto max-w-[1140px]">

        {/* Բաժիններ */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <div
              key={category.title}
              className="group flex h-[120px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl bg-[#f0f0f0] p-3 transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-md"
            >
              <h2 className="text-sm font-semibold text-gray-800">
                {category.title}
              </h2>

              <img
                src={category.image}
                alt={category.title}
                className="ml-auto h-[75px] w-[110px] object-contain transition duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Բիզնես էջեր և գովազդ */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_1.1fr]">

          <div>
            <section className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Բիզնես էջեր
                </h2>

                <a
                  href="#"
                  className="text-sm font-semibold text-gray-400 transition hover:text-blue-600"
                >
                  Տեսնել բոլորը →
                </a>
              </div>

              <div className="grid grid-cols-4 gap-3 sm:grid-cols-4">
                {businesses.map((business, index) => (
                  <div
                    key={index}
                    className="flex h-[90px] cursor-pointer items-center justify-center rounded-xl border border-gray-100 bg-white p-2 transition duration-300 hover:-translate-y-1 hover:shadow-md"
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

            {/* Գունավոր քարտեր */}
            <section className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {offers.map((offer) => (
                <div
                  key={offer.title}
                  className={`group flex h-[160px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border-2 border-blue-400 bg-gradient-to-br ${offer.color} p-4 transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
                >
                  <h3 className="text-sm font-bold leading-5 text-gray-800">
                    {offer.title}
                  </h3>

                  <div className="text-right text-5xl transition duration-300 group-hover:scale-110">
                    {offer.emoji}
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Աջ կողմի գովազդ */}
          <aside className="flex min-h-[400px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-[#ffe5a0] p-6 text-center shadow-sm">
            <div className="w-full rounded-xl border-4 border-dashed border-yellow-300 bg-[#fff9e9] p-5">
              <p className="mb-4 text-2xl font-bold text-gray-900">
                Այստեղ կարող է լինել Ձեր
              </p>

              <div className="bg-black px-3 py-2 text-3xl font-black text-white">
                ԳՈՎԱԶԴԸ
              </div>

              <p className="mt-4 text-sm text-gray-700">
                Ձեր բիզնեսը ներկայացրեք հազարավոր մարդկանց։
              </p>

              <div className="mt-5 text-8xl">📢</div>
            </div>

            <button className="mt-5 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
              Տեղադրել գովազդ
            </button>
          </aside>
        </div>

        {/* Ստորին հատված */}
        <section className="mt-10 rounded-2xl bg-gradient-to-r from-[#21152f] to-[#40204e] p-7 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">
              Գնել առաքումով
            </h2>

            <a
              href="#"
              className="rounded-lg bg-white/20 px-5 py-3 text-sm font-semibold transition hover:bg-white/30"
            >
              Տեսնել բոլորը →
            </a>
          </div>

          <p className="mt-3 max-w-xl text-sm text-gray-200">
            Գտեք Ձեզ անհրաժեշտ ապրանքները և կատարեք գնումներ հեշտ ու արագ։
          </p>
        </section>

      </div>
    </main>
  );
}

export default Home;
