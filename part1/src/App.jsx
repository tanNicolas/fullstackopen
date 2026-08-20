const App = () => {
  const course = 'Half Stack application development'
  const part1 = {
    name: 'Fundamentals of React',
    exercises: 10
  }
  const part2 = {
    name: 'Using props to pass data',
    exercises: 7
  }
  const part3 = {
    name: 'State of a component',
    exercises: 14
  }

  const contents = [
    part1, part2, part3
  ]

  return (
    <div>
      <Header course={course} />
      <Content contents={contents} />
      <Total contents={contents} />
    </div>
  )
}

const Total = ({ contents }) => {
  let total = 0;
  contents.forEach(x => {
    total += x.exercises
  })
  return (
    <p>{"Number of exercises "} {total}</p>
  )
}

const Header = ({ course }) => {
  return (
    <h1>{course}</h1>
  )
}


const Content = ({ contents }) => {
  return (
    <div>
      {contents.map((content) => (
        <Part part={content.name} exercises={content.exercises} />
      ))}
    </div>
  )
}


// const Content = ({ contents }) => {
//   return (
//     <div>
//       <Part part={contents[0].name} exercises={contents[0].exercises} />
//       <Part part={contents[1].name} exercises={contents[1].exercises} />
//       <Part part={contents[2].name} exercises={contents[2].exercises} />
//     </div>
//   )
// }


const Part = ({ part, exercises }) => {
  return <p>{part} {exercises}</p>
}

export default App