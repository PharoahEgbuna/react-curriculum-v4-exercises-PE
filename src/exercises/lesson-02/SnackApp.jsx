import SnackList from './SnackList.jsx';
import SnackHeader from './SnackHeader.jsx';
import SnackFooter from './SnackFooter.jsx';

export default function SnackApp() {
  return (
    <div>
      <SnackHeader />
      <SnackList />
      <SnackFooter />
    </div>
  );
}
