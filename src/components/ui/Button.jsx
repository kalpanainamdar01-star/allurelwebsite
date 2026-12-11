export default function Button({ href, variant = "solid", children, ...rest }) {
  return (
    <a href={href} className={`btn ${variant === "solid" ? "f" : ""}`} {...rest}>
      {children}
    </a>
  );
}
