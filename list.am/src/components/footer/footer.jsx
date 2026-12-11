
function Footer() {
  return (
    <footer className="bg-gray-100 py-4 text-center">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4">
        <p className="text-black">© 2005-2026 List.am</p>

        <div className="flex flex-wrap justify-center gap-6">
          <a className="text-black hover:text-blue-500" href="#">
            Տեղեկանք
          </a>

          <a className="text-black hover:text-blue-500" href="#">
            Հետադարձ կապ
          </a>

          <a className="text-black hover:text-blue-500" href="#">
            Օգտագործման համաձայնագիր
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
