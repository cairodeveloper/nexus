export default function Card({ children, className = '', hover = true, as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={`card-base ${hover ? 'card-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
