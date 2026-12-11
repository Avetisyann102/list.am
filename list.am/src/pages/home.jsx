
function Home() {
  return (
    <div className="flex flex-col items-start justify-center bg-white">
      <div className="flex flex-wrap gap-4 justify-center items-center p-8 bg-white">
        <p className="bg-blue-50 p-6 rounded-lg w-50 min-h-50 hover:bg-blue-100 hover:shadow-md">
          Անշարժ գույք
          <span>
            <img
              src="https://www.list.am/img/redesign/home/tiles/new-year/real-estate.webp"
              alt="Անշարժ գույք"
            />
          </span>
        </p>

        <p className="bg-blue-50 p-6 rounded-lg w-50 min-h-50 hover:bg-blue-100 hover:shadow-md">
          Տրանսպորտ
          <span>
            <img
              src="https://www.list.am/img/redesign/home/tiles/new-year/vehicles.webp"
              alt="Տրանսպորտ"
            />
          </span>
        </p>

        <p className="bg-blue-50 p-6 rounded-lg w-50 min-h-50 hover:bg-blue-100 hover:shadow-md">
          Պահեստամասեր և աքսեսուարներ
          <span>
            <img
              src="https://www.list.am/img/redesign/home/tiles/new-year/autoparts-2.webp"
              alt="Պահեստամասեր և աքսեսուարներ"
            />
          </span>
        </p>

        <p className="bg-blue-50 p-6 rounded-lg w-50 min-h-50 hover:bg-blue-100 hover:shadow-md">
          Էլեկտրոնիկա
          <span>
            <img
              src="https://www.list.am/img/redesign/home/tiles/new-year/electronics-2.webp"
              alt="Էլեկտրոնիկա"
            />
          </span>
        </p>

        <p className="bg-blue-50 p-6 rounded-lg w-50 min-h-50 hover:bg-blue-100 hover:shadow-md">
          Աշխատանք
          <span>
            <img
              src="https://www.list.am/img/redesign/home/tiles/new-year/jobs.webp"
              alt="Աշխատանք"
            />
          </span>
        </p>

        <p className="bg-blue-50 p-6 rounded-lg w-50 min-h-50 hover:bg-blue-100 hover:shadow-md">
          Ծառայություններ
          <span>
            <img
              src="https://www.list.am/img/redesign/home/tiles/new-year/services.webp"
              alt="Ծառայություններ"
            />
          </span>
        </p>
      </div>

      <div className="flex flex-col items-start justify-start bg-white p-6 rounded-lg w-full min-h-96 hover:shadow-md">
        <h1 className="text-2xl font-bold mb-4">
          <a className="text-black hover:text-blue-700" href="#">
            Բիզնես էջեր
          </a>
        </h1>

        <div className="flex flex-wrap w-full gap-4 justify-start items-start p-8 bg-white">
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/27092.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/21214.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/21740.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/23242.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/23652.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/22233.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/18363.jpg" alt="Բիզնես էջ" />
          <img className="w-25 h-25 object-cover rounded" src="https://upa.list.am/24534.jpg" alt="Բիզնես էջ" />
        </div>
      </div>
    </div>
  );
}

export default Home;
