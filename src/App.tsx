import css from "./App.module.css";
import CafeInfo from "./components/CafeInfo/CafeInfo";
import VoteOptions from "./components/VoteOptions/VoteOptions";
import VoteStats from "./components/VoteStats/VoteStats";
import Notification from "./components/Notification/Notification";
import { useState } from "react";
import type { Votes, VoteType } from "./types/votes";

const votes: Votes = {
  good: 0,
  neutral: 0,
  bad: 0,
};

function App() {
  const [vote, setVote] = useState<Votes>(votes);

  function handleVote(type: VoteType) {
    setVote({
      ...vote,
      [type]: vote[type] + 1,
    });
  }
  {
    console.log(vote);
  }
  function resetVotes() {
    setVote(votes);
  }

  const totalVotes = vote.good + vote.neutral + vote.bad;
  const canReset = totalVotes > 0;

  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={resetVotes}
        canReset={canReset}
      />
      {totalVotes > 0 ? (
        <VoteStats
          votes={vote}
          totalVotes={totalVotes}
          positiveRate={
            totalVotes ? Math.round((vote.good / totalVotes) * 100) : 0
          }
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}

export default App;
