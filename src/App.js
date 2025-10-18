import { Profile } from "./components/Profile/profile";
import { TransactionHistory } from "./components/TransactionHistory/TransactionHistory";
import user from "./data/user.json";
import transactions from "./data/transaction.json";

function App() {
  return (
    <div>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />

      <TransactionHistory items={transactions} />
    </div>
  );
}

export default App;
