import Part from './Part';
import type { CoursePart } from '../App';

interface ContentProps {
  courseParts: CoursePart[];
}

const Content = ({ courseParts }: ContentProps) => {
  return courseParts.map(course => (
    <p key={course.name}>
      <Part part={course} />
    </p>
  ));
};

export default Content;
