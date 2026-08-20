const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  const contents = [
    { part: part1, excercise: exercises1 },
    { part: part2, excercise: exercises2 },
    { part: part3, excercise: exercises3 },
  ]

  return (
    <div>
      <Header course={course} />
      <Content contents={contents} />
      <Total contents={contents} />
    </div>
  )
}

const Total = (props) => {
  let total = 0;
  props.contents.forEach(x => {
    total += x.excercise
  })
  return (
    <p>{"Number of exercises "} {total}</p>
  )
}

const Header = (props) => {
  return (
    <h1>{props.course}</h1>
  )
}

const Content = (props) => {
  return (
    <div>
      <Part part={props.contents[0].part} excercise={props.contents[0].excercise} />
      <Part part={props.contents[1].part} excercise={props.contents[1].excercise} />
      <Part part={props.contents[2].part} excercise={props.contents[2].excercise} />
    </div>
  )
}

const Part = ({ part, excercise }) => {
  return <p>{part} {excercise}</p>
}

export default App