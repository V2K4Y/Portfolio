type Props = {
  index: string;
  title: string;
  id: string;
};

export function SectionHeading({ index, title, id }: Props) {
  return (
    <h2 className="section-title" id={id}>
      <span>{index}</span>
      {title}
    </h2>
  );
}
