import Part from './Part'

const Content = ({ parts }) => {

  const total = parts.reduce(
    (accumulator, currentValue) => accumulator + currentValue.exercises, 0
  )

  return (
    <>
      <div className="course-content">
        {parts.map(x => <Part key={x.id} part={x} />)}
      </div>
      <p className='total-count'><b>Total of {total} exercises</b></p>
    </>
  )
}

export default Content