import { useState } from 'react'

const Button = (props) => {
  return (
    <button onClick={props.handleClick}>
      {props.text}
    </button>
  )
}
const StatisticLine = (props) => {

  return (
    <tr>
      <td>{props.text}</td>
        <td>{props.value}</td>
    </tr>
  )
}

const Statistics = (props) => {

  if (props.allVotes === 0) {

    return(
      <div>
        <h1>Statistics</h1>
          <p>No feedback given</p>
      </div>
    )
  }
  return(
    <div>
      <h1>Statistics</h1>
      <table>
        <tbody>
          <StatisticLine text="Good" value={props.good} />
          <StatisticLine text="Neutral" value={props.neutral} />
          <StatisticLine text="Bad" value={props.bad} />
          <StatisticLine text="Amount of votes" value={props.allVotes} />
          <StatisticLine text="Vote average" value={props.averageVote} />
          <StatisticLine text="Amount of positive votes" value={props.positiveAmount + '%'} />
        </tbody>
      </table>
    </div>
  )  
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState (0)
  const [bad, setBad] = useState(0)

  const allVotes = good + neutral + bad
  const averageVote = allVotes === 0 ? 0 : (good * 1 + neutral * 0 + bad * -1)/allVotes
  const positiveAmount = allVotes === 0 ? 0 : (good / allVotes) * 100

  return (
    <div>
      <h1>Give Feedback</h1>
      <Button handleClick={() => setGood(good + 1)} text="Good"/>
      <Button handleClick={() => setNeutral(neutral + 1)} text="Neutral"/>
      <Button handleClick={() => setBad(bad + 1)} text="Bad"/>

    <Statistics
    good={good}
    neutral={neutral}
    bad={bad}
    allVotes={allVotes}
    averageVote={averageVote}
    positiveAmount={positiveAmount}
    />
    </div>
  )
}
export default App
