import Image from "next/image";

export default function ProductDetail({ product }) {
  const { title, description, author, image } = product.fields;

  return (
    <article className="detail">
      <h2>{title}</h2>
      <p className="muted">By {author}</p>

      {image?.fields?.file?.url && (
        <Image
          src={`https:${image.fields.file.url}`}
          alt={title}
          width={800}
          height={500}
          style={{ width: "100%", height: "auto", borderRadius: "10px", marginBottom: "20px" }}
        />
      )}

      {/* Convert new lines to paragraphs */}
      {description.split("\n").map((line, index) => (
        <p key={index} style={{ marginBottom: "10px", lineHeight: "1.6" }}>
          {line}
        </p>
      ))}
    </article>
  );
}
