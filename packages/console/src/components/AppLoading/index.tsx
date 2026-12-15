import domusIcon from '@/domus.png';
import { Daisy as Spinner } from '@/ds-components/Spinner';

import styles from './index.module.scss';

function AppLoading() {
  return (
    <div className={styles.container}>
      <img src={domusIcon} width="44" height="44" alt="Domus" />
      <Spinner />
    </div>
  );
}

export default AppLoading;
