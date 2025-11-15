import Image from "next/image";

export default function ProductCard({ product }) {
  const { title, description, author, image } = product.fields;
  const id = product.sys.id;

  return (
    <a className="card" href={`/products/${id}`}>
      {image?.fields?.file?.url && (
        <Image
          src={`https:${image.fields.file.url}`}
          alt={title}
          width={400}
          height={250}
          style={{ width: "100%", height: "auto" }}
        />
      )}
      <div className="card-body">
        <h4>{title}</h4>
        <p className="muted">By {author}</p>
        <p>{description?.slice(0, 100)}{description && description.length > 100 ? "…" : ""}</p>
      </div>
    </a>
  );
}
