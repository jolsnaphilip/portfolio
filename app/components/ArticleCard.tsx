interface ArticleCardProps {
  title: string;
  description: string;
}

export default function ArticleCard({
  title,
  description,
}: ArticleCardProps) {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-80">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 text-gray-600">{description}</p>

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        View More
      </button>
    </div>
  );
}