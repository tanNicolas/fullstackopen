import type { CoursePart } from '../App';

interface PartProps {
  part: CoursePart;
}

const Part = ({ part }: PartProps) => {
  switch (part.kind) {
    case 'basic':
      return (
        <>
          <div>
            <b>
              {part.name} {part.exerciseCount}
            </b>
          </div>
          <div>
            <i>{part.description}</i>
          </div>
        </>
      );
    case 'group':
      return (
        <>
          <div>
            <b>
              {part.name} {part.exerciseCount}
            </b>
          </div>
          <div>project exercises {part.groupProjectCount}</div>
        </>
      );
    case 'background':
      return (
        <>
          <div>
            <b>
              {part.name} {part.exerciseCount}
            </b>
          </div>
          <div>
            <i>{part.description}</i>
          </div>
          <div>submit to {part.backgroundMaterial}</div>
        </>
      );
    case 'special':
      return (
        <>
          <div>
            <b>
              {part.name} {part.exerciseCount}
            </b>
          </div>
          <div>
            <i>{part.description}</i>
          </div>
          <div>required skills: {part.requirements.join(', ')}</div>
        </>
      );
  }
};

export default Part;
