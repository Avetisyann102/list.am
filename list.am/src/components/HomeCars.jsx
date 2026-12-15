export default function HomeCars({ url, title, description }) {
  return (
    <div className="">
      <img src={url} alt={title} className="w-full h-40 object-contain" />
      <h1 className="font-bold text-lg">{title}</h1>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}