type SectionHeadingProps = {
  number: string
  eyebrow: string
  title: string
  titleId: string
  description: string
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  titleId,
  description,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-heading__number">{number}</p>
      <div className="section-heading__content">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={titleId}>{title}</h2>
        </div>
        <p className="section-heading__description">{description}</p>
      </div>
    </div>
  )
}
