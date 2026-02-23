function Card({ children, className = '' }) {
  return (
    <article
      className={`rounded-2xl bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl ${className}`}
    >
      {children}
    </article>
  )
}

export default Card
